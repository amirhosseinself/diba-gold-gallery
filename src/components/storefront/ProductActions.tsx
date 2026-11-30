"use client";

import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import type { Product } from "@/features/products/types";

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="flex gap-3">
      <button
        onClick={() => addItem(product)}
        className="rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary"
      >
        افزودن به سبد خرید
      </button>
      <button
        onClick={() => toggle(product)}
        aria-pressed={wishlisted}
        className="rounded-md border border-border px-5 py-2 text-sm"
      >
        {wishlisted ? "حذف از علاقه‌مندی" : "علاقه‌مندی"}
      </button>
    </div>
  );
}