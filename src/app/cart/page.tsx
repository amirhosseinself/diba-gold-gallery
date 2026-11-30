"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/providers/CartProvider";
import { useWishlist } from "@/components/providers/WishlistProvider";
import { useToast } from "@/components/providers/ToastProvider";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal, clear } = useCart();
  const { remove } = useWishlist();
  const { show } = useToast();
  const formatter = new Intl.NumberFormat("fa-IR");

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-6">
        <div className="rounded-full bg-bg-secondary p-8 inline-block">
          🛒
        </div>
        <h1 className="text-2xl font-semibold text-text-primary">سبد خرید خالی است</h1>
        <p className="text-sm text-text-secondary">هیچ محصولی در سبد خرید شما نیست.</p>
        <Link href="/products" className="inline-flex rounded-md bg-text-primary px-6 py-2.5 text-sm text-bg-secondary hover:bg-deep-rose-gold transition-colors">
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-8">
      <h1 className="text-2xl font-semibold text-text-primary">سبد خرید</h1>
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
        {/* Items */}
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="flex gap-4 rounded-xl bg-surface border border-border p-4">
              <Image
                src={item.product.imageUrl}
                alt={item.product.name}
                width={120}
                height={120}
                className="rounded-lg object-cover"
              />
              <div className="flex-1 space-y-2">
                <Link href={`/products/${item.product.slug}`} className="text-sm font-medium text-text-primary hover:text-accent">
                  {item.product.name}
                </Link>
                <p className="text-xs text-text-secondary">{item.product.purity} · {item.product.netWeight} گرم</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="rounded border border-border px-2 py-1 text-xs hover:bg-bg-secondary"
                  >
                    −
                  </button>
                  <span className="text-sm font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="rounded border border-border px-2 py-1 text-xs hover:bg-bg-secondary"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => {
                    removeItem(item.product.id);
                    remove(item.product.id);
                    show("حذف از سبد خرید");
                  }}
                  className="text-xs text-error hover:underline"
                >
                  حذف
                </button>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-price">
                  {formatter.format(item.product.manualPrice * item.quantity)} تومان
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="rounded-xl bg-surface border border-border p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-6">خلاصه سفارش</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">جمع محصولات:</span>
              <span className="font-medium">{formatter.format(subtotal)} تومان</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">هزینه حمل:</span>
              <span className="font-medium">رایگان</span>
            </div>
            <div className="flex justify-between border-t pt-3 text-sm">
              <span className="font-medium text-text-primary">مجموع:</span>
              <span className="font-bold text-price">{formatter.format(subtotal)} تومان</span>
            </div>
          </div>
          <div className="mt-8 space-y-3">
            <button
              className="w-full rounded-md bg-text-primary px-5 py-3 text-sm text-bg-secondary hover:bg-deep-rose-gold transition-colors"
              disabled={items.length === 0}
            >
              ادامه سفارش
            </button>
            <button
              onClick={() => {
                clear();
                show("سبد خرید خالی شد");
              }}
              className="w-full rounded-md border border-border px-5 py-3 text-sm text-text-primary hover:bg-bg-secondary transition-colors"
            >
              خالی کردن سبد
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}