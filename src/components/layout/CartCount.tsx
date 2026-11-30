"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { MiniCartDrawer } from "@/components/storefront/MiniCartDrawer";

const CartIcon = () => (
  <svg
    width="20"
    height="20"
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
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative p-2 hover:bg-bg-secondary rounded-full transition-colors"
        aria-label="سبد خرید"
      >
        <CartIcon />
        {count > 0 ? (
          <span className="absolute top-0 right-0 rounded-full bg-accent px-2 py-0.5 text-xs text-bg-secondary">
            {count}
          </span>
        ) : null}
      </button>
      <MiniCartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}