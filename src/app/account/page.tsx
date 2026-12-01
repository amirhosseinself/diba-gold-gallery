import Link from "next/link";

export const metadata = { title: "حساب کاربری" };

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-text-primary sm:text-3xl">حساب کاربری</h1>
      <p className="mt-3 text-sm leading-7 text-text-secondary">
        ورود کامل مشتریان هنوز فعال نشده است. پس از فعال‌سازی، می‌توانید پروفایل، آدرس‌ها و سفارش‌های خود را مدیریت کنید.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link href="/account/orders" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">سفارش‌ها</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">مشاهده وضعیت سفارش‌های ثبت‌شده.</p>
        </Link>
        <Link href="/account/addresses" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">آدرس‌ها</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">مدیریت آدرس‌ها (به‌زودی).</p>
        </Link>
        <Link href="/account/profile" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">پروفایل</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">ویرایش اطلاعات (به‌زودی).</p>
        </Link>
        <Link href="/contact" className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
          <h2 className="text-sm font-semibold text-text-primary">پشتیبانی</h2>
          <p className="mt-2 text-xs leading-6 text-text-secondary">تماس با دیبا گالری برای پیگیری.</p>
        </Link>
      </div>
    </div>
  );
}