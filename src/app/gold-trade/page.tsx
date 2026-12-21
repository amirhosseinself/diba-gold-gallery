import type { Metadata } from "next";
import Image from "next/image";
import { getGoldMarketSnapshot, formatToman } from "@/lib/market-prices";
import { GoldTradeForm } from "./GoldTradeForm";
import { GoldTradePrices } from "./GoldTradePrices";
import { ArrowLeftIcon, PhoneIcon, ShieldCheckIcon, SparklesIcon, TruckIcon } from "@/components/ui/icons";
import { GOLD_TRADE_BULLION_ENABLED } from "@/lib/gold-trade";
import { getGoldTradeProductsWithStock } from "@/lib/gold-trade-inventory";

export const metadata: Metadata = {
  title: GOLD_TRADE_BULLION_ENABLED ? "خرید شمش و سکه طلا" : "خرید سکه طلا",
  description: GOLD_TRADE_BULLION_ENABLED
    ? "خرید شمش و سکه طلا با قیمت مبتنی بر وزن و نرخ لحظه‌ای طلا در گالری دیبا."
    : "خرید انواع سکه طلا با قیمت مبتنی بر وزن و نرخ لحظه‌ای طلا در گالری دیبا.",
};

export const instant = false;

export default async function GoldTradePage() {
  const market = await getGoldMarketSnapshot();
  const live18k = market.gold18k?.price;
  const updatedAt = market.updatedAt
    ? market.updatedAt
    : undefined;

  const products = await getGoldTradeProductsWithStock(market);
  const coins = products.filter((p) => p.kind === "coin");
  const bars = products.filter((p) => p.kind === "bullion");

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 pb-14 pt-6 sm:px-6 sm:pt-8 lg:px-8">
      {/* Compact premium hero */}
      <section className="relative overflow-hidden rounded-3xl border border-deep-teal/20 bg-[#1f2f2f] text-white shadow-sm">
        <Image
          src="/images/editorial/gold-trade.jpg"
          alt={GOLD_TRADE_BULLION_ENABLED ? "شمش و سکه طلا" : "سکه طلا"}
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="object-cover object-[center_38%] opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[#1a2626]/45 via-[#1a2626]/72 to-[#1a2626]/92" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a2626]/75 via-transparent to-[#1a2626]/15" />

        <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)] lg:items-end lg:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              DIBA GOLD TRADE
            </div>
            <h1 className="mt-5 max-w-xl text-3xl font-semibold leading-[1.25] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {GOLD_TRADE_BULLION_ENABLED ? "خرید امن شمش و سکه طلا" : "خرید امن سکه طلا"}
              <span className="mt-2 block text-accent">با قیمت‌گذاری شفاف</span>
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
                پرداخت آنلاین فعلاً در محیط امن تست انجام می‌شود.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-2xl border border-white/15 bg-black/35 px-4 py-4 shadow-sm backdrop-blur-sm">
              <p className="text-[11px] font-medium text-white/80">نرخ مرجع طلای ۱۸ عیار</p>
              <div className="mt-2 flex items-end justify-between gap-2">
                <p className="text-lg font-semibold tabular-nums text-white">
                  {live18k ? `${formatToman(live18k)}` : "—"}
                  <span className="mr-1 text-xs font-normal text-white/75">تومان</span>
                </p>
                <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] text-emerald-100 ring-1 ring-emerald-300/25">لحظه‌ای</span>
              </div>
              <p className="mt-2 text-[10px] leading-5 text-white/65">{updatedAt ? `بروزرسانی: ${updatedAt}` : "بروزرسانی نامشخص"}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-2">
              {[
                { icon: ShieldCheckIcon, label: "شفاف", text: "محاسبه بر اساس وزن و نرخ روز" },
                { icon: SparklesIcon, label: "اصالت", text: "انتخاب کالا با مشخصات واضح" },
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
        </div>
      </section>

      {/* Live price board */}
      <GoldTradePrices coins={coins} bars={bars} updatedAt={updatedAt} />

      {/* How it works */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { n: "۱", icon: SparklesIcon, title: "انتخاب محصول", text: GOLD_TRADE_BULLION_ENABLED ? "سکه یا شمش موردنظر را با وزن مشخص انتخاب کنید." : "سکه موردنظر را با وزن مشخص انتخاب کنید." },
          { n: "۲", icon: ShieldCheckIcon, title: "ثبت مشخصات", text: "اطلاعات تماس و آدرس را برای هماهنگی ارسال وارد کنید." },
          { n: "۳", icon: TruckIcon, title: "پرداخت و پیگیری", text: "پرداخت تست انجام می‌شود و سفارش برای پیگیری ثبت می‌گردد." },
        ].map((s) => (
          <div key={s.n} className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-sm font-semibold text-deep-rose-gold">{s.n}</span>
              <s.icon className="h-5 w-5 text-deep-teal" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-text-primary">{s.title}</h3>
            <p className="mt-2 text-xs leading-6 text-text-secondary">{s.text}</p>
          </div>
        ))}
      </section>

      <GoldTradeForm products={[...coins, ...bars]} />

      <p className="text-center text-[11px] leading-6 text-text-secondary">
        گالری دیبا — سمنان، میدان معلم، ابتدای خیابان فردوسی
        <span className="mx-2 text-border">|</span>
        <a href="tel:+982833352901" className="text-deep-rose-gold hover:underline">۰۲۳-۳۳۳۵۲۹۰۱</a>
      </p>
    </main>
  );
}
