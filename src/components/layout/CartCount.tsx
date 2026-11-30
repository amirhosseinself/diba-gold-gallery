"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { MiniCartDrawer } from "@/components/storefront/MiniCartDrawer";

export function CartCount() {
  const { count } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Link href="/cart" aria-label="Cart" className="relative">
      سبد خرید
      {count > 0 ? (
        <span className="mr-1 rounded-full bg-accent px-2 py-0.5 text-xs text-bg-secondary">{count}</span>
      ) : null}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-2 hidden md:block p-2 hover:bg-bg-secondary rounded-full"
        aria-label="باز کردن سبد خرید"
      >
        🛒
      </button>
      <MiniCartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </Link>
  );
}