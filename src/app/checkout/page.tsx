import { createOrder } from "./actions";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">تسویه حساب</h1>
      <form action={createOrder} className="space-y-4">
        <input name="name" placeholder="نام" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <input name="phone" placeholder="موبایل" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <textarea name="address" placeholder="آدرس" className="w-full rounded border border-border px-3 py-2 text-sm" required />
        <button type="submit" className="rounded-md bg-text-primary px-5 py-2 text-sm text-bg-secondary">
          ثبت سفارش (پرداخت نشده)
        </button>
      </form>
      <p className="text-xs text-text-secondary">
        سفارش با وضعیت pending/unpaid ایجاد می‌شود. پرداخت واقعی فعال نیست.
      </p>
    </div>
  );
}