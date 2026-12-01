import Link from "next/link";

export const metadata = {
  title: "راهنمای سایز",
  description: "راهنمای انتخاب سایز انگشتر و دستبند برای خرید از دیبا گالری.",
};

export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">راهنمای سایز</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">راهنمای سایز</h1>
      <div className="mt-6 space-y-6 text-sm leading-8 text-text-secondary">
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">سایز انگشتر</h2>
          <p className="mt-2">
            اگر سایز دقیق خود را نمی‌دانید، بهترین روش اندازه‌گیری توسط فروشگاه طلا با ابزار مخصوص است. پیش از ثبت سفارش می‌توانید با ما تماس بگیرید
            تا راهنمایی لازم ارائه شود.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">سایز دستبند</h2>
          <p className="mt-2">
            برای دستبند، دور مچ را با متر پارچه‌ای اندازه بگیرید و حدود ۰.۵ تا ۱ سانتی‌متر برای راحتی اضافه کنید. در صورت نیاز به سایز خاص،
            هنگام هماهنگی سفارش اعلام کنید.
          </p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">نیاز به کمک؟</h2>
          <p className="mt-2">
            تیم دیبا گالری می‌تواند قبل از ثبت سفارش، شما را در انتخاب سایز مناسب راهنمایی کند.{' '}
            <Link href="/contact" className="font-medium text-deep-rose-gold hover:text-text-primary">تماس با ما</Link>
          </p>
        </section>
      </div>
    </div>
  );
}