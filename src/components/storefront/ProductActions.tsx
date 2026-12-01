"use client";

import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CartIcon, HeartIcon } from "@/components/ui/icons";
import type { Product } from "@/features/products/types";

export function ProductActions({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="flex gap-3">
      <button
        type="button"
        disabled={!product.isAvailable}
        onClick={() => {
          addItem(product);
          show("به سبد خرید اضافه شد");
        }}
        className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:bg-border disabled:text-text-secondary"
      >
        <CartIcon className="h-4 w-4" />
        {product.isAvailable ? "افزودن به سبد خرید" : "ناموجود"}
      </button>
      <button
        type="button"
        onClick={() => {
          toggle(product);
          show(wishlisted ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
        }}
        aria-pressed={wishlisted}
        aria-label={wishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
        className={`inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors duration-200 ${
          wishlisted
            ? "border-deep-rose-gold bg-deep-rose-gold text-on-dark"
            : "border-border text-text-primary hover:border-accent hover:bg-bg-primary"
        }`}
      >
        <HeartIcon filled={wishlisted} className="h-4 w-4" />
        <span className="hidden sm:inline">
          {wishlisted ? "حذف از علاقه‌مندی" : "علاقه‌مندی"}
        </span>
      </button>
    </div>
  );
}
