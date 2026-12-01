import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-16 text-center sm:py-24">
      <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">صفحه پیدا نشد</h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-text-secondary">
        صفحه‌ای که به دنبال آن بودید وجود ندارد یا جابه‌جا شده است.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex h-11 items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold">
          صفحه اصلی
        </Link>
        <Link href="/products" className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
          مشاهده محصولات
        </Link>
      </div>
    </div>
  );
}