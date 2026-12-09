"use client";

import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { placeOrder } from "./actions";

export function CheckoutForm({ initialName, initialPhone }: { initialName?: string; initialPhone?: string }) {
  const { items } = useCart();
  const [pending, setPending] = useState(false);

  const cartItems = items.map((i) => ({ productId: i.product.id, quantity: i.quantity }));
  const disabled = pending || cartItems.length === 0;

  return (
    <form
      action={async (fd) => {
        setPending(true);
        try {
          await placeOrder(fd);
        } finally {
          setPending(false);
        }
      }}
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6"
    >
      <input type="hidden" name="cartItems" value={JSON.stringify(cartItems)} readOnly />

      {cartItems.length === 0 ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          سبد خرید شما خالی است. ابتدا محصولی اضافه کنید.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-2 block text-sm font-medium text-text-primary">نام و نام خانوادگی</label>
          <input
            name="guestName"
            defaultValue={initialName ?? ""}
            required
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="نام گیرنده سفارش"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل</label>
          <input
            name="guestPhone"
            defaultValue={initialPhone ?? ""}
            required
            dir="ltr"
            inputMode="tel"
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="09xxxxxxxxx"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-text-primary">شهر</label>
          <input
            name="shippingCity"
            className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
            placeholder="مثلاً تهران"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-text-primary">آدرس</label>
        <textarea
          name="shippingAddress"
          rows={4}
          className="w-full rounded-xl border border-border bg-white px-3 py-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
          placeholder="آدرس کامل پستی"
        />
      </div>

      <p className="text-xs leading-6 text-text-secondary">
        پرداخت آنلاین در این مرحله فعال نیست؛ سفارش شما ثبت و توسط تیم دیبا پیگیری می‌شود.
      </p>

      <button
        type="submit"
        disabled={disabled}
        className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55"
      >
        {pending ? "در حال ثبت سفارش..." : "ثبت سفارش"}
      </button>
    </form>
  );
}
