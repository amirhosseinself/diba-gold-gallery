"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

function UserIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="8" r="4" />
    </svg>
  );
}

export function AccountNavLink({ className }: { className: string }) {
  const { data, status } = useSession();
  const isAuthed = status === "authenticated" && !!data?.user;
  const href = isAuthed ? "/account" : "/login";
  const label = isAuthed ? "حساب کاربری" : "ورود";

  return (
    <Link href={href} aria-label={label} title={label} className={className}>
      <UserIcon />
    </Link>
  );
}
