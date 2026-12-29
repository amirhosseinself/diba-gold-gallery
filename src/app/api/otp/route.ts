import { NextRequest, NextResponse } from "next/server";
import { sendOtp, verifyOtp, OtpError } from "@/lib/otp";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

const GENERIC_MESSAGE = "اگر حسابی با این شماره وجود داشته باشد، کد تایید ارسال شد.";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const body = await req.json().catch(() => ({}));
    const action = body?.action;
    const purpose = body?.purpose;
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const otp = typeof body?.otp === "string" ? body.otp.trim() : "";

    // Public OTP endpoint is limited to password-reset purpose. Admin-login OTPs
    // are only issued by /api/auth/login-start after verifying password + role.
    if (purpose !== "password-reset") {
      return NextResponse.json({ error: "هدف درخواست OTP نامعتبر است." }, { status: 400 });
    }

    if (action === "send") {
      const rl = checkRateLimit({ key: `otp-send:${ip}:${phone || "unknown"}`, limit: 5, windowMs: 10 * 60 * 1000 });
      if (!rl.ok) {
        return NextResponse.json(
          { error: "تعداد درخواست‌های ارسال کد زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
          { status: 429, headers: rateLimitHeaders(rl, 5) }
        );
      }

      if (!/^09\d{9}$/.test(phone)) {
        return NextResponse.json({ error: "شماره موبایل معتبر نیست." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
      }

      const phoneLimit = checkRateLimit({ key: `otp-send-phone:${phone}`, limit: 5, windowMs: 10 * 60 * 1000 });
      if (!phoneLimit.ok) {
        return NextResponse.json(
          { error: "تعداد درخواست‌های ارسال کد برای این شماره زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: phoneLimit.retryAfterSec },
          { status: 429, headers: rateLimitHeaders(phoneLimit, 5) }
        );
      }

      try {
        const meta = await sendOtp(phone, "password-reset");
        return NextResponse.json(
          {
            ok: true,
            message: GENERIC_MESSAGE,
            cooldownSec: meta.cooldownSec,
            expiresInSec: meta.expiresInSec,
          },
          { status: 200, headers: rateLimitHeaders(phoneLimit, 5) }
        );
      } catch (error) {
        if (error instanceof OtpError && (error.code === "OTP_COOLDOWN" || error.code === "OTP_LOCKED")) {
          return NextResponse.json(
            { ok: true, message: GENERIC_MESSAGE, cooldownSec: 60, expiresInSec: 5 * 60 },
            { status: 200, headers: rateLimitHeaders(phoneLimit, 5) }
          );
        }
        throw error;
      }
    }

    if (action === "verify") {
      const normalizedPhone = phone;
      const normalizedOtp = otp;
      const rl = checkRateLimit({ key: `otp-verify:${ip}:${normalizedPhone || "unknown"}`, limit: 10, windowMs: 10 * 60 * 1000 });
      if (!rl.ok) {
        return NextResponse.json(
          { error: "تعداد تلاش‌های ناموفق زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
          { status: 429, headers: rateLimitHeaders(rl, 10) }
        );
      }

      if (!/^09\d{9}$/.test(normalizedPhone) || !normalizedOtp) {
        return NextResponse.json({ error: "شماره موبایل و کد تایید الزامی است." }, { status: 400, headers: rateLimitHeaders(rl, 10) });
      }

      const result = await verifyOtp(normalizedPhone, normalizedOtp, "password-reset");
      if (result.ok) {
        return NextResponse.json({ message: "کد تایید معتبر است." }, { status: 200, headers: rateLimitHeaders(rl, 10) });
      }
      return NextResponse.json({ error: "کد تایید نامعتبر یا منقضی شده است." }, { status: 400, headers: rateLimitHeaders(rl, 10) });
    }

    return NextResponse.json({ error: "درخواست نامعتبر است." }, { status: 400 });
  } catch (error) {
    if (error instanceof OtpError) {
      return NextResponse.json(
        { error: error.message, code: error.code, retryAfterSec: error.retryAfterSec },
        { status: error.status, headers: error.retryAfterSec ? { "Retry-After": String(error.retryAfterSec) } : undefined }
      );
    }
    console.error("OTP API Error:", error);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
