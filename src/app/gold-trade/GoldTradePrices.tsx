"use client";

import { useId, useMemo, useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons";
import { formatToman } from "@/lib/market-prices";
import type { GoldTradeProductWithStock } from "@/lib/gold-trade-inventory";

type Props = {
  coins: GoldTradeProductWithStock[];
  bars: GoldTradeProductWithStock[];
  updatedAt?: string;
};

type GroupKey = "market" | "parsian" | "bullion";

type PriceGroup = {
  key: GroupKey;
  label: string;
  items: GoldTradeProductWithStock[];
};

const fa = new Intl.NumberFormat("fa-IR");

function isAvailable(item: GoldTradeProductWithStock) {
  return item.isActive && item.stock > 0;
}

function StockBadge({ item }: { item: GoldTradeProductWithStock }) {
  const available = isAvailable(item);
  const label = available ? `موجودی ${fa.format(item.stock)} عدد` : "ناموجود";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ring-1 ${
        available
          ? "bg-emerald-50 text-emerald-700 ring-emerald-600/10"
          : "bg-bg-primary text-text-secondary ring-border/70"
      }`}
    >
      {label}
    </span>
  );
}

function PriceText({ item }: { item: GoldTradeProductWithStock }) {
  const available = isAvailable(item);

  return (
    <span
      className={`whitespace-nowrap tabular-nums ${
        available
          ? item.unitPrice
            ? "text-sm font-semibold text-price"
            : "text-sm text-text-secondary"
          : "text-sm font-medium text-text-secondary"
      }`}
    >
      {item.unitPrice ? formatToman(item.unitPrice) : "ناموجود"}
    </span>
  );
}

function MobilePriceRow({ item }: { item: GoldTradeProductWithStock }) {
  const available = isAvailable(item);

  return (
    <div
      className={`grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-1 px-3 py-2.5 transition-colors ${
        available ? "hover:bg-bg-primary/60" : "bg-bg-primary/35"
      }`}
    >
      <div className="min-w-0">
        <p className={`text-[13px] font-medium leading-6 ${available ? "text-text-primary" : "text-text-secondary"}`}>
          {item.label}
        </p>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[10px] text-text-secondary">وزن {fa.format(item.weightGram)} گرم</span>
          <StockBadge item={item} />
        </div>
      </div>
      <div className="shrink-0 pt-0.5 text-left">
        <PriceText item={item} />
        <span className="mt-0.5 block text-[10px] text-text-secondary">تومان</span>
      </div>
    </div>
  );
}

function DesktopPriceRow({ item }: { item: GoldTradeProductWithStock }) {
  const available = isAvailable(item);

  return (
    <tr className={available ? "transition-colors hover:bg-bg-primary/60" : "bg-bg-primary/35"}>
      <td className={`px-3 py-2.5 font-medium ${available ? "text-text-primary" : "text-text-secondary"}`}>
        {item.label}
      </td>
      <td className="px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-text-secondary tabular-nums">{fa.format(item.weightGram)} گرم</span>
          <StockBadge item={item} />
        </div>
      </td>
      <td className="px-3 py-2.5 text-left">
        <PriceText item={item} />
        <span className="mt-0.5 block text-[10px] text-text-secondary">تومان</span>
      </td>
    </tr>
  );
}

export function GoldTradePrices({ coins, bars, updatedAt }: Props) {
  const [tab, setTab] = useState<"coin" | "bullion">("coin");
  const [availableOnly, setAvailableOnly] = useState(true);
  const [openGroups, setOpenGroups] = useState<Record<GroupKey, boolean>>({
    market: true,
    parsian: false,
    bullion: true,
  });
  const baseId = useId();

  const showBullionTab = bars.length > 0;
  const tabItems = tab === "bullion" && showBullionTab ? bars : coins;
  const availableCount = tabItems.filter(isAvailable).length;
  const visibleItems = useMemo(
    () => (availableOnly ? tabItems.filter(isAvailable) : tabItems),
    [availableOnly, tabItems]
  );

  const groups = useMemo<PriceGroup[]>(() => {
    if (tab === "bullion" && showBullionTab) {
      return [{ key: "bullion", label: "شمش طلا", items: visibleItems }];
    }
    return [
      { key: "market", label: "سکه رایج", items: visibleItems.filter((item) => item.group !== "parsian") },
      { key: "parsian", label: "سکه پارسیان", items: visibleItems.filter((item) => item.group === "parsian") },
    ];
  }, [tab, showBullionTab, visibleItems]);

  const toggleGroup = (key: GroupKey) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="border-b border-border bg-gradient-to-l from-accent/10 via-transparent to-transparent px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <p className="text-[11px] font-medium tracking-[0.18em] text-deep-rose-gold">LIVE PRICES</p>
            </div>
            <h2 className="mt-2 text-xl font-semibold text-text-primary">
              {showBullionTab ? "قیمت لحظه‌ای شمش و سکه" : "قیمت لحظه‌ای سکه"}
            </h2>
            <p className="mt-1 text-xs leading-6 text-text-secondary">
              {showBullionTab
                ? "قیمت نهایی در زمان ثبت خرید بر اساس نرخ لحظه‌ای محاسبه می‌شود."
                : "قیمت سکه‌ها بر اساس نرخ لحظه‌ای بازار یا وزن طلای ۱۸ عیار محاسبه می‌شود."}
            </p>
          </div>
          <p className="rounded-full border border-border bg-bg-primary px-3 py-1.5 text-[11px] text-text-secondary tabular-nums">
            {updatedAt ? `بروزرسانی: ${updatedAt}` : "بروزرسانی: نامشخص"}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          {showBullionTab ? (
            <div className="inline-flex rounded-xl border border-border bg-bg-primary/70 p-1" role="tablist" aria-label="نوع کالا">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "coin"}
                onClick={() => setTab("coin")}
                className={`rounded-lg px-4 py-1.5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${tab === "coin" ? "bg-white text-deep-teal shadow-sm" : "text-text-secondary hover:bg-white/60 hover:text-text-primary"}`}
              >
                سکه طلا
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "bullion"}
                onClick={() => setTab("bullion")}
                className={`rounded-lg px-4 py-1.5 text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${tab === "bullion" ? "bg-white text-deep-teal shadow-sm" : "text-text-secondary hover:bg-white/60 hover:text-text-primary"}`}
              >
                شمش طلا
              </button>
            </div>
          ) : null}

          <div className="inline-flex rounded-xl border border-border bg-bg-primary/70 p-1" aria-label="نمایش کالاها">
            <button
              type="button"
              aria-pressed={availableOnly}
              onClick={() => setAvailableOnly(true)}
              className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${availableOnly ? "bg-white text-deep-teal shadow-sm" : "text-text-secondary hover:bg-white/60 hover:text-text-primary"}`}
            >
              فقط موجود ({fa.format(availableCount)})
            </button>
            <button
              type="button"
              aria-pressed={!availableOnly}
              onClick={() => setAvailableOnly(false)}
              className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${!availableOnly ? "bg-white text-deep-teal shadow-sm" : "text-text-secondary hover:bg-white/60 hover:text-text-primary"}`}
            >
              همه ({fa.format(tabItems.length)})
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-2 p-3 sm:p-4">
        {groups.map((group) => {
          const open = openGroups[group.key];
          const buttonId = `${baseId}-${group.key}-button`;
          const panelId = `${baseId}-${group.key}-panel`;

          return (
            <div key={group.key} className="overflow-hidden rounded-xl border border-border/70 bg-bg-primary/25">
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggleGroup(group.key)}
                className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-start text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-bg-primary/60 hover:text-deep-rose-gold"
              >
                <span className="flex items-center gap-2">
                  {group.label}
                  <span className="rounded-full border border-border/70 bg-bg-primary px-2 py-0.5 text-[10px] font-normal text-text-secondary tabular-nums">
                    {availableOnly ? `${fa.format(group.items.length)} موجود` : fa.format(group.items.length)}
                  </span>
                </span>
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-text-secondary transition-colors duration-200">
                  <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                </span>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!open}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  {group.items.length === 0 ? (
                    <p className="border-t border-border/70 px-3 py-4 text-[12px] leading-6 text-text-secondary">
                      {availableOnly ? "کالای موجودی در این گروه نیست. گزینه «همه» را انتخاب کنید." : "کالایی در این گروه نیست."}
                    </p>
                  ) : (
                    <>
                      <div className="hidden max-h-[min(56vh,460px)] overflow-y-auto border-t border-border/70 md:block">
                        <table className="w-full border-collapse text-sm">
                          <thead className="sticky top-0 z-10 bg-bg-primary/95 text-[10px] font-medium uppercase tracking-[0.08em] text-text-secondary backdrop-blur">
                            <tr>
                              <th scope="col" className="px-3 py-2 text-right font-medium">کالا</th>
                              <th scope="col" className="px-3 py-2 text-right font-medium">وزن / موجودی</th>
                              <th scope="col" className="px-3 py-2 text-left font-medium">قیمت</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/60">
                            {group.items.map((item) => (
                              <DesktopPriceRow key={item.id} item={item} />
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="divide-y divide-border/60 border-t border-border/70 md:hidden">
                        {group.items.map((item) => (
                          <MobilePriceRow key={item.id} item={item} />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-border bg-amber-50/60 px-5 py-3 sm:px-6">
        <p className="text-[11px] leading-6 text-amber-900/85">
          {showBullionTab
            ? "قیمت شمش بر اساس وزن × نرخ لحظه‌ای هر گرم طلای ۱۸ عیار محاسبه می‌شود. قیمت سکه‌ها بر اساس نرخ لحظه‌ای بازار است و مبلغ نهایی در زمان پرداخت قطعی می‌شود."
            : "قیمت سکه پارسیان بر اساس وزن × نرخ لحظه‌ای هر گرم طلای ۱۸ عیار + ۲۰۰ هزار تومان محاسبه می‌شود. سایر سکه‌ها بر اساس نرخ لحظه‌ای بازار است و مبلغ نهایی در زمان پرداخت قطعی می‌شود."}
        </p>
      </div>
    </div>
  );
}
