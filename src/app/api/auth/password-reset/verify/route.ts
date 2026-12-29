import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyOtp } from "@/lib/otp";
import { createPasswordResetToken } from "@/lib/password-reset";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const body = await req.json().catch(() => ({}));
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const otp = typeof body?.otp === "string" ? body.otp.trim() : "";

    const ipLimit = checkRateLimit({
      key: `password-reset-verify:ip:${ip}`,
      limit: 20,
      windowMs: 15 * 60 * 1000,
    });
    if (!ipLimit.ok) {
      return NextResponse.json(
        { error: "تعداد تلاش‌ها زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: ipLimit.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(ipLimit, 20) }
      );
    }

    if (!/^09\d{9}$/.test(phone) || !/^\d{6}$/.test(otp)) {
      return NextResponse.json({ error: "شماره موبایل یا کد تایید نامعتبر است." }, { status: 400 });
    }

    // Per-phone limit is intentionally aligned with MAX_OTP_ATTEMPTS so that
    // unknown and existing phone numbers behave the same after repeated
    // failed guesses (no account-enumeration side channel from DB lockout).
    const phoneLimit = checkRateLimit({
      key: `password-reset-verify:phone:${phone}`,
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });
    if (!phoneLimit.ok) {
      return NextResponse.json(
        { error: "تعداد تلاش‌ها زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: phoneLimit.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(phoneLimit, 5) }
      );
    }

    const result = await verifyOtp(phone, otp, "password-reset");
    if (!result.ok) {
      // Same generic response for invalid, expired, and locked OTP states.
      return NextResponse.json(
        { error: "کد تایید نامعتبر یا منقضی شده است." },
        { status: 400, headers: rateLimitHeaders(phoneLimit, 5) }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: result.userId },
      select: { tokenVersion: true },
    });
    if (!user) {
      return NextResponse.json({ error: "کد تایید نامعتبر یا منقضی شده است." }, { status: 400 });
    }

    const { token, expiresInSec } = createPasswordResetToken(result.userId, user.tokenVersion);

    return NextResponse.json(
      { ok: true, resetToken: token, expiresInSec },
      { headers: rateLimitHeaders(phoneLimit, 5) }
    );
  } catch (error) {
    console.error("password-reset verify error:", error);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
