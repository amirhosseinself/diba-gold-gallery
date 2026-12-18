import NextAuth from "next-auth";
import type { NextAuthOptions } from "next-auth";
import type { NextRequest } from "next/server";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { verifyOtp } from "@/lib/otp";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        phone: { label: "Phone", type: "text" },
        password: { label: "Password", type: "password" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials, req) {
        const ip = getClientIp(req);
        const phone = credentials?.phone?.trim() ?? "";
        const otp = credentials?.otp?.trim() ?? "";
        const rl = checkRateLimit({ key: `auth-verify-otp:${ip}:${phone || "unknown"}`, limit: 10, windowMs: 15 * 60 * 1000 });
        if (!rl.ok) {
          throw new Error("تعداد تلاش‌های شما زیاد است. کمی بعد دوباره تلاش کنید.");
        }

        if (!phone) throw new Error("شماره موبایل الزامی است.");
        if (!otp) throw new Error("کد تایید الزامی است.");

        // Login is OTP-only (after password pre-check on login-start). Session maxAge is 24h.
        const isValid = await verifyOtp(phone, otp);
        if (!isValid) throw new Error("کد وارد شده نامعتبر یا منقضی شده است.");

        const user = await prisma.user.findUnique({ where: { phone } });
        if (!user) throw new Error("کاربر یافت نشد.");

        await prisma.user.update({
          where: { phone },
          data: { otp: null, otpExpires: null, lastOtpSentAt: new Date(), lastLoginAt: new Date() },
        });

        return { id: user.id, phone: user.phone, name: user.name, role: user.role, email: user.email };
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 hours
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as { id?: string }).id;
        token.role = (user as { role?: string }).role;
        token.phone = (user as { phone?: string }).phone;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string | undefined;
        (session.user as { role?: string }).role = token.role as string | undefined;
        (session.user as { phone?: string }).phone = token.phone as string | undefined;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

async function withRateLimitedPost(
  req: NextRequest,
  context: { params: Promise<{ nextauth: string[] }> },
) {
  // Extra protection for credentials callback endpoint bursts.
  const ip = getClientIp(req);
  const rl = checkRateLimit({ key: `auth-nextauth-post:${ip}`, limit: 30, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    return new Response(JSON.stringify({ error: "Too many requests" }), {
      status: 429,
      headers: { "Content-Type": "application/json", ...rateLimitHeaders(rl, 30) },
    });
  }
  // NextAuth decides between the Pages Router and App Router handler based on
  // the second argument; dropping `context` makes it read `req.query` and crash.
  return handler(req, context);
}

export { handler as GET, withRateLimitedPost as POST };
