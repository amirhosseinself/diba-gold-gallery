import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { sendOtp, OtpError } from "@/lib/otp";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

/**
 * Admin login step 1: verify phone + password, then send a purpose-scoped
 * admin-login OTP. Customer logins do not use OTP and go straight through
 * NextAuth credentials.
 */
export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const body = await req.json().catch(() => ({}));
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    const rl = checkRateLimit({ key: `auth-login-start:${ip}:${phone || "unknown"}`, limit: 10, windowMs: 15 * 60 * 1000 });
    if (!rl.ok) {
      return NextResponse.json(
        { error: "تعداد تلاش‌های ورود زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(rl, 10) }
      );
    }

    if (!/^09\d{9}$/.test(phone) || !password) {
      return NextResponse.json({ error: "شماره موبایل یا رمز عبور نامعتبر است." }, { status: 400, headers: rateLimitHeaders(rl, 10) });
    }

    const phoneLimit = checkRateLimit({
      key: `auth-login-start-phone:${phone}`,
      limit: 5,
      windowMs: 10 * 60 * 1000,
    });
    if (!phoneLimit.ok) {
      return NextResponse.json(
        { error: "تعداد درخواست‌های کد تایید برای این شماره زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: phoneLimit.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(phoneLimit, 5) }
      );
    }

    const user = await prisma.user.findUnique({
      where: { phone },
      select: { id: true, password: true, role: true },
    });
    if (!user || !user.password || user.role !== "admin") {
      return NextResponse.json({ error: "شماره موبایل یا رمز عبور نادرست است." }, { status: 401, headers: rateLimitHeaders(rl, 10) });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return NextResponse.json({ error: "شماره موبایل یا رمز عبور نادرست است." }, { status: 401, headers: rateLimitHeaders(rl, 10) });
    }

    const meta = await sendOtp(phone, "admin-login");

    return NextResponse.json({
      ok: true,
      message: "رمز عبور تایید شد. کد تایید ارسال شد.",
      cooldownSec: meta.cooldownSec,
      expiresInSec: meta.expiresInSec,
    }, { headers: rateLimitHeaders(rl, 10) });
  } catch (error) {
    if (error instanceof OtpError) {
      return NextResponse.json(
        { error: error.message, code: error.code, retryAfterSec: error.retryAfterSec },
        { status: error.status, headers: error.retryAfterSec ? { "Retry-After": String(error.retryAfterSec) } : undefined }
      );
    }
    console.error("login-start error:", error);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
