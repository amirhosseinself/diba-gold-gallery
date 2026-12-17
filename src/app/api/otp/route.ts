import { NextRequest, NextResponse } from "next/server";
import { sendOtp, verifyOtp, OtpError } from "@/lib/otp";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const { action, phone, otp } = await req.json();

    if (action === "send") {
      const normalizedPhone = typeof phone === "string" ? phone.trim() : "";
      const rl = checkRateLimit({ key: `otp-send:${ip}:${normalizedPhone || "unknown"}`, limit: 5, windowMs: 10 * 60 * 1000 });
      if (!rl.ok) {
        return NextResponse.json(
          { error: "تعداد درخواست‌های ارسال کد زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
          { status: 429, headers: rateLimitHeaders(rl, 5) }
        );
      }

      if (!normalizedPhone) {
        return NextResponse.json({ error: "شماره موبایل الزامی است." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
      }
      const meta = await sendOtp(normalizedPhone);
      return NextResponse.json({ message: "کد تایید ارسال شد.", ...meta }, { status: 200, headers: rateLimitHeaders(rl, 5) });
    }

    if (action === "verify") {
      const normalizedPhone = typeof phone === "string" ? phone.trim() : "";
      const normalizedOtp = typeof otp === "string" ? otp.trim() : "";
      const rl = checkRateLimit({ key: `otp-verify:${ip}:${normalizedPhone || "unknown"}`, limit: 10, windowMs: 10 * 60 * 1000 });
      if (!rl.ok) {
        return NextResponse.json(
          { error: "تعداد تلاش‌های ناموفق زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
          { status: 429, headers: rateLimitHeaders(rl, 10) }
        );
      }

      if (!normalizedPhone || !normalizedOtp) {
        return NextResponse.json({ error: "شماره موبایل و کد تایید الزامی است." }, { status: 400, headers: rateLimitHeaders(rl, 10) });
      }
      const isValid = await verifyOtp(normalizedPhone, normalizedOtp);
      if (isValid) {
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
