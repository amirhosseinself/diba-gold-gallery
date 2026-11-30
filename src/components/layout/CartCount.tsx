"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";

export function CartCount() {
  const { count } = useCart();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  return (
    <Link href="/cart" aria-label="Cart" className="relative">
      سبد خرید
      {mounted && count > 0 ? (
        <span className="mr-1 rounded-full bg-accent px-2 py-0.5 text-xs text-bg-secondary">{count}</span>
      ) : null}
    </Link>
  );
}