"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/account", label: "داشبورد" },
  { href: "/account/orders", label: "سفارش‌ها" },
  { href: "/account/addresses", label: "آدرس‌ها" },
  { href: "/account/profile", label: "پروفایل" },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="بخش‌های حساب کاربری" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {items.map((item) => {
        const active = item.href === "/account" ? pathname === "/account" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`inline-flex h-10 shrink-0 items-center rounded-xl px-4 text-sm font-medium transition-colors ${
              active
                ? "bg-deep-teal text-white"
                : "border border-border bg-surface text-text-secondary hover:border-accent hover:text-text-primary"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
