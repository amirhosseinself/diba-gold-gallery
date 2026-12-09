import { prisma } from "@/lib/prisma";
import { randomInt } from "crypto";

const OTP_TTL_MS = 5 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;

function normalizePhone(phone: string) {
  return phone.trim().replace(/\s+/g, "");
}

function maskPhone(phone: string) {
  const p = normalizePhone(phone);
  if (p.length < 4) return "***";
  return `${p.slice(0, 4)}***${p.slice(-2)}`;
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

export async function sendOtp(phoneInput: string): Promise<{ cooldownSec: number; expiresInSec: number }> {
  const phone = normalizePhone(phoneInput);
  const user = await prisma.user.findUnique({
    where: { phone },
    select: { id: true, lastOtpSentAt: true, phone: true },
  });
  if (!user) {
    throw new OtpError("کاربری با این شماره موبایل یافت نشد.", { code: "USER_NOT_FOUND", status: 404 });
  }

  const now = Date.now();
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

  const otp = String(randomInt(100000, 999999));
  const otpExpires = new Date(now + OTP_TTL_MS);

  await prisma.user.update({
    where: { phone },
    data: {
      otp,
      otpExpires,
      lastOtpSentAt: new Date(now),
    },
  });

  // No real SMS provider connected yet. Log for development/manual testing.
  console.info("[OTP][DEV]", {
    phone: maskPhone(phone),
    otp,
    expiresAt: otpExpires.toISOString(),
  });

  return { cooldownSec: Math.ceil(RESEND_COOLDOWN_MS / 1000), expiresInSec: Math.ceil(OTP_TTL_MS / 1000) };
}

export async function verifyOtp(phoneInput: string, otpInput: string): Promise<boolean> {
  const phone = normalizePhone(phoneInput);
  const otp = otpInput.trim();
  if (!/^\d{6}$/.test(otp)) return false;

  const user = await prisma.user.findUnique({
    where: { phone },
    select: { otp: true, otpExpires: true },
  });
  if (!user || !user.otp || !user.otpExpires) return false;

  const now = new Date();
  if (now > user.otpExpires) {
    await prisma.user.update({ where: { phone }, data: { otp: null, otpExpires: null } }).catch(() => {});
    return false;
  }

  return user.otp === otp;
}
