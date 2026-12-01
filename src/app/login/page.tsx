import Link from "next/link";

export const metadata = { title: "ورود" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-[2rem] border border-border bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">ACCOUNT</p>
        <h1 className="mt-4 text-2xl font-semibold text-text-primary">ورود به حساب کاربری</h1>
        <p className="mt-3 text-sm leading-7 text-text-secondary">
          ورود و ثبت‌نام مشتریان در حال آماده‌سازی است. در حال حاضر برای ثبت سفارش یا پیگیری، می‌توانید از طریق صفحه تماس با ما در ارتباط باشید.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/contact" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold">
            تماس با دیبا گالری
          </Link>
          <Link href="/products" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
            مشاهده محصولات
          </Link>
        </div>
        <p className="mt-6 text-xs text-text-secondary">
          حساب کاربری ندارید؟{" "}
          <Link href="/register" className="font-medium text-deep-rose-gold hover:text-text-primary">ثبت‌نام</Link>
        </p>
      </div>
    </div>
  );
}