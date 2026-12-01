"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/providers/CartProvider";
import { MiniCartDrawer } from "@/components/storefront/MiniCartDrawer";
import { CartIcon } from "@/components/ui/icons";

const faNumber = new Intl.NumberFormat("fa-IR");

export function CartCount() {
  const { count } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const cartActive = pathname === "/cart" || pathname.startsWith("/checkout");

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-label="سبد خرید"
        title="سبد خرید"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-current={cartActive ? "page" : undefined}
        className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 ${
          cartActive
            ? "bg-bg-primary text-deep-rose-gold"
            : "text-text-primary hover:bg-bg-primary hover:text-deep-rose-gold"
        }`}
      >
        <CartIcon className="h-5 w-5" />
        <AnimatePresence>
          {count > 0 ? (
            <motion.span
              key="cart-badge"
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.6 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className="absolute -top-0.5 -end-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-deep-teal px-1.5 py-0.5 text-[10px] font-semibold leading-none text-on-dark tabular-nums"
            >
              {count > 99 ? "۹۹+" : faNumber.format(count)}
            </motion.span>
          ) : null}
        </AnimatePresence>
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {count > 0 ? `${faNumber.format(count)} کالا در سبد خرید` : ""}
        </span>
      </button>

      <MiniCartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}
