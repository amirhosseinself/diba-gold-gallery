"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside className="w-52 shrink-0 space-y-2 text-sm">
          <p className="px-2 pb-2 text-[11px] tracking-[0.18em] text-text-secondary">پنل مدیریت</p>
          {links.map((l) => {
            const active = pathname === l.href || (l.href !== "/admin" && pathname.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-lg border px-3 py-2 transition-colors ${
                  active
                    ? "border-accent bg-surface text-text-primary"
                    : "border-border bg-surface text-text-secondary hover:border-accent hover:text-text-primary"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
