import Link from "next/link";

export const metadata = {
  title: "حریم خصوصی",
  description: "سیاست حفظ حریم خصوصی و اطلاعات کاربران دیبا گالری.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/" className="hover:text-deep-rose-gold">خانه</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">حریم خصوصی</span>
      </nav>
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">حریم خصوصی</h1>
      <div className="mt-6 space-y-6 text-sm leading-8 text-text-secondary">
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">اطلاعاتی که دریافت می‌کنیم</h2>
          <p className="mt-2">هنگام ثبت سفارش یا تماس با ما، اطلاعاتی مانند نام، شماره تماس و آدرس برای پیگیری سفارش دریافت می‌شود.</p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">نحوه استفاده</h2>
          <p className="mt-2">اطلاعات شما فقط برای پردازش سفارش، هماهنگی ارسال، پشتیبانی و بهبود تجربه کاربری استفاده می‌شود.</p>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="text-base font-semibold text-text-primary">حفاظت از اطلاعات</h2>
          <p className="mt-2">ما متعهد به حفاظت از اطلاعات شما هستیم و اطلاعات شخصی را بدون الزام قانونی یا رضایت شما در اختیار اشخاص ثالث قرار نمی‌دهیم.</p>
        </section>
      </div>
    </div>
  );
}