import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit({ key: `auth-register:${ip}`, limit: 5, windowMs: 15 * 60 * 1000 });
    if (!rl.ok) {
      return NextResponse.json(
        { error: "تعداد تلاش‌های ثبت‌نام زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(rl, 5) }
      );
    }

    const body = await req.json();
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const name = typeof body?.name === "string" ? body.name.trim() : "";

    if (!phone) {
      return NextResponse.json({ error: "شماره موبایل الزامی است." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
    }
    if (!/^09\d{9}$/.test(phone)) {
      return NextResponse.json({ error: "فرمت شماره موبایل معتبر نیست." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
    }
    if (!password || password.length < 8) {
      return NextResponse.json({ error: "رمز عبور باید حداقل ۸ کاراکتر باشد." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "فرمت ایمیل معتبر نیست." }, { status: 400, headers: rateLimitHeaders(rl, 5) });
    }

    const existing = await prisma.user.findUnique({ where: { phone } });
    if (existing) {
      return NextResponse.json({ error: "این شماره موبایل قبلاً ثبت شده است." }, { status: 409, headers: rateLimitHeaders(rl, 5) });
    }

    if (email) {
      const existingEmail = await prisma.user.findFirst({ where: { email } });
      if (existingEmail) {
        return NextResponse.json({ error: "این ایمیل قبلاً ثبت شده است." }, { status: 409, headers: rateLimitHeaders(rl, 5) });
      }
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        phone,
        email: email || null,
        password: hashed,
        name: name || null,
        role: "customer",
      },
      select: { id: true, phone: true, email: true, name: true },
    });

    return NextResponse.json({ ok: true, user }, { status: 201, headers: rateLimitHeaders(rl, 5) });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "خطای سرور در ثبت‌نام." }, { status: 500 });
  }
}
