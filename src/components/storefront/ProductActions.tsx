"use client";

import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import type { Product } from "@/features/products/types";

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="flex gap-3">
      <button
        disabled={!product.isAvailable}
        onClick={() => {
          addItem(product);
          show("به سبد خرید اضافه شد");
        }}
        className="flex-1 rounded-md bg-text-primary px-5 py-2.5 text-sm text-bg-secondary hover:bg-deep-rose-gold disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        افزودن به سبد خرید
      </button>
      <button
        onClick={() => {
          toggle(product);
          show(wishlisted ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی");
        }}
        aria-pressed={wishlisted}
        className="rounded-md border border-border px-5 py-2.5 text-sm hover:bg-duck-egg/40 transition-colors"
      >
        {wishlisted ? "حذف از علاقه‌مندی" : "علاقه‌مندی"}
      </button>
    </div>
  );
}