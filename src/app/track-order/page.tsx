import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackOrderForm } from "./track-order-form";

export const metadata: Metadata = {
  title: "پیگیری سفارش | دیبا گالری",
  description: "وضعیت سفارش خود را با شماره سفارش و شماره موبایل مشاهده کنید.",
  alternates: { canonical: "/track-order" },
};

export default function TrackOrderPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <p className="text-[11px] tracking-[0.2em] text-text-secondary">DIBA ORDER TRACKING</p>
      <h1 className="mt-2 font-serif text-3xl text-text-primary">پیگیری سفارش</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary">
        برای مشاهده وضعیت سفارش، شماره سفارش و شماره موبایلی که هنگام ثبت سفارش وارد کرده‌اید را بنویسید.
        این صفحه فقط وضعیت همان سفارش را نمایش می‌دهد.
      </p>

      <div className="mt-6">
        <Suspense fallback={<div className="rounded-2xl border border-border bg-surface p-6 text-sm text-text-secondary">در حال بارگذاری...</div>}>
          <TrackOrderForm />
        </Suspense>
      </div>
    </div>
  );
}
