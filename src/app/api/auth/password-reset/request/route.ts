import { NextResponse } from "next/server";
import { sendOtp, OtpError } from "@/lib/otp";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

const GENERIC_MESSAGE = "اگر حسابی با این شماره وجود داشته باشد، کد تایید ارسال شد.";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const body = await req.json().catch(() => ({}));
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";

    const ipLimit = checkRateLimit({
      key: `password-reset-request:ip:${ip}`,
      limit: 10,
      windowMs: 15 * 60 * 1000,
    });
    if (!ipLimit.ok) {
      return NextResponse.json(
        { error: "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: ipLimit.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(ipLimit, 10) }
      );
    }

    if (!/^09\d{9}$/.test(phone)) {
      return NextResponse.json({ error: "فرمت شماره موبایل معتبر نیست." }, { status: 400 });
    }

    const phoneLimit = checkRateLimit({
      key: `password-reset-request:phone:${phone}`,
      limit: 5,
      windowMs: 10 * 60 * 1000,
    });
    if (!phoneLimit.ok) {
      return NextResponse.json(
        { error: "تعداد درخواست‌ها برای این شماره زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: phoneLimit.retryAfterSec },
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
        { headers: rateLimitHeaders(phoneLimit, 5) }
      );
    } catch (error) {
      if (error instanceof OtpError) {
        // Never reveal whether the phone belongs to an account: cooldown and
        // lock states only exist for existing accounts, so return the exact
        // same generic response as a successful send.
        if (error.code === "OTP_COOLDOWN" || error.code === "OTP_LOCKED") {
          return NextResponse.json(
            {
              ok: true,
              message: GENERIC_MESSAGE,
              cooldownSec: 60,
              expiresInSec: 5 * 60,
            },
            { headers: rateLimitHeaders(phoneLimit, 5) }
          );
        }
      }
      throw error;
    }
  } catch (error) {
    console.error("password-reset request error:", error);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
