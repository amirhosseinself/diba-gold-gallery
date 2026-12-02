import Link from "next/link";
import { createOrder } from "./actions";
import { ArrowLeftIcon, CheckIcon } from "@/components/ui/icons";

const fieldClass =
  "w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";
const labelClass = "mb-1.5 block text-sm font-medium text-text-primary";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <nav aria-label="مسیر صفحه" className="text-xs text-text-secondary">
        <Link
          href="/cart"
          className="inline-block py-1 transition-colors duration-200 hover:text-deep-rose-gold"
        >
          سبد خرید
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">تسویه حساب</span>
      </nav>

      <div>
        <h1 className="text-2xl font-semibold text-text-primary">تسویه حساب</h1>
        <p className="mt-1 text-sm text-text-secondary">
          اطلاعات تماس خود را وارد کنید تا سفارش با وضعیت «در انتظار پرداخت» ثبت شود.
        </p>
      </div>

      <form action={createOrder} className="space-y-6">
        <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <h2 className="mb-4 text-base font-semibold text-text-primary">اطلاعات تماس</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="checkout-name" className={labelClass}>
                نام
              </label>
              <input
                id="checkout-name"
                name="name"
                placeholder="نام و نام خانوادگی"
                autoComplete="name"
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label htmlFor="checkout-phone" className={labelClass}>
                شماره موبایل
              </label>
              <input
                id="checkout-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                autoComplete="tel"
                dir="ltr"
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label htmlFor="checkout-address" className={labelClass}>
                آدرس
              </label>
              <textarea
                id="checkout-address"
                name="address"
                rows={3}
                placeholder="آدرس کامل تحویل"
                autoComplete="street-address"
                className={fieldClass}
                required
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-accent/25 bg-duck-egg/40 p-5 text-sm text-text-primary">
          <p className="flex items-start gap-2.5">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-deep-rose-gold" />
            پرداخت آنلاین در این مرحله فعال نیست؛ پس از ثبت سفارش، همکاران گالری برای
            هماهنگی پرداخت با شما تماس می‌گیرند.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row-reverse">
          <button
            type="submit"
            className="inline-flex h-12 w-full shrink-0 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold sm:flex-1"
          >
            ثبت سفارش
          </button>
          <Link
            href="/cart"
            className="inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:bg-bg-primary sm:w-auto"
          >
            <ArrowLeftIcon className="h-4 w-4 rotate-180" />
            بازگشت به سبد خرید
          </Link>
        </div>
      </form>
    </div>
  );
}
