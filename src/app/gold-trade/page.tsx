import type { Metadata } from "next";
import Image from "next/image";
import { getGoldMarketSnapshot, formatToman } from "@/lib/market-prices";
import { GoldTradeForm } from "./GoldTradeForm";
import { ArrowLeftIcon, PhoneIcon, ShieldCheckIcon, SparklesIcon, TruckIcon } from "@/components/ui/icons";
import { getGoldTradeProductsWithStock } from "@/lib/gold-trade-inventory";

export const metadata: Metadata = {
  title: "خرید شمش و سکه طلا",
  description: "خرید شمش و سکه طلا با قیمت مبتنی بر وزن و نرخ لحظه‌ای طلا در گالری دیبا.",
};

export const instant = false;

function PriceRow({ label, price, hint, stock }: { label: string; price?: number; hint?: string; stock?: number }) {
  const available = typeof stock === "number" ? stock > 0 : true;
  return (
    <div className="group flex items-center justify-between gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/70">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-primary">{label}</span>
          {typeof stock === "number" ? (
            <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${available ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
              {available ? `موجود ${new Intl.NumberFormat("fa-IR").format(stock)}` : "ناموجود"}
            </span>
          ) : null}
        </div>
        {hint ? <p className="mt-1 text-[11px] text-text-secondary">{hint}</p> : null}
      </div>
      <div className="shrink-0 text-end">
        <div className={`text-sm font-semibold tabular-nums ${price ? "text-price" : "text-text-secondary"}`}>
          {price ? `${formatToman(price)} تومان` : "ناموجود"}
        </div>
      </div>
    </div>
  );
}

export default async function GoldTradePage() {
  const market = await getGoldMarketSnapshot();
  const products = await getGoldTradeProductsWithStock(market);

  const coins = products.filter((p) => p.kind === "coin");
  const bars = products.filter((p) => p.kind === "bullion");
  const live18k = market.gold18k?.price;
  const live18kChange = market.gold18k?.change;

  return (
    <div className="bg-bg-primary">
      <section className="relative overflow-hidden border-b border-border bg-[#1a2626]">
        <div className="absolute inset-0">
          <Image
            src="/images/editorial/gold-trade.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#1a2626]/45 via-[#1a2626]/82 to-[#1a2626]/96" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2626]/90 via-[#1a2626]/20 to-[#1a2626]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-white backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              خرید شمش و سکه
            </div>

            <h1 className="mt-4 text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-4xl">
              خرید مطمئن شمش و سکه طلا
              <span className="mt-1.5 block text-[#f1dcc8]">با قیمت شفاف و لحظه‌ای</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/90 sm:text-[15px]">
              قیمت بر اساس وزن و نرخ لحظه‌ای بازار محاسبه می‌شود و موجودی قبل از پرداخت بررسی می‌گردد.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#trade-form" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-[#1a2626] shadow-sm transition-all duration-200 hover:bg-[#d8b089] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a2626]">
                ثبت خرید آنلاین
                <ArrowLeftIcon className="h-4 w-4" />
              </a>
              <a href="tel:+982833352901" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/30 bg-[#1a2626]/35 px-5 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-white/50 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a2626]">
                <PhoneIcon className="h-4 w-4" />
                مشاوره تلفنی
              </a>
              <p className="w-full text-[11px] text-white/80 sm:w-auto sm:mr-2">
                {market.updatedAt ? `آخرین بروزرسانی نرخ: ${market.updatedAt}` : "بروزرسانی نرخ: نامشخص"}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/15 bg-black/35 px-4 py-4 shadow-sm backdrop-blur-sm">
              <p className="text-[11px] font-medium text-white/80">نرخ مرجع طلای ۱۸ عیار</p>
              <div className="mt-2 flex items-end justify-between gap-2">
                <p className="text-lg font-semibold tabular-nums text-white">
                  {live18k ? `${formatToman(live18k)}` : "—"}
                  <span className="mr-1 text-xs font-normal text-white/75">تومان</span>
                </p>
                {typeof live18kChange === "number" ? (
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${live18kChange >= 0 ? "bg-emerald-500/20 text-emerald-200" : "bg-red-500/20 text-red-200"}`}>
                    {live18kChange >= 0 ? "▲" : "▼"} {formatToman(Math.abs(live18kChange))}
                  </span>
                ) : null}
              </div>
            </div>
            {[
              { icon: ShieldCheckIcon, label: "اصالت و شفافیت", text: "قیمت‌گذاری بر اساس وزن و نرخ روز" },
              { icon: SparklesIcon, label: "محاسبه لحظه‌ای", text: "بررسی قیمت قبل از انتقال به پرداخت" },
              { icon: TruckIcon, label: "هماهنگی سریع", text: "پشتیبانی و پیگیری بعد از ثبت سفارش" },
            ].map((i) => (
              <div key={i.label} className="rounded-2xl border border-white/15 bg-black/30 px-4 py-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-[#f1dcc8]">
                  <i.icon className="h-[18px] w-[18px]" />
                  <p className="text-sm font-medium text-white">{i.label}</p>
                </div>
                <p className="mt-2 text-[11px] leading-6 text-white/82">{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-10">
        <section className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border bg-gradient-to-l from-accent/10 via-transparent to-transparent px-5 py-5 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">LIVE PRICES</p>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-text-primary">قیمت لحظه‌ای شمش و سکه</h2>
                <p className="mt-1 text-xs text-text-secondary">مبنای محاسبه سفارش، نرخ لحظه‌ای زمان ثبت خرید است.</p>
              </div>
              <p className="rounded-full border border-border bg-bg-primary px-3 py-1.5 text-[11px] text-text-secondary tabular-nums">
                {market.updatedAt ? `بروزرسانی: ${market.updatedAt}` : "بروزرسانی: نامشخص"}
              </p>
            </div>

            <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-2">
              <div className="rounded-2xl border border-border/70 bg-bg-primary/35 p-3">
                <div className="mb-2 flex items-center justify-between px-2">
                  <h3 className="text-sm font-semibold text-text-primary">سکه طلا</h3>
                  <span className="text-[11px] text-text-secondary">وزن مشخص</span>
                </div>
                <div className="space-y-1">
                  {coins.map((c) => (
                    <PriceRow key={c.id} label={c.label} hint={`وزن ${formatToman(c.weightGram)} گرم`} price={c.unitPrice} stock={c.stock} />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-border/70 bg-bg-primary/35 p-3">
                <div className="mb-2 flex items-center justify-between px-2">
                  <h3 className="text-sm font-semibold text-text-primary">شمش طلا</h3>
                  <span className="text-[11px] text-text-secondary">وزن مشخص</span>
                </div>
                <div className="space-y-1">
                  {bars.map((b) => (
                    <PriceRow key={b.id} label={b.label} hint={`وزن ${formatToman(b.weightGram)} گرم`} price={b.unitPrice} stock={b.stock} />
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border bg-amber-50/60 px-5 py-4 sm:px-6">
              <p className="text-[11px] leading-6 text-amber-900/80">
                قیمت شمش بر اساس وزن × نرخ لحظه‌ای هر گرم طلای ۱۸ عیار محاسبه می‌شود. قیمت سکه‌ها بر اساس نرخ لحظه‌ای بازار است و مبلغ نهایی در زمان پرداخت قطعی می‌شود.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl" aria-hidden="true" />
            <div className="relative">
              <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">HOW IT WORKS</p>
              <h2 className="mt-2 text-base font-semibold text-text-primary">روند خرید ساده و شفاف</h2>
              <ol className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  ["۱", "انتخاب کالا", "شمش یا سکه موردنظر را با وزن مشخص انتخاب کنید."],
                  ["۲", "بررسی لحظه‌ای", "موجودی و قیمت نهایی در لحظه ثبت بررسی می‌شود."],
                  ["۳", "پرداخت امن", "پس از تایید، به مرحله پرداخت منتقل می‌شوید."],
                ].map(([n, t, d]) => (
                  <li key={n} className="rounded-xl border border-border bg-bg-primary/50 p-4">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-deep-teal text-xs font-semibold text-white shadow-sm">{n}</span>
                    <p className="mt-3 text-sm font-medium text-text-primary">{t}</p>
                    <p className="mt-1.5 text-xs leading-6 text-text-secondary">{d}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="trade-form" className="scroll-mt-24">
          <div className="mb-4">
            <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">CHECKOUT</p>
            <h2 className="mt-2 text-xl font-semibold text-text-primary">ثبت خرید شمش / سکه</h2>
            <p className="mt-2 text-sm leading-7 text-text-secondary">فرم را تکمیل کنید؛ قبل از انتقال به پرداخت، موجودی و قیمت لحظه‌ای دوباره بررسی می‌شود.</p>
          </div>
          <GoldTradeForm products={products} />
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-border bg-surface/70 px-4 py-4 text-xs leading-6 text-text-secondary">
            <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-deep-rose-gold" />
            <p>برای خرید تلفنی یا سوال درباره موجودی، با <a href="tel:+982833352901" className="font-medium text-text-primary hover:text-deep-rose-gold">۰۲۸-۳۳۳۵۲۹۰۱</a> تماس بگیرید.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
