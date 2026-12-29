import { prisma } from "@/lib/prisma";
import { getServerAuthSecret } from "@/lib/security-secret";
import { createHmac, randomInt, timingSafeEqual } from "crypto";

const OTP_TTL_MS = 5 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;
const OTP_LOCK_MS = 15 * 60 * 1000;

export const OTP_PURPOSES = ["admin-login", "password-reset"] as const;
export type OtpPurpose = (typeof OTP_PURPOSES)[number];

export function isOtpPurpose(value: unknown): value is OtpPurpose {
  return typeof value === "string" && (OTP_PURPOSES as readonly string[]).includes(value);
}

function normalizePhone(phone: string) {
  return phone.trim().replace(/\s+/g, "");
}

function maskPhone(phone: string) {
  const p = normalizePhone(phone);
  if (p.length < 4) return "***";
  return `${p.slice(0, 4)}***${p.slice(-2)}`;
}

function hashOtp(phone: string, purpose: OtpPurpose, otp: string): string {
  return createHmac("sha256", getServerAuthSecret())
    .update(`${phone}:${purpose}:${otp}`)
    .digest("hex");
}

function safeEqualHex(a: string, b: string): boolean {
  try {
    const left = Buffer.from(a, "hex");
    const right = Buffer.from(b, "hex");
    return left.length === right.length && timingSafeEqual(left, right);
  } catch {
    return false;
  }
}

export class OtpError extends Error {
  code: string;
  status: number;
  retryAfterSec?: number;
  constructor(message: string, opts?: { code?: string; status?: number; retryAfterSec?: number }) {
    super(message);
    this.name = "OtpError";
    this.code = opts?.code ?? "OTP_ERROR";
    this.status = opts?.status ?? 400;
    this.retryAfterSec = opts?.retryAfterSec;
  }
}

export type SendOtpResult = {
  delivered: boolean;
  cooldownSec: number;
  expiresInSec: number;
};

/**
 * Send/issue an OTP for a specific purpose.
 * Unknown phone numbers deliberately return the same shape with delivered=false
 * so callers can keep their public response uniform and avoid account enumeration.
 */
export async function sendOtp(phoneInput: string, purpose: OtpPurpose): Promise<SendOtpResult> {
  const phone = normalizePhone(phoneInput);
  const genericResult: SendOtpResult = {
    delivered: false,
    cooldownSec: Math.ceil(RESEND_COOLDOWN_MS / 1000),
    expiresInSec: Math.ceil(OTP_TTL_MS / 1000),
  };

  if (!/^09\d{9}$/.test(phone)) return genericResult;

  const user = await prisma.user.findUnique({
    where: { phone },
    select: { id: true, lastOtpSentAt: true, otpLockedUntil: true },
  });
  if (!user) return genericResult;

  const now = Date.now();

  if (user.otpLockedUntil) {
    const lockRemaining = user.otpLockedUntil.getTime() - now;
    if (lockRemaining > 0) {
      const retryAfterSec = Math.ceil(lockRemaining / 1000);
      throw new OtpError("تعداد تلاش‌های ناموفق زیاد است. کمی بعد دوباره تلاش کنید.", {
        code: "OTP_LOCKED",
        status: 429,
        retryAfterSec,
      });
    }
  }

  if (user.lastOtpSentAt) {
    const elapsed = now - user.lastOtpSentAt.getTime();
    if (elapsed < RESEND_COOLDOWN_MS) {
      const retryAfterSec = Math.ceil((RESEND_COOLDOWN_MS - elapsed) / 1000);
      throw new OtpError(`لطفاً ${retryAfterSec} ثانیه دیگر دوباره تلاش کنید.`, {
        code: "OTP_COOLDOWN",
        status: 429,
        retryAfterSec,
      });
    }
  }

  const otp = String(randomInt(100000, 1000000));
  const otpExpires = new Date(now + OTP_TTL_MS);
  const hashed = hashOtp(phone, purpose, otp);

  await prisma.user.update({
    where: { phone },
    data: {
      otp: hashed,
      otpPurpose: purpose,
      otpExpires,
      otpAttempts: 0,
      otpLockedUntil: null,
      lastOtpSentAt: new Date(now),
    },
  });

  // No real SMS provider connected yet. Log only for local development/manual testing.
  if (process.env.NODE_ENV !== "production") {
    console.info("[OTP][DEV]", {
      phone: maskPhone(phone),
      purpose,
      otp,
      expiresAt: otpExpires.toISOString(),
    });
  }

  return {
    delivered: true,
    cooldownSec: Math.ceil(RESEND_COOLDOWN_MS / 1000),
    expiresInSec: Math.ceil(OTP_TTL_MS / 1000),
  };
}

export type VerifyOtpResult =
  | { ok: true; userId: string; phone: string }
  | { ok: false; reason: "invalid" | "expired" | "locked"; retryAfterSec?: number };

async function clearOtpFields(userId: string) {
  await prisma.user.update({
    where: { id: userId },
    data: {
      otp: null,
      otpPurpose: null,
      otpExpires: null,
      otpAttempts: 0,
      otpLockedUntil: null,
    },
  });
}

/**
 * Verify and consume a purpose-scoped OTP.
 * - Wrong codes increment a failed-attempt counter.
 * - Reaching MAX_OTP_ATTEMPTS locks verification for OTP_LOCK_MS.
 * - Expired codes are cleared.
 * - Successful verification clears the code atomically so it cannot be reused.
 */
export async function verifyOtp(
  phoneInput: string,
  otpInput: string,
  purpose: OtpPurpose,
): Promise<VerifyOtpResult> {
  const phone = normalizePhone(phoneInput);
  const otp = otpInput.trim();
  if (!/^\d{6}$/.test(otp)) return { ok: false, reason: "invalid" };

  const user = await prisma.user.findUnique({
    where: { phone },
    select: {
      id: true,
      phone: true,
      otp: true,
      otpPurpose: true,
      otpExpires: true,
      otpAttempts: true,
      otpLockedUntil: true,
    },
  });
  if (!user) return { ok: false, reason: "invalid" };

  const now = new Date();

  if (user.otpLockedUntil && user.otpLockedUntil.getTime() > now.getTime()) {
    return {
      ok: false,
      reason: "locked",
      retryAfterSec: Math.max(1, Math.ceil((user.otpLockedUntil.getTime() - now.getTime()) / 1000)),
    };
  }

  if (!user.otp || !user.otpExpires) {
    return { ok: false, reason: "invalid" };
  }

  if (now > user.otpExpires) {
    await clearOtpFields(user.id).catch(() => {});
    return { ok: false, reason: "expired" };
  }

  const expected = hashOtp(phone, purpose, otp);
  const isValid = user.otpPurpose === purpose && safeEqualHex(user.otp, expected);

  if (!isValid) {
    const attempts = user.otpAttempts + 1;
    if (attempts >= MAX_OTP_ATTEMPTS) {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          otp: null,
          otpPurpose: null,
          otpExpires: null,
          otpAttempts: 0,
          otpLockedUntil: new Date(now.getTime() + OTP_LOCK_MS),
        },
      });
      return {
        ok: false,
        reason: "locked",
        retryAfterSec: Math.ceil(OTP_LOCK_MS / 1000),
      };
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { otpAttempts: attempts },
    });
    return { ok: false, reason: "invalid" };
  }

  // Consume atomically: only one concurrent verification can clear this code.
  const consumed = await prisma.user.updateMany({
    where: {
      id: user.id,
      otp: user.otp,
      otpPurpose: purpose,
      otpExpires: { gt: now },
    },
    data: {
      otp: null,
      otpPurpose: null,
      otpExpires: null,
      otpAttempts: 0,
      otpLockedUntil: null,
    },
  });
  if (consumed.count !== 1) return { ok: false, reason: "invalid" };

  return { ok: true, userId: user.id, phone: user.phone };
}
