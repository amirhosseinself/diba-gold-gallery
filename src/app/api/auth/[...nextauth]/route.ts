import NextAuth from "next-auth";
import type { NextAuthOptions, Session } from "next-auth";
import type { NextRequest } from "next/server";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { verifyOtp } from "@/lib/otp";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

type AuthUser = {
  id: string;
  phone: string;
  name: string | null;
  role: string;
  email: string | null;
  tokenVersion: number;
};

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
        const password = credentials?.password ?? "";
        const otp = credentials?.otp?.trim() ?? "";

        const rl = checkRateLimit({
          key: `auth-signin:${ip}:${phone || "unknown"}`,
          limit: 10,
          windowMs: 15 * 60 * 1000,
        });
        if (!rl.ok) {
          throw new Error("تعداد تلاش‌های شما زیاد است. کمی بعد دوباره تلاش کنید.");
        }

        if (!/^09\d{9}$/.test(phone)) {
          throw new Error("شماره موبایل یا رمز عبور نادرست است.");
        }

        // Admin two-factor login: password was pre-checked by /api/auth/login-start,
        // then a purpose-scoped admin-login OTP is verified here.
        if (otp) {
          const result = await verifyOtp(phone, otp, "admin-login");
          if (!result.ok) {
            throw new Error("کد وارد شده نامعتبر یا منقضی شده است.");
          }

          const user = await prisma.user.findUnique({
            where: { id: result.userId },
            select: { id: true, phone: true, name: true, role: true, email: true, tokenVersion: true },
          });
          if (!user || user.role !== "admin") {
            throw new Error("دسترسی مدیریت مجاز نیست.");
          }

          await prisma.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
          });

          return user satisfies AuthUser;
        }

        if (!password) {
          throw new Error("شماره موبایل یا رمز عبور نادرست است.");
        }

        // Customer login: phone + password only, no SMS OTP on regular logins.
        const user = await prisma.user.findUnique({
          where: { phone },
          select: {
            id: true,
            phone: true,
            name: true,
            role: true,
            email: true,
            password: true,
            tokenVersion: true,
          },
        });
        if (!user || !user.password) {
          throw new Error("شماره موبایل یا رمز عبور نادرست است.");
        }

        const passwordOk = await bcrypt.compare(password, user.password);
        if (!passwordOk) {
          throw new Error("شماره موبایل یا رمز عبور نادرست است.");
        }

        if (user.role === "admin") {
          throw new Error("برای ورود مدیران از صفحه ورود مدیریت استفاده کنید.");
        }

        await prisma.user.update({
          where: { id: user.id },
          data: { lastLoginAt: new Date() },
        });

        // Never return the password hash to NextAuth callbacks/events.
        return {
          id: user.id,
          phone: user.phone,
          name: user.name,
          role: user.role,
          email: user.email,
          tokenVersion: user.tokenVersion,
        } satisfies AuthUser;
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
        const authUser = user as AuthUser;
        token.id = authUser.id;
        token.role = authUser.role;
        token.phone = authUser.phone;
        token.tokenVersion = authUser.tokenVersion;
        return token;
      }

      const userId = typeof token.id === "string" ? token.id : undefined;
      if (!userId) return {};

      // Validate tokenVersion against DB on every session read so a password
      // reset immediately revokes all previously issued JWTs.
      const dbUser = await prisma.user.findUnique({
        where: { id: userId },
        select: { tokenVersion: true, role: true, phone: true, name: true, email: true },
      });
      if (!dbUser || dbUser.tokenVersion !== token.tokenVersion) {
        return {};
      }

      token.role = dbUser.role;
      token.phone = dbUser.phone;
      token.name = dbUser.name;
      token.email = dbUser.email;
      return token;
    },
    async session({ session, token }) {
      if (!token || typeof token.id !== "string") {
        return null as unknown as Session;
      }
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
  secret: process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET,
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
