"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

const links = [
  { href: "/admin", label: "داشبورد" },
  { href: "/admin/products", label: "محصولات" },
  { href: "/admin/categories", label: "دسته‌بندی‌ها" },
  { href: "/admin/collections", label: "کالکشن‌ها" },
  { href: "/admin/orders", label: "سفارش‌ها" },
  { href: "/admin/gold-trade", label: "موجودی شمش و سکه" },
  { href: "/admin/blog", label: "بلاگ" },
  { href: "/admin/content", label: "محتوا" },
  { href: "/admin/settings", label: "تنظیمات" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/admin" && pathname.startsWith(`${href}/`));
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="space-y-1.5">
      {links.map((link) => {
        const active = isActive(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`block rounded-lg border px-3 py-2 text-sm transition-colors ${
              active
                ? "border-accent bg-bg-primary font-medium text-text-primary"
                : "border-transparent text-text-secondary hover:border-border hover:bg-bg-primary hover:text-text-primary"
            }`}
          >
            {link.label}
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

  return (
    <div className="mt-6 rounded-xl border border-border bg-surface p-3">
      <p className="truncate text-sm font-medium text-text-primary">{name}</p>
      {phone ? (
        <p className="mt-0.5 text-xs text-text-secondary" dir="ltr">
          {phone}
        </p>
      ) : null}
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
        className="mt-3 h-9 w-full rounded-lg border border-border text-xs text-text-secondary transition-colors hover:border-rose-300 hover:text-rose-700"
      >
        خروج از حساب
      </button>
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
    <div className="min-h-screen bg-bg-primary">
      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="باز کردن منوی مدیریت"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-primary transition-colors hover:border-accent"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <p className="text-sm font-medium text-text-primary">پنل مدیریت دیبا</p>
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="text-xs text-text-secondary transition-colors hover:text-rose-700"
          >
            خروج
          </button>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="منوی مدیریت">
          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-deep-teal/40 backdrop-blur-sm"
          />
          <aside className="absolute inset-y-0 start-0 flex w-72 max-w-[85%] flex-col overflow-y-auto border-e border-border bg-bg-primary p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[11px] tracking-[0.18em] text-text-secondary">پنل مدیریت</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن منو"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-primary"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} />
            <AccountsFooter />
          </aside>
        </div>
      ) : null}

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-6">
            <p className="px-3 pb-3 text-[11px] tracking-[0.18em] text-text-secondary">پنل مدیریت</p>
            <NavLinks pathname={pathname} />
            <AccountBox />
            <Link
              href="/"
              className="mt-3 block rounded-lg border border-border px-3 py-2 text-center text-xs text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
            >
              مشاهده سایت
            </Link>
          </div>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

/** Footer used inside the mobile drawer; keeps the account box out of the desktop sticky rail duplication. */
function AccountsFooter() {
  return (
    <div className="mt-auto pt-6">
      <AccountBox />
      <Link
        href="/"
        className="mt-3 block rounded-lg border border-border px-3 py-2 text-center text-xs text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
      >
        مشاهده سایت
      </Link>
    </div>
  );
}
