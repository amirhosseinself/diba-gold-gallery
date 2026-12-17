"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { ClearCartOnSuccess } from "@/components/cart/ClearCartOnSuccess";
import { lookupOrder, type TrackOrderResult } from "./actions";
import {
  ORDER_STATUS_BADGE_CLASS,
  ORDER_STATUS_DESCRIPTIONS,
  ORDER_STATUS_LABELS,
  orderStatusSteps,
} from "@/lib/order-status";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));
}

export function TrackOrderForm() {
  const sp = useSearchParams();
  const initialOrder = sp.get("orderNumber") ?? "";
  const paid = sp.get("paid");
  const payment = sp.get("payment");
  const [state, action, pending] = useActionState<TrackOrderResult | null, FormData>(lookupOrder, null);

  return (
    <div className="space-y-6">
      {paid === "1" ? <ClearCartOnSuccess /> : null}
      {paid === "1" ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          پرداخت با موفقیت ثبت شد. جزئیات سفارش در ادامه قابل مشاهده است.
        </div>
      ) : null}
      {payment === "failed" ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          پرداخت انجام نشد یا لغو شد. اگر مبلغی کسر شده باشد، با پشتیبانی تماس بگیرید.
        </div>
      ) : null}

      <form action={action} className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="orderNumber" className="mb-2 block text-sm font-medium text-text-primary">شماره سفارش</label>
            <input
              id="orderNumber"
              name="orderNumber"
              defaultValue={initialOrder}
              required
              dir="ltr"
              autoComplete="off"
              className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
              placeholder="مثلاً DIBA-1234567890"
            />
          </div>
          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل</label>
            <input
              id="phone"
              name="phone"
              required
              dir="ltr"
              inputMode="tel"
              autoComplete="tel"
              className="h-12 w-full rounded-xl border border-border bg-white px-3 text-sm text-text-primary outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
              placeholder="09xxxxxxxxx"
            />
          </div>
        </div>

        <p className="mt-4 text-xs leading-6 text-text-secondary">
          برای حفظ حریم خصوصی، اطلاعات کامل سفارش نمایش داده نمی‌شود.
        </p>

        {state && !state.ok ? (
          <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {state.message}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-4 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto sm:min-w-44"
        >
          {pending ? "در حال بررسی..." : "مشاهده وضعیت سفارش"}
        </button>
      </form>

      {state?.ok ? (
        <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6" aria-live="polite">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] tracking-[0.18em] text-text-secondary">نتیجه پیگیری</p>
              <h2 className="mt-2 text-xl font-semibold text-text-primary">
                سفارش <span className="tabular-nums">{state.order.orderNumber}</span>
              </h2>
              <p className="mt-2 text-sm text-text-secondary tabular-nums">ثبت شده در {formatDate(state.order.createdAt)}</p>
            </div>
            <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${ORDER_STATUS_BADGE_CLASS[state.order.status]}`}>
              {ORDER_STATUS_LABELS[state.order.status]}
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-bg-primary px-4 py-3">
              <p className="text-[11px] text-text-secondary">وضعیت پرداخت</p>
              <p className="mt-1 text-sm font-medium text-text-primary">{state.order.paymentStatus === "paid" ? "پرداخت شده" : "در انتظار پرداخت"}</p>
            </div>
            <div className="rounded-xl bg-bg-primary px-4 py-3">
              <p className="text-[11px] text-text-secondary">تعداد اقلام</p>
              <p className="mt-1 text-sm font-medium text-text-primary tabular-nums">{new Intl.NumberFormat("fa-IR").format(state.order.itemCount)} قلم</p>
            </div>
            <div className="rounded-xl bg-bg-primary px-4 py-3">
              <p className="text-[11px] text-text-secondary">مبلغ کل</p>
              <p className="mt-1 text-sm font-medium text-price tabular-nums">{new Intl.NumberFormat("fa-IR").format(state.order.total)} تومان</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-text-primary">مراحل سفارش</h3>
            <ol className="mt-4 space-y-4">
              {orderStatusSteps(state.order.status).map((step, index, arr) => {
                const done = step.state === "done";
                const current = step.state === "current";
                const cancelled = step.state === "cancelled";
                return (
                  <li key={step.key} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span
                        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                          cancelled
                            ? "border-rose-300 bg-rose-50 text-rose-700"
                            : done
                              ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                              : current
                                ? "border-deep-rose-gold bg-deep-rose-gold text-white"
                                : "border-border bg-bg-primary text-text-secondary"
                        }`}
                        aria-hidden="true"
                      >
                        {done ? "✓" : cancelled ? "×" : new Intl.NumberFormat("fa-IR").format(index + 1)}
                      </span>
                      {index < arr.length - 1 ? <span className={`mt-1 h-full min-h-6 w-px ${done ? "bg-emerald-200" : "bg-border"}`} /> : null}
                    </div>
                    <div className="pb-1">
                      <p className={`text-sm font-medium ${current || done || cancelled ? "text-text-primary" : "text-text-secondary"}`}>
                        {step.label}
                        {current ? <span className="mr-2 text-[11px] font-normal text-deep-rose-gold">(وضعیت فعلی)</span> : null}
                      </p>
                      <p className="mt-1 text-xs leading-6 text-text-secondary">{step.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <p className="mt-6 rounded-xl border border-border bg-bg-primary px-4 py-3 text-xs leading-6 text-text-secondary">
            {ORDER_STATUS_DESCRIPTIONS[state.order.status]}
          </p>
        </section>
      ) : null}
    </div>
  );
}
