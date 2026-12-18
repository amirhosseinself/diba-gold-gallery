import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ShieldCheckIcon } from "@/components/ui/icons";
import { getSession } from "@/lib/auth";
import { AccountNav } from "./_components/AccountNav";
import { SignOutButton } from "./SignOutButton";

export const instant = false;
export const metadata: Metadata = {
  title: {
    default: "حساب کاربری",
    template: "%s | حساب کاربری",
  },
  robots: { index: false, follow: false },
};

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session?.user) redirect("/login?callbackUrl=/account");
  const user = session.user;
  const isAdmin = (user as { role?: string | null }).role === "admin";

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_10px_40px_-28px_rgba(0,0,0,0.35)]">
        <div className="border-b border-border bg-linear-to-br from-accent-secondary/35 via-surface to-accent/10 px-5 py-6 sm:px-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-[0.22em] text-deep-rose-gold">DIBA GOLD ACCOUNT</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-deep-teal text-sm font-semibold text-white ring-4 ring-accent/15">
                  {(user.name?.trim()?.[0] || "ک").toLocaleUpperCase("fa-IR")}
                </div>
                <div className="min-w-0">
                  <h1 className="truncate font-sans text-2xl text-text-primary sm:text-3xl">
                    {user.name?.trim() || "حساب کاربری"}
                  </h1>
                  <p className="mt-1 text-sm text-text-secondary" dir="ltr">{user.phone ?? ""}</p>
                </div>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-text-secondary">
                سفارش‌ها، آدرس‌های تحویل و اطلاعات حساب خود را از این بخش مدیریت کنید.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isAdmin ? (
                <Link
                  href="/admin"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-deep-teal px-4 text-sm font-medium text-white shadow-[0_12px_24px_-16px_rgba(64,84,84,0.9)] transition-colors hover:bg-deep-rose-gold"
                >
                  <ShieldCheckIcon className="h-4 w-4" />
                  داشبورد ادمین
                </Link>
              ) : null}
              <Link
                href="/products"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border bg-white/90 px-4 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-4 w-4" aria-hidden="true">
                  <path d="m12 3 7 3.8v7.4L12 18l-7-3.8V6.8L12 3Z" strokeLinejoin="round" />
                  <path d="M12 10.5 19 6.8M12 10.5 5 6.8M12 10.5V18" strokeLinecap="round" />
                </svg>
                مشاهده محصولات
              </Link>
              <SignOutButton />
            </div>
          </div>

          <div className="mt-6">
            <AccountNav />
          </div>
        </div>

        <div className="bg-bg-primary/30 p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
