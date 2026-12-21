"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { signOut, useSession } from "next-auth/react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Suspense } from "react";
import { AdminActionToast } from "@/components/admin/AdminActionToast";
import { AdminFormFeedback } from "@/components/admin/AdminFormFeedback";
import { GOLD_TRADE_BULLION_ENABLED } from "@/lib/gold-trade";

type NavItem = {
  href: string;
  label: string;
  icon: (props: { className?: string }) => ReactNode;
};

function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M3.5 10.5 12 3.5l8.5 7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9.8V20h12V9.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 20v-5.2h5V20" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ProductsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="m12 3 7 3.8v7.4L12 18l-7-3.8V6.8L12 3Z" strokeLinejoin="round" />
      <path d="M12 10.5 19 6.8M12 10.5 5 6.8M12 10.5V18" strokeLinecap="round" />
    </svg>
  );
}
function CategoryIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}
function CollectionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M6 4.5 9.5 8 13 4.5 16.5 8 20 4.5V17a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17V4.5L6 4.5Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 14h8" strokeLinecap="round" />
    </svg>
  );
}
function OrdersIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M7 7V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V7" strokeLinecap="round" />
      <path d="M4 7h16l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5L4 7Z" strokeLinejoin="round" />
      <path d="M9 11a3 3 0 1 0 6 0" strokeLinecap="round" />
    </svg>
  );
}
function GoldIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M7 8.5 9 5h6l2 3.5-5 9-5-9Z" strokeLinejoin="round" />
      <path d="M7 8.5h10M9 5l3 3.5L15 5M9.5 8.5 12 17.5 14.5 8.5" strokeLinecap="round" />
    </svg>
  );
}
function BlogIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M6 4.5h9.5A2.5 2.5 0 0 1 18 7v12.5H7.5A2.5 2.5 0 0 1 5 17V5.5A1 1 0 0 1 6 4.5Z" strokeLinejoin="round" />
      <path d="M8 8.5h6M8 12h6M8 15.5h3.5" strokeLinecap="round" />
      <path d="M18 19.5H7.5A2.5 2.5 0 0 1 5 17" strokeLinecap="round" />
    </svg>
  );
}
function ContentIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <rect x="4" y="4.5" width="16" height="15" rx="2.5" />
      <path d="M8 9h8M8 13h8M8 17h4.5" strokeLinecap="round" />
    </svg>
  );
}
function SettingsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
      <path d="M19 12a7 7 0 0 0-.1-1l2-1.5-1.8-3.1-2.3.8a7 7 0 0 0-1.8-1l-.3-2.4h-3.4l-.3 2.4a7 7 0 0 0-1.8 1l-2.3-.8L5.1 9.5l2 1.5a7 7 0 0 0 0 2l-2 1.5 1.8 3.1 2.3-.8a7 7 0 0 0 1.8 1l.3 2.4h3.4l.3-2.4a7 7 0 0 0 1.8-1l2.3.8 1.8-3.1-2-1.5c.1-.3.1-.7.1-1Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function LogoutIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M9 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H9" strokeLinecap="round" />
      <path d="M10 12h9" strokeLinecap="round" />
      <path d="m15 8 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M14 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 5 11 13" strokeLinecap="round" />
      <path d="M10 5H7.5A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5V14" strokeLinecap="round" />
    </svg>
  );
}

const links: NavItem[] = [
  { href: "/admin", label: "داشبورد", icon: DashboardIcon },
  { href: "/admin/products", label: "محصولات", icon: ProductsIcon },
  { href: "/admin/categories", label: "دسته‌بندی‌ها", icon: CategoryIcon },
  { href: "/admin/collections", label: "کالکشن‌ها", icon: CollectionIcon },
  { href: "/admin/orders", label: "سفارش‌ها", icon: OrdersIcon },
  { href: "/admin/gold-trade", label: GOLD_TRADE_BULLION_ENABLED ? "موجودی شمش و سکه" : "موجودی سکه", icon: GoldIcon },
  { href: "/admin/blog", label: "بلاگ", icon: BlogIcon },
  { href: "/admin/content", label: "محتوا", icon: ContentIcon },
  { href: "/admin/settings", label: "تنظیمات", icon: SettingsIcon },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="بخش‌های پنل مدیریت" className="space-y-1">
      {links.map((link) => {
        const active = isActive(pathname, link.href);
        const Icon = link.icon;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
              active
                ? "bg-deep-teal text-white shadow-[0_10px_24px_-18px_rgba(64,84,84,0.9)]"
                : "text-white/78 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                active ? "bg-white/15 text-white" : "bg-white/[0.04] text-warm-rose-gold group-hover:bg-white/10"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className={`min-w-0 truncate ${active ? "font-semibold" : "font-medium"}`}>{link.label}</span>
            {active ? <span aria-hidden="true" className="ms-auto h-1.5 w-1.5 rounded-full bg-warm-rose-gold" /> : null}
          </Link>
        );
      })}
    </nav>
  );
}

function AccountBox() {
  const { data: session } = useSession();
  const name = session?.user?.name || "مدیر گالری";
  const phone = (session?.user as { phone?: string } | undefined)?.phone;
  const initial = (name.trim()[0] || "د").toLocaleUpperCase("fa-IR");

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-warm-rose-gold/20 text-sm font-semibold text-warm-rose-gold ring-1 ring-warm-rose-gold/35">
          {initial}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-white">{name}</p>
          {phone ? (
            <p className="mt-0.5 text-xs text-white/55" dir="ltr">
              {phone}
            </p>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
        className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] text-xs font-medium text-white/80 transition-colors hover:border-rose-300/40 hover:bg-rose-500/10 hover:text-rose-100"
      >
        <LogoutIcon className="h-4 w-4" />
        خروج از حساب
      </button>
    </div>
  );
}

function AdminBrand() {
  return (
    <div className="px-1">
      <p className="text-[10px] font-medium tracking-[0.26em] text-warm-rose-gold/90">DIBA GOLD</p>
      <p className="mt-2 text-lg font-semibold text-white">پنل مدیریت</p>
      <p className="mt-1 text-xs text-white/55">مدیریت گالری و فروشگاه</p>
    </div>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <Suspense fallback={null}>
        <AdminActionToast />
      </Suspense>
      <AdminFormFeedback />
      <header className="sticky top-0 z-30 border-b border-border/70 bg-surface/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="باز کردن منوی مدیریت"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-bg-primary/60 text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <div className="min-w-0 text-center">
            <p className="text-[10px] tracking-[0.2em] text-deep-rose-gold">DIBA</p>
            <p className="truncate text-sm font-semibold text-text-primary">پنل مدیریت</p>
          </div>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl px-2 text-xs font-medium text-text-secondary transition-colors hover:bg-rose-50 hover:text-rose-700"
            aria-label="خروج از حساب"
          >
            <LogoutIcon className="h-4 w-4" />
            <span className="hidden sm:inline">خروج</span>
          </button>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="منوی مدیریت">
          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-deep-teal/45 backdrop-blur-[2px]"
          />
          <aside className="absolute inset-y-0 start-0 flex w-[18.5rem] max-w-[86%] flex-col overflow-y-auto border-e border-white/10 bg-deep-teal p-4 shadow-2xl">
            <div className="mb-5 flex items-start justify-between gap-3">
              <AdminBrand />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن منو"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
            <div className="mt-auto pt-6">
              <AccountBox />
              <Link
                href="/"
                className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/12 text-xs font-medium text-white/80 transition-colors hover:border-accent/60 hover:bg-white/[0.06] hover:text-white"
              >
                <ExternalLinkIcon className="h-4 w-4" />
                مشاهده سایت
              </Link>
            </div>
          </aside>
        </div>
      ) : null}

      <div className="mx-auto flex max-w-[90rem] gap-5 px-4 py-4 lg:gap-6 lg:px-6 lg:py-6">
        <aside className="hidden w-[17rem] shrink-0 lg:block">
          <div className="sticky top-6 overflow-hidden rounded-2xl border border-deep-teal/20 bg-deep-teal p-4 shadow-[0_24px_60px_-30px_rgba(64,84,84,0.75)]">
            <div className="pointer-events-none absolute" aria-hidden="true" />
            <AdminBrand />
            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-3 px-1 text-[10px] font-medium tracking-[0.18em] text-white/45">منوی اصلی</p>
              <NavLinks pathname={pathname} />
            </div>
            <AccountBox />
            <Link
              href="/"
              className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/12 text-xs font-medium text-white/80 transition-colors hover:border-accent/60 hover:bg-white/[0.06] hover:text-white"
            >
              <ExternalLinkIcon className="h-4 w-4" />
              مشاهده سایت
            </Link>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="min-h-[calc(100vh-3rem)]">{children}</div>
        </main>
      </div>
    </div>
  );
}
