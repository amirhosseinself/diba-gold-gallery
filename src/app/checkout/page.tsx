import { createOrder } from "./actions";

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-8">
      <h1 className="text-2xl font-semibold text-text-primary">تسویه حساب</h1>
      <p className="text-sm text-text-secondary">
        سفارش شما با وضعیت <span className="font-medium">pending / unpaid</span> ثبت می‌شود.
        پرداخت واقعی در این مرحله فعال نیست.
      </p>
      <form action={createOrder} className="space-y-6">
        <div className="rounded-xl bg-surface border border-border p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">اطلاعات تماس</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">نام</label>
              <input
                name="name"
                placeholder="نام و نام خانوادگی"
                className="w-full rounded border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">شماره موبایل</label>
              <input
                name="phone"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full rounded border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">آدرس</label>
              <textarea
                name="address"
                rows={3}
                placeholder="آدرس تحویل کامل"
                className="w-full rounded border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
                required
              />
            </div>
          </div>
        </div>
        <button
          type="submit"
          className="w-full rounded-md bg-text-primary px-6 py-3 text-sm text-bg-secondary hover:bg-deep-rose-gold transition-colors"
        >
          ثبت سفارش (پرداخت نشده)
        </button>
      </form>
    </div>
  );
}