import Link from "next/link";

export const metadata = { title: "آدرس‌ها" };

export default function AddressesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav aria-label="مسیر صفحه" className="mb-6 text-xs text-text-secondary">
        <Link href="/account" className="hover:text-deep-rose-gold">حساب کاربری</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">آدرس‌ها</span>
      </nav>
      <h1 className="font-sans text-3xl text-text-primary">آدرس‌ها</h1>
      <div className="mt-6 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <p className="text-sm leading-7 text-text-secondary">
          ذخیره و مدیریت چند آدرس در این بخش به‌زودی فعال می‌شود. فعلاً هنگام ثبت سفارش، آدرس و شهر را در مرحله تسویه‌حساب وارد کنید.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/checkout" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-5 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">
            رفتن به تسویه‌حساب
          </Link>
          <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:bg-bg-primary">
            تماس با پشتیبانی
          </Link>
        </div>
      </div>
    </div>
  );
}
