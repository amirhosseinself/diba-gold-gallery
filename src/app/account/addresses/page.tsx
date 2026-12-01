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
      <h1 className="text-2xl font-semibold text-text-primary">آدرس‌ها</h1>
      <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
        <p className="text-sm text-text-secondary">مدیریت آدرس‌ها پس از فعال‌سازی حساب کاربری در دسترس خواهد بود.</p>
        <Link href="/contact" className="mt-4 inline-flex text-sm font-medium text-deep-rose-gold hover:text-text-primary">تماس با پشتیبانی</Link>
      </div>
    </div>
  );
}