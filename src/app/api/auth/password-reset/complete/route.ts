import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { verifyPasswordResetToken } from "@/lib/password-reset";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const body = await req.json().catch(() => ({}));
    const resetToken = typeof body?.resetToken === "string" ? body.resetToken : "";
    const password = typeof body?.password === "string" ? body.password : "";

    const rl = checkRateLimit({
      key: `password-reset-complete:ip:${ip}`,
      limit: 10,
      windowMs: 15 * 60 * 1000,
    });
    if (!rl.ok) {
      return NextResponse.json(
        { error: "تعداد تلاش‌ها زیاد است. کمی بعد دوباره تلاش کنید.", retryAfterSec: rl.retryAfterSec },
        { status: 429, headers: rateLimitHeaders(rl, 10) }
      );
    }

    if (password.length < 8) {
      return NextResponse.json({ error: "رمز عبور باید حداقل ۸ کاراکتر باشد." }, { status: 400 });
    }
    if (password.length > 200) {
      return NextResponse.json({ error: "رمز عبور بیش از حد طولانی است." }, { status: 400 });
    }

    const tokenData = verifyPasswordResetToken(resetToken);
    if (!tokenData) {
      return NextResponse.json(
        { error: "لینک بازیابی نامعتبر یا منقضی شده است. دوباره درخواست بازیابی دهید." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: tokenData.userId },
      select: { id: true, role: true, tokenVersion: true },
    });
    if (!user || user.tokenVersion !== tokenData.tokenVersion) {
      return NextResponse.json(
        { error: "لینک بازیابی نامعتبر یا منقضی شده است. دوباره درخواست بازیابی دهید." },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    // Update guarded by tokenVersion so a reset token is single-use and a
    // concurrent reset cannot overwrite the password. Incrementing
    // tokenVersion revokes every previously issued session JWT.
    const updated = await prisma.user.updateMany({
      where: { id: user.id, tokenVersion: tokenData.tokenVersion },
      data: {
        password: passwordHash,
        tokenVersion: { increment: 1 },
        otp: null,
        otpPurpose: null,
        otpExpires: null,
        otpAttempts: 0,
        otpLockedUntil: null,
      },
    });
    if (updated.count !== 1) {
      return NextResponse.json(
        { error: "لینک بازیابی نامعتبر یا منقضی شده است. دوباره درخواست بازیابی دهید." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { ok: true, requiresTwoFactor: user.role === "admin" },
      { headers: rateLimitHeaders(rl, 10) }
    );
  } catch (error) {
    console.error("password-reset complete error:", error);
    return NextResponse.json({ error: "خطای سرور." }, { status: 500 });
  }
}
