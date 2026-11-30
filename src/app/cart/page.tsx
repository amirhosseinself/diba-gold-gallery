"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/providers/CartProvider";


export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clear } = useCart();
  const formatter = new Intl.NumberFormat("fa-IR");

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-center space-y-4">
        <h1 className="text-2xl font-semibold">سبد خرید خالی است</h1>
        <Link href="/products" className="inline-flex rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">سبد خرید</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.product.id} className="flex items-center gap-4 rounded-lg bg-bg-secondary p-4">
            <Image src={item.product.imageUrl} alt={item.product.name} width={80} height={80} className="rounded-md" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium">{item.product.name}</p>
              <p className="text-xs text-text-secondary">{item.product.purity} · {item.product.netWeight} گرم</p>
              <p className="text-sm text-price">{formatter.format(item.product.manualPrice)} تومان</p>
            </div>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.product.id, Number(e.target.value))}
              className="w-16 rounded border border-border px-2 py-1 text-sm"
            />
            <button onClick={() => removeItem(item.product.id)} className="text-sm text-error">
              حذف
            </button>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg bg-bg-secondary p-4">
        <p className="text-sm font-semibold">جمع کل: {formatter.format(subtotal)} تومان</p>
        <div className="flex gap-3">
          <button onClick={clear} className="rounded-md border border-border px-4 py-2 text-sm">
            خالی کردن
          </button>
          <button className="rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary">
            ادامه خرید
          </button>
        </div>
      </div>
    </div>
  );
}