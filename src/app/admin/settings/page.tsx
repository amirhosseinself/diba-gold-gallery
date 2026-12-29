import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getGoldMarketSnapshot } from "@/lib/market-prices";
import { DEFAULT_PROFIT_PERCENT, DEFAULT_TAX_PERCENT } from "@/lib/pricing";

export const instant = false;

const fa = new Intl.NumberFormat("fa-IR");

function Row({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border py-2.5 last:border-0">
      <div>
        <dt className="text-sm text-text-secondary">{label}</dt>
        {hint ? <p className="mt-0.5 text-[11px] leading-5 text-text-secondary">{hint}</p> : null}
      </div>
      <dd className="text-sm font-medium text-text-primary">{value}</dd>
    </div>
  );
}

export default async function AdminSettingsPage() {
  await requireAdmin();
  const [market, productCount, orderCount, contentCount] = await Promise.all([
    getGoldMarketSnapshot(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.contentPage.count(),
  ]);

  const gold18k = market.gold18k?.price;
  const dateFmt = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-sans text-3xl text-text-primary">تنظیمات</h1>
        <p className="mt-2 text-sm leading-7 text-text-secondary">
          نمای کلی پیکربندی فروشگاه. مقادیری که از فایل محیطی خوانده می‌شوند فعلاً نمایشی هستند و از این صفحه قابل تغییر نیستند.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border border-border bg-surface p-4">
          <h2 className="text-sm font-semibold text-text-primary">قیمت‌گذاری طلا</h2>
          <dl className="mt-2">
            <Row
              label="قیمت لحظه‌ای طلای ۱۸ عیار"
              value={gold18k ? `${fa.format(gold18k)} تومان / گرم` : "در دسترس نیست"}
              hint={market.updatedAt ? `آخرین به‌روزرسانی منبع: ${market.updatedAt}` : undefined}
            />
            <Row label="سود فروشگاه (پیش‌فرض)" value={`${fa.format(DEFAULT_PROFIT_PERCENT)}٪`} hint="روی ارزش طلای خام محاسبه می‌شود (قابل تغییر برای هر محصول)." />
            <Row
              label="مالیات (پیش‌فرض)"
              value={`${fa.format(DEFAULT_TAX_PERCENT)}٪`}
              hint="روی مجموع اجرت ساخت و سود محاسبه می‌شود (قابل تغییر برای هر محصول)."
            />
            <Row label="منبع قیمت" value={<span dir="ltr" className="text-xs">{market.source}</span>} />
          </dl>
        </section>

        <section className="rounded-xl border border-border bg-surface p-4">
          <h2 className="text-sm font-semibold text-text-primary">فروشگاه</h2>
          <dl className="mt-2">
            <Row label="نام فروشگاه" value="دیبا گالری" />
            <Row label="تلفن فروشگاه" value={<a href="tel:+982833352901" className="hover:text-deep-rose-gold">۰۲۸۳۳۳۵۲۹۰۱</a>} />
            <Row label="پشتیبانی" value={<a href="tel:+989357511735" dir="ltr" className="hover:text-deep-rose-gold">09357511735</a>} />
            <Row label="اینستاگرام" value={<span dir="ltr">@diba_gold_gallery</span>} />
          </dl>
        </section>

        <section className="rounded-xl border border-border bg-surface p-4">
          <h2 className="text-sm font-semibold text-text-primary">درگاه پرداخت</h2>
          <dl className="mt-2">
            <Row label="درگاه فعلی" value="آزمایشی (mock)" hint="پرداخت‌ها واقعی نیستند و فعلاً برای تست مسیر سفارش استفاده می‌شوند." />
            <Row label="مسیر بازگشت" value={<span dir="ltr" className="text-xs">/payment/mock/[paymentId]</span>} />
          </dl>
        </section>

        <section className="rounded-xl border border-border bg-surface p-4">
          <h2 className="text-sm font-semibold text-text-primary">آمار محتوا</h2>
          <dl className="mt-2">
            <Row label="محصولات" value={`${fa.format(productCount)} مورد`} />
            <Row label="سفارش‌ها" value={`${fa.format(orderCount)} مورد`} />
            <Row label="صفحات محتوا" value={`${fa.format(contentCount)} صفحه`} />
            <Row label="تاریخ بررسی" value={dateFmt.format(new Date())} />
          </dl>
        </section>
      </div>

      <section className="rounded-xl border border-border bg-surface p-4">
        <h2 className="text-sm font-semibold text-text-primary">دسترسی سریع</h2>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/admin/products" className="rounded-lg border border-border px-3 py-2 text-center text-xs text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">محصولات</Link>
          <Link href="/admin/categories" className="rounded-lg border border-border px-3 py-2 text-center text-xs text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">دسته‌بندی‌ها</Link>
          <Link href="/admin/content" className="rounded-lg border border-border px-3 py-2 text-center text-xs text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">محتوا</Link>
          <Link href="/admin/gold-trade" className="rounded-lg border border-border px-3 py-2 text-center text-xs text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">موجودی سکه</Link>
        </div>
      </section>
    </div>
  );
}
