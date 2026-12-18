"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

function DashboardIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M3.5 10.5 12 3.5l8.5 7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9.8V20h12V9.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function OrdersIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M7 7V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V7" strokeLinecap="round" />
      <path d="M4 7h16l-1 12.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5L4 7Z" strokeLinejoin="round" />
    </svg>
  );
}
function AddressIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function ProfileIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1" strokeLinecap="round" />
    </svg>
  );
}

type Item = { href: string; label: string; icon: (props: { className?: string }) => ReactNode };

const items: Item[] = [
  { href: "/account", label: "داشبورد", icon: DashboardIcon },
  { href: "/account/orders", label: "سفارش‌ها", icon: OrdersIcon },
  { href: "/account/addresses", label: "آدرس‌ها", icon: AddressIcon },
  { href: "/account/profile", label: "پروفایل", icon: ProfileIcon },
];

export function AccountNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="بخش‌های حساب کاربری"
      className="-mx-1 flex gap-2 overflow-x-auto rounded-2xl bg-bg-primary/60 p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {items.map((item) => {
        const active = item.href === "/account" ? pathname === "/account" : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex h-11 shrink-0 items-center gap-2.5 rounded-xl px-3.5 text-sm font-medium transition-all ${
              active
                ? "bg-deep-teal text-white shadow-[0_10px_24px_-16px_rgba(64,84,84,0.9)]"
                : "text-text-secondary hover:bg-surface hover:text-text-primary"
            }`}
          >
            <span
              className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${
                active ? "bg-white/15 text-white" : "bg-surface text-deep-rose-gold"
              }`}
            >
              <Icon className="h-4 w-4" />
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
