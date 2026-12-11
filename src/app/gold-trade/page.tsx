import type { Metadata } from "next";
import Link from "next/link";
import { getGoldMarketSnapshot, formatToman } from "@/lib/market-prices";
import { GoldTradeForm } from "./GoldTradeForm";
import { ArrowLeftIcon, PhoneIcon, ShieldCheckIcon, SparklesIcon } from "@/components/ui/icons";
import { getGoldTradeProducts, type GoldTradeProduct } from "@/lib/gold-trade";

export const metadata: Metadata = {
  title: "خرید شمش و سکه طلا",
  description: "خرید شمش و سکه طلا با قیمت مبتنی بر وزن و نرخ لحظه‌ای طلا در گالری دیبا.",
};

function PriceRow({ label, price, hint }: { label: string; price?: number; hint?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border/70 py-3 last:border-0">
      <div>
        <span className="text-sm text-text-primary">{label}</span>
        {hint ? <p className="mt-0.5 text-[11px] text-text-secondary">{hint}</p> : null}
      </div>
      <div className="text-end">
        <div className="text-sm font-semibold tabular-nums text-price">
          {price ? `${formatToman(price)} تومان` : "ناموجود"}
        </div>
      </div>
    </div>
  );
}

export default async function GoldTradePage() {
  const market = await getGoldMarketSnapshot();
  const products = getGoldTradeProducts(market);

  const coins = products.filter((p) => p.kind === "coin");
  const bars = products.filter((p) => p.kind === "bullion");

  return (
    <div className="bg-bg-primary">
      <section className="border-b border-border bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-[11px] font-medium tracking-[0.28em] text-deep-rose-gold">DIBA GOLD TRADE</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <h1 className="max-w-2xl text-3xl font-semibold leading-tight text-text-primary sm:text-4xl">
                خرید شمش و سکه طلا از دیبا
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-8 text-text-secondary sm:text-base">
                قیمت هر کالا بر اساس وزن مشخص و نرخ لحظه‌ای طلا محاسبه می‌شود. محصول را انتخاب کنید، تعداد را مشخص کنید و درخواست خرید ثبت کنید.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#trade-form" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold">
                  ثبت درخواست خرید
                  <ArrowLeftIcon className="h-4 w-4" />
                </a>
                <a href="tel:+982833352901" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:bg-bg-primary">
                  <PhoneIcon className="h-4 w-4" />
                  تماس مستقیم
                </a>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { icon: ShieldCheckIcon, label: "اصالت کالا" },
                { icon: SparklesIcon, label: "قیمت وزنی شفاف" },
                { icon: PhoneIcon, label: "هماهنگی سریع" },
              ].map((i) => (
                <div key={i.label} className="rounded-2xl border border-border bg-surface px-3 py-4">
                  <i.icon className="mx-auto h-5 w-5 text-deep-rose-gold" />
                  <p className="mt-2 text-[11px] font-medium text-text-primary sm:text-xs">{i.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <section className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">LIVE PRICES</p>
                <h2 className="mt-2 text-xl font-semibold text-text-primary">قیمت لحظه‌ای (مبنای محاسبه)</h2>
              </div>
              <p className="text-[11px] text-text-secondary tabular-nums">
                {market.updatedAt ? `بروزرسانی: ${market.updatedAt}` : "بروزرسانی: نامشخص"}
              </p>
            </div>

            <div className="mt-4 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-2 text-sm font-semibold text-text-primary">سکه (وزن مشخص)</h3>
                <div className="rounded-xl bg-bg-primary/60 px-4">
                  {coins.map((c) => (
                    <PriceRow key={c.id} label={c.label} hint={`وزن ${formatToman(c.weightGram)} گرم`} price={c.unitPrice} />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold text-text-primary">شمش طلا (وزن مشخص)</h3>
                <div className="rounded-xl bg-bg-primary/60 px-4">
                  {bars.map((b) => (
                    <PriceRow key={b.id} label={b.label} hint={`وزن ${formatToman(b.weightGram)} گرم`} price={b.unitPrice} />
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-4 text-[11px] leading-6 text-text-secondary">
              قیمت شمش بر اساس وزن × نرخ لحظه‌ای هر گرم طلای ۱۸ عیار محاسبه می‌شود. قیمت سکه‌ها بر اساس نرخ لحظه‌ای بازار است. مبلغ نهایی در زمان تسویه قطعی می‌شود.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="text-base font-semibold text-text-primary">روند خرید</h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ["۱", "انتخاب کالا", "شمش یا سکه با وزن مشخص را انتخاب کنید."],
                ["۲", "ثبت درخواست", "تعداد و اطلاعات تماس را وارد کنید."],
                ["۳", "هماهنگی و تسویه", "کارشناس دیبا برای تأیید نهایی و تحویل با شما تماس می‌گیرد."],
              ].map(([n, t, d]) => (
                <li key={n} className="rounded-xl border border-border bg-bg-primary/50 p-4">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-deep-teal text-xs font-semibold text-white">{n}</span>
                  <p className="mt-3 text-sm font-medium text-text-primary">{t}</p>
                  <p className="mt-1 text-xs leading-6 text-text-secondary">{d}</p>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <Link href="/products?category=%D8%B3%DA%A9%D9%87" className="text-deep-rose-gold hover:underline underline-offset-4">مشاهده محصولات سکه</Link>
              <span className="text-border">|</span>
              <Link href="/terms" className="text-text-secondary hover:text-deep-rose-gold">قوانین و مقررات</Link>
            </div>
          </div>
        </section>

        <section id="trade-form" className="scroll-mt-24">
          <div className="mb-4">
            <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">REQUEST</p>
            <h2 className="mt-2 text-xl font-semibold text-text-primary">ثبت درخواست خرید</h2>
            <p className="mt-2 text-sm leading-7 text-text-secondary">این صفحه فقط برای ثبت درخواست خرید از دیبا است. قیمت بر اساس وزن و نرخ لحظه‌ای محاسبه می‌شود.</p>
          </div>
          <GoldTradeForm products={products} />
        </section>
      </div>
    </div>
  );
}
