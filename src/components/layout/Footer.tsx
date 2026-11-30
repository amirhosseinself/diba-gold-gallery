import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-lg font-semibold tracking-wide text-text-primary">
              DIBA
            </div>
            <p className="text-sm text-text-secondary max-w-xs">
              گالری طلای دیبا · ارائه‌دهنده انواع طلاهای خاص و مدرن ۱۸ عیار
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-sm text-text-secondary">
            <div className="space-y-3">
              <h4 className="text-text-primary font-semibold">درباره</h4>
              <p className="text-text-secondary">قزوین، مرکز خرید ایرانیان، طبقه سوم، پلاک ۷۹</p>
              <p className="text-text-secondary">تلفن: ۰۲۸۳۳۳۵۲۹۰۱ · موبایل: ۰۹۳۵۷۵۱۱۷۳۵</p>
            </div>
            <div className="space-y-3">
              <h4 className="text-text-primary font-semibold">لینک‌ها</h4>
              <Link href="/products" className="hover:text-accent">محصولات</Link>
              <Link href="/collections" className="hover:text-accent">کالکشن‌ها</Link>
              <Link href="/blog" className="hover:text-accent">بلاگ</Link>
              <Link href="/contact" className="hover:text-accent">تماس</Link>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border text-center text-xs text-text-secondary">
          © 2026 Diba Gold Gallery. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}