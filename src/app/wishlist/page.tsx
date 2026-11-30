"use client";

import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/components/providers/WishlistProvider";

export default function WishlistPage() {
  const { items, remove } = useWishlist();
  const formatter = new Intl.NumberFormat("fa-IR");

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-center space-y-4">
        <h1 className="text-2xl font-semibold">لیست علاقه‌مندی خالی است</h1>
        <Link href="/products" className="inline-flex rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">علاقه‌مندی‌ها</h1>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
        {items.map((product) => (
          <div key={product.id} className="space-y-2">
            <Link href={`/products/${product.slug}`}>
              <Image src={product.imageUrl} alt={product.name} width={600} height={600} className="rounded-lg bg-bg-secondary" />
            </Link>
            <p className="text-sm font-medium">{product.name}</p>
            <p className="text-sm text-price">{formatter.format(product.manualPrice)} تومان</p>
            <button onClick={() => remove(product.id)} className="text-xs text-error">
              حذف
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}