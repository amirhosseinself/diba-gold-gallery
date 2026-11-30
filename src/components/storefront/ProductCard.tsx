"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import type { Product } from "@/features/products/types";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const formatter = new Intl.NumberFormat("fa-IR");
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group flex flex-col gap-3">
      <Link href={`/products/${product.slug}`} className="overflow-hidden rounded-lg bg-bg-secondary">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={600}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-text-primary">{product.name}</h3>
        <p className="text-xs text-text-secondary">
          {product.purity} · {product.netWeight} گرم
        </p>
        <p className="text-sm font-semibold text-price">
          {formatter.format(product.manualPrice)} تومان
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => addItem(product)}
            className="rounded-md bg-text-primary px-3 py-1 text-xs text-bg-secondary"
          >
            افزودن
          </button>
          <button
            onClick={() => toggle(product)}
            aria-pressed={wishlisted}
            className="rounded-md border border-border px-3 py-1 text-xs"
          >
            {wishlisted ? "حذف از علاقه‌مندی" : "علاقه‌مندی"}
          </button>
        </div>
      </div>
    </article>
  );
}