import { NextResponse } from "next/server";

function clean(v: unknown, max = 500) {
  return String(v ?? "").trim().slice(0, max);
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = clean(body?.name, 120);
    const phone = clean(body?.phone, 40);
    const subject = clean(body?.subject, 160);
    const message = clean(body?.message, 2000);

    if (!name || !phone || !message) {
      return NextResponse.json({ error: "نام، شماره تماس و پیام الزامی است." }, { status: 400 });
    }

    // No email/SMS integration is configured yet.
    // Log the message server-side so it is not lost in development, and return a clear success response.
    console.info("[CONTACT]", JSON.stringify({ name, phone, subject, message, at: new Date().toISOString() }));

    return NextResponse.json({
      ok: true,
      message: "پیام شما دریافت شد. برای پاسخ سریع‌تر می‌توانید با شماره‌های فروشگاه تماس بگیرید.",
    });
  } catch (e) {
    console.error("contact api error", e);
    return NextResponse.json({ error: "خطا در ثبت پیام. لطفاً دوباره تلاش کنید." }, { status: 500 });
  }
}
