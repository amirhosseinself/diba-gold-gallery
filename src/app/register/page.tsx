import Link from "next/link";

export const metadata = { title: "ثبت‌نام" };

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">ACCOUNT</p>
        <h1 className="mt-4 text-2xl font-semibold text-text-primary">ایجاد حساب کاربری</h1>
        <p className="mt-3 text-sm leading-7 text-text-secondary">
          امکان ثبت‌نام مشتریان به‌زودی فعال می‌شود. فعلاً می‌توانید سفارش خود را بدون حساب کاربری ثبت کنید یا برای مشاوره با ما تماس بگیرید.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/products" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold">
            شروع خرید
          </Link>
          <Link href="/login" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
            بازگشت به ورود
          </Link>
        </div>
      </div>
    </div>
  );
}