import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { sendOtp, OtpError } from "@/lib/otp";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!/^09\d{9}$/.test(phone) || !password) {
      return NextResponse.json({ error: "شماره موبایل یا رمز عبور نامعتبر است." }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { phone }, select: { id: true, password: true } });
    if (!user || !user.password) {
      return NextResponse.json({ error: "شماره موبایل یا رمز عبور نادرست است." }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return NextResponse.json({ error: "شماره موبایل یا رمز عبور نادرست است." }, { status: 401 });
    }

    const meta = await sendOtp(phone);

    return NextResponse.json({
      ok: true,
      message: "رمز عبور تایید شد. کد تایید ارسال شد (در حالت توسعه در لاگ سرور ثبت می‌شود).",
      cooldownSec: meta.cooldownSec,
      expiresInSec: meta.expiresInSec,
    });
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
