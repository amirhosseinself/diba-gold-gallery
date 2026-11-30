"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";
import type { Product } from "@/features/products/types";

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke={filled ? "none" : "currentColor"}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3.5.35-4.9 1.3L12 8.3l-1.6-1.3C9.1 3.35 7.3 3 5.5 3 3.8 3 2.4 4 2.4 5.5c0 2.3 1.5 4.05 3 5.5l7 7a1 1 0 0 0 1.4 0l7-7c1.49-1.46 3-3.21 3-5.5 0-1.26-1-2.3-2.4-3z" />
  </svg>
);

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { show } = useToast();
  const formatter = new Intl.NumberFormat("fa-IR");
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group flex flex-col gap-4 rounded-xl bg-surface border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-md">
      <div className="relative overflow-hidden rounded-lg bg-bg-secondary aspect-square">
        <Link href={`/products/${product.slug}`} className="block">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={600}
            height={600}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </Link>
        {product.isAvailable === false && (
          <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/60 backdrop-blur-sm">
            <span className="text-xs font-medium text-bg-secondary">ناموجود</span>
          </div>
        )}
        <div className="absolute top-2 right-2 flex gap-1">
          <span className="text-xs font-medium bg-duck-egg px-2 py-0.5 rounded text-text-primary">
            {product.purity}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggle(product);
              show(wishlisted ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی");
            }}
            aria-pressed={wishlisted}
            className={`rounded p-1.5 transition-colors duration-200 ${wishlisted ? "bg-accent text-bg-secondary" : "bg-surface border border-border text-text-primary hover:bg-accent hover:text-bg-secondary"}`}
            aria-label={wishlisted ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"}
          >
            <HeartIcon filled={wishlisted} />
          </button>
        </div>
      </div>
      <div className="space-y-2 pt-3">
        <h3 className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-xs text-text-secondary">
          {product.purity} · {product.netWeight} گرم
        </p>
        <p className="text-sm font-bold text-price">
          {formatter.format(product.manualPrice)} تومان
        </p>
        <div className="flex gap-2">
          <button
            disabled={!product.isAvailable}
            onClick={() => {
              addItem(product);
              show("به سبد خرید اضافه شد");
            }}
            className="flex-1 rounded-md bg-deep-teal px-3 py-1.5 text-xs text-bg-secondary hover:bg-deep-rose-gold disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
          >
            افزودن
          </button>
        </div>
      </div>
    </article>
  );
}