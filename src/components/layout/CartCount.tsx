"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { MiniCartDrawer } from "@/components/storefront/MiniCartDrawer";

const CartIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23.4 1H3" />
  </svg>
);

export function CartCount() {
  const { count } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Link href="/cart" aria-label="سبد خرید" className="relative">
      سبد خرید
      {count > 0 ? (
        <span
          suppressHydrationWarning
          className="mr-1 rounded-full bg-accent px-2 py-0.5 text-xs text-bg-secondary"
        >
          {count}
        </span>
      ) : null}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-2 hidden md:block p-2 hover:bg-bg-secondary rounded-full"
        aria-label="باز کردن سبد خرید"
      >
        <CartIcon />
      </button>
      <MiniCartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </Link>
  );
}