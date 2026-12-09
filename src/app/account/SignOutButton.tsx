"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="inline-flex h-10 items-center justify-center border border-border-medium px-4 text-sm text-text-primary transition-colors hover:border-primary hover:text-primary"
    >
      خروج از حساب
    </button>
  );
}
