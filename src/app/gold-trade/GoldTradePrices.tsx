"use client";

import { useState } from "react";
import { formatToman } from "@/lib/market-prices";
import type { GoldTradeProductWithStock } from "@/lib/gold-trade-inventory";

type Props = {
  coins: GoldTradeProductWithStock[];
  bars: GoldTradeProductWithStock[];
  updatedAt?: string;
};

function PriceRow({ item }: { item: GoldTradeProductWithStock }) {
  const available = item.stock > 0 && item.isActive;
  const stockLabel = !item.isActive || item.stock <= 0 ? "ناموجود" : `موجودی ${new Intl.NumberFormat("fa-IR").format(item.stock)} عدد`;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 rounded-xl px-3 py-3 transition-colors hover:bg-bg-primary/70 sm:px-4">
      <div className="min-w-0">
        <p className="text-sm font-medium leading-6 text-text-primary">{item.label}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[11px] text-text-secondary">وزن {item.weightGram.toLocaleString("fa-IR")} گرم</span>
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${available ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/10" : "bg-red-50 text-red-600 ring-1 ring-red-600/10"}`}>
            {stockLabel}
          </span>
        </div>
      </div>

      <div className="shrink-0 pt-0.5 text-left">
        <p className={`whitespace-nowrap text-sm font-semibold tabular-nums sm:text-[15px] ${item.unitPrice ? "text-price" : "text-text-secondary"}`}>
          {item.unitPrice ? formatToman(item.unitPrice) : "ناموجود"}
        </p>
        <p className="mt-1 text-[10px] text-text-secondary">تومان</p>
      </div>
    </div>
  );
}

export function GoldTradePrices({ coins, bars, updatedAt }: Props) {
  const [tab, setTab] = useState<"coin" | "bullion">("coin");
  const items = tab === "coin" ? coins : bars;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="border-b border-border bg-gradient-to-l from-accent/10 via-transparent to-transparent px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">LIVE PRICES</p>
            </div>
            <h2 className="mt-2 text-xl font-semibold text-text-primary">قیمت لحظه‌ای شمش و سکه</h2>
            <p className="mt-1 text-xs leading-6 text-text-secondary">قیمت نهایی در زمان ثبت خرید بر اساس نرخ لحظه‌ای محاسبه می‌شود.</p>
          </div>
          <p className="rounded-full border border-border bg-bg-primary px-3 py-1.5 text-[11px] text-text-secondary tabular-nums">
            {updatedAt ? `بروزرسانی: ${updatedAt}` : "بروزرسانی: نامشخص"}
          </p>
        </div>

        <div className="mt-4 inline-flex rounded-xl border border-border bg-bg-primary/70 p-1" role="tablist" aria-label="نوع کالا">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "coin"}
            onClick={() => setTab("coin")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${tab === "coin" ? "bg-white text-deep-teal shadow-sm" : "text-text-secondary hover:bg-white/60 hover:text-text-primary"}`}
          >
            سکه طلا
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "bullion"}
            onClick={() => setTab("bullion")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${tab === "bullion" ? "bg-white text-deep-teal shadow-sm" : "text-text-secondary hover:bg-white/60 hover:text-text-primary"}`}
          >
            شمش طلا
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between px-3 sm:px-4">
          <p className="text-xs font-medium text-text-secondary">{tab === "coin" ? "انواع سکه (وزن مشخص)" : "انواع شمش (وزن مشخص)"}</p>
          <p className="text-[11px] text-text-secondary">{new Intl.NumberFormat("fa-IR").format(items.length)} کالا</p>
        </div>
        <div className="divide-y divide-border/70 rounded-xl border border-border/60 bg-bg-primary/30">
          {items.length === 0 ? (
            <p className="px-4 py-6 text-sm text-text-secondary">کالایی برای نمایش وجود ندارد.</p>
          ) : (
            items.map((item) => <PriceRow key={item.id} item={item} />)
          )}
        </div>
      </div>

      <div className="border-t border-border bg-amber-50/60 px-5 py-4 sm:px-6">
        <p className="text-[11px] leading-6 text-amber-900/85">
          قیمت شمش بر اساس وزن × نرخ لحظه‌ای هر گرم طلای ۱۸ عیار محاسبه می‌شود. قیمت سکه‌ها بر اساس نرخ لحظه‌ای بازار است و مبلغ نهایی در زمان پرداخت قطعی می‌شود.
        </p>
      </div>
    </div>
  );
}
