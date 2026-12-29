import { getServerAuthSecret } from "@/lib/security-secret";
import { createHmac, timingSafeEqual } from "crypto";

const RESET_TOKEN_TTL_MS = 10 * 60 * 1000;
const TOKEN_PURPOSE = "password-reset";

type ResetTokenPayload = {
  sub: string;
  pv: number;
  exp: number;
  purpose: typeof TOKEN_PURPOSE;
};

function signPayload(payload: string): string {
  return createHmac("sha256", getServerAuthSecret()).update(`reset:${payload}`).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function createPasswordResetToken(
  userId: string,
  tokenVersion: number,
): { token: string; expiresInSec: number } {
  const payload: ResetTokenPayload = {
    sub: userId,
    pv: tokenVersion,
    exp: Date.now() + RESET_TOKEN_TTL_MS,
    purpose: TOKEN_PURPOSE,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  return {
    token: `${encoded}.${signPayload(encoded)}`,
    expiresInSec: Math.ceil(RESET_TOKEN_TTL_MS / 1000),
  };
}

export function verifyPasswordResetToken(
  token: string,
): { userId: string; tokenVersion: number } | null {
  if (typeof token !== "string" || !token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  if (!encoded || !signature) return null;

  const expected = signPayload(encoded);
  if (!safeEqual(signature, expected)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    const payload = parsed as Partial<ResetTokenPayload>;
    if (
      payload.purpose !== TOKEN_PURPOSE ||
      typeof payload.sub !== "string" ||
      !payload.sub ||
      typeof payload.pv !== "number" ||
      !Number.isInteger(payload.pv) ||
      typeof payload.exp !== "number" ||
      payload.exp <= Date.now()
    ) {
      return null;
    }
    return { userId: payload.sub, tokenVersion: payload.pv };
  } catch {
    return null;
  }
}
