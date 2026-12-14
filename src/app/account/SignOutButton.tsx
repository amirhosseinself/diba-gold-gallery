"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="inline-flex h-10 items-center justify-center rounded-xl border border-border px-4 text-sm text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold"
    >
      خروج از حساب
    </button>
  );
}
