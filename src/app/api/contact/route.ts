import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

function clean(v: unknown, max = 500) {
  return String(v ?? "").trim().slice(0, max);
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit({ key: `contact:${ip}`, limit: 5, windowMs: 10 * 60 * 1000 });
    if (!rl.ok) {
      return NextResponse.json(
        { error: "تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(rl, 5) }
      );
    }

    const body = await req.json().catch(() => ({}));
    const name = clean(body?.name, 120);
    const phone = clean(body?.phone, 40);
    const subject = clean(body?.subject, 160);
    const message = clean(body?.message, 2000);

    if (!name || !phone || !message) {
      return NextResponse.json({ error: "نام، شماره تماس و پیام الزامی است." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
    }
    if (phone.length < 8) {
      return NextResponse.json({ error: "شماره تماس معتبر نیست." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
    }

    // No email/SMS integration is configured yet.
    // Log the message server-side so it is not lost in development, and return a clear success response.
    console.info("[CONTACT]", JSON.stringify({ name, phone, subject, message, at: new Date().toISOString(), ip }));

    return NextResponse.json({
      ok: true,
      message: "پیام شما دریافت شد. برای پاسخ سریع‌تر می‌توانید با شماره‌های فروشگاه تماس بگیرید.",
    }, { headers: rateLimitHeaders(rl, 5) });
  } catch (e) {
    console.error("contact api error", e);
    return NextResponse.json({ error: "خطا در ثبت پیام. لطفاً دوباره تلاش کنید." }, { status: 500 });
  }
}
