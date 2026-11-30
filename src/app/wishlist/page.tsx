"use client";

import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useCart } from "@/components/providers/CartProvider";
import { useToast } from "@/components/providers/ToastProvider";

export default function WishlistPage() {
  const { items, remove } = useWishlist();
  const { addItem } = useCart();
  const { show } = useToast();
  const formatter = new Intl.NumberFormat("fa-IR");

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-6">
        <div className="rounded-full bg-bg-secondary p-8 inline-block">
          🤍
        </div>
        <h1 className="text-2xl font-semibold text-text-primary">لیست علاقه‌مندی خالی است</h1>
        <p className="text-sm text-text-secondary">هیچ محصولی در لیست علاقه‌مندی شما نیست.</p>
        <Link href="/products" className="inline-flex rounded-md bg-text-primary px-6 py-2.5 text-sm text-bg-secondary hover:bg-deep-rose-gold transition-colors">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold text-text-primary">علاقه‌مندی‌ها</h1>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <div key={product.id} className="space-y-2">
            <div className="relative group overflow-hidden rounded-lg bg-bg-secondary aspect-square">
              <Link href={`/products/${product.slug}`}>
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  width={600}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  remove(product.id);
                  show("حذف از علاقه‌مندی");
                }}
                className="absolute top-2 left-2 rounded p-1.5 bg-surface border border-border text-text-primary hover:bg-accent hover:text-bg-secondary transition-colors"
                aria-label="حذف از علاقه‌مندی"
              >
                ♥
              </button>
            </div>
            <Link href={`/products/${product.slug}`} className="text-sm font-medium text-text-primary hover:text-accent">
              {product.name}
            </Link>
            <p className="text-sm font-semibold text-price">{formatter.format(product.manualPrice)} تومان</p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  addItem(product);
                  show("به سبد خرید اضافه شد");
                }}
                className="flex-1 rounded-md bg-text-primary px-3 py-1.5 text-xs text-bg-secondary hover:bg-deep-rose-gold"
              >
                افزودن
              </button>
              <button
                onClick={() => remove(product.id)}
                className="rounded-md border border-border px-3 py-1.5 text-xs text-error hover:bg-error/10"
              >
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}