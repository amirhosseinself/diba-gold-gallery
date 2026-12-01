import Link from "next/link";

export const metadata = {
  title: "ارسال و تحویل",
  description: "اطلاعات ارسال، زمان تحویل و هماهنگی سفارش‌های دیبا گالری.",
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">ارسال و تحویل</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">ارسال و تحویل</h1>
      <div className="mt-6 space-y-6 text-sm leading-8 text-text-secondary">
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">هماهنگی ارسال</h2>
          <p className="mt-2">
            پس از ثبت سفارش، همکاران دیبا گالری برای تأیید نهایی، هماهنگی زمان ارسال و جزئیات تحویل با شما تماس می‌گیرند.
            روش ارسال بسته به شهر مقصد، ارزش سفارش و شرایط امنیتی کالا تعیین می‌شود.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">زمان آماده‌سازی</h2>
          <p className="mt-2">
            محصولات موجود معمولاً پس از تأیید نهایی در کوتاه‌ترین زمان ممکن آماده ارسال می‌شوند. برای اقلام سفارشی یا نیازمند تنظیم اندازه،
            زمان آماده‌سازی هنگام هماهنگی اعلام خواهد شد.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">هزینه ارسال</h2>
          <p className="mt-2">
            هزینه ارسال بر اساس مقصد و روش انتخابی محاسبه می‌شود و پیش از نهایی‌سازی سفارش به شما اطلاع داده خواهد شد.
          </p>
        </section>
      </div>
    </div>
  );
}