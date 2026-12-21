"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { GoldTradeProductWithStock } from "@/lib/gold-trade-inventory";

const field =
  "w-full rounded-xl border border-border bg-bg-primary px-3.5 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors duration-200 focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-deep-teal/15";

const fa = new Intl.NumberFormat("fa-IR");

type Props = {
  products: GoldTradeProductWithStock[];
};

export function GoldTradeForm({ products }: Props) {
  const [pending, setPending] = useState(false);
  const [productId, setProductId] = useState(products.find((p) => p.isActive && p.stock > 0)?.id ?? products[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const coinProducts = products.filter((p) => p.kind === "coin");
  const bullionProducts = products.filter((p) => p.kind === "bullion");

  const selected = useMemo(() => products.find((p) => p.id === productId) ?? products[0], [products, productId]);
  const total = selected?.unitPrice ? selected.unitPrice * Math.max(1, quantity) : undefined;
  const outOfStock = !selected || !selected.isActive || selected.stock < Math.max(1, quantity);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const note = String(fd.get("note") || "").trim();

    if (!name || !phone) {
      toast.error("نام و شماره تماس را وارد کنید.");
      return;
    }
    if (!selected) {
      toast.error("لطفاً یک کالا انتخاب کنید.");
      return;
    }

    setPending(true);
    const loadingId = toast.loading("در حال بررسی موجودی و قیمت لحظه‌ای...");
    try {
      const quoteRes = await fetch("/api/gold-trade/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: selected.id, quantity: Math.max(1, Math.floor(quantity)) }),
      });
      const quote = await quoteRes.json().catch(() => ({}));
      if (!quoteRes.ok || !quote?.ok) {
        throw new Error(quote?.error || "موجودی/قیمت این کالا تغییر کرده است.");
      }

      const res = await fetch("/api/gold-trade/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: selected.id,
          quantity: Math.max(1, Math.floor(quantity)),
          name,
          phone,
          note,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.redirectUrl) {
        throw new Error(data?.error || "خطا در ایجاد درخواست پرداخت.");
      }
      toast.success("در حال انتقال به پرداخت...", { id: loadingId });
      window.location.href = data.redirectUrl as string;
      return;
    } catch (err: unknown) {
      toast.error((err instanceof Error ? err.message : "") || "خطا در ثبت درخواست خرید.", { id: loadingId });
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-900">
        <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="8"/></svg>
        </span>
        <p>قبل از انتقال به پرداخت، <span className="font-semibold">موجودی و قیمت لحظه‌ای</span> دوباره بررسی می‌شود تا مبلغ نهایی دقیق باشد.</p>
      </div>

      {selected ? (
        <div className={`rounded-2xl border p-4 ${outOfStock ? "border-border bg-bg-primary/60" : "border-border bg-gradient-to-l from-accent/10 to-bg-primary/40"}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.14em] text-text-secondary">کالای انتخاب‌شده</p>
              <p className={`mt-1 text-base font-semibold ${outOfStock ? "text-text-secondary" : "text-text-primary"}`}>{selected.label}</p>
              <p className="mt-1 text-xs text-text-secondary">{fa.format(selected.weightGram)} گرم · {selected.kind === "coin" ? "سکه طلا" : "شمش طلا"}</p>
              {selected.priceSource === "coin-weight-plus-fee" ? (
                <p className="mt-1 text-[11px] text-text-secondary">قیمت: وزن × نرخ ۱۸ عیار + ۲۰۰ هزار تومان</p>
              ) : null}
            </div>
            <span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${outOfStock ? "bg-bg-primary text-text-secondary ring-1 ring-border/70" : "bg-emerald-50 text-emerald-700"}`}>
              {outOfStock ? "ناموجود" : "آماده خرید"}
            </span>
          </div>
        </div>
      ) : null}

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-text-primary">انتخاب کالا <span className="text-error">*</span></span>
        <select value={productId} onChange={(e) => setProductId(e.target.value)} className={field} required>
          <optgroup label="سکه">
            {coinProducts.map((p) => (
              <option key={p.id} value={p.id} disabled={!p.isActive || p.stock <= 0}>
                {p.label} - {fa.format(p.weightGram)} گرم {(!p.isActive || p.stock <= 0) ? "(ناموجود)" : `(موجودی ${fa.format(p.stock)})`}
              </option>
            ))}
          </optgroup>
          {bullionProducts.length > 0 ? (
            <optgroup label="شمش طلا">
              {bullionProducts.map((p) => (
                <option key={p.id} value={p.id} disabled={!p.isActive || p.stock <= 0}>
                  {p.label} - {fa.format(p.weightGram)} گرم {(!p.isActive || p.stock <= 0) ? "(ناموجود)" : `(موجودی ${fa.format(p.stock)})`}
                </option>
              ))}
            </optgroup>
          ) : null}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">تعداد <span className="text-error">*</span></span>
          <input
            type="number"
            min={1}
            max={50}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
            className={field}
            required
          />
        </label>
        <div className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">وزن کل</span>
          <div className={`${field} flex items-center bg-bg-primary/60`}>
            <span className="tabular-nums">{selected ? fa.format(selected.weightGram * Math.max(1, quantity)) : "-"}</span>
            <span className="mr-1 text-text-secondary">گرم</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-bg-primary/60 p-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-text-secondary">موجودی</span>
          <span className={`font-medium tabular-nums ${outOfStock ? "text-text-secondary" : "text-emerald-700"}`}>
            {selected ? (selected.stock > 0 ? `${fa.format(selected.stock)} عدد` : "ناموجود") : "-"}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-text-secondary">قیمت واحد (لحظه‌ای)</span>
          <span className={`font-medium tabular-nums ${outOfStock ? "text-text-secondary" : "text-text-primary"}`}>{selected?.unitPrice ? `${fa.format(selected.unitPrice)} تومان` : "نامشخص"}</span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-text-secondary">مبلغ قابل پرداخت</span>
          <span className={`font-semibold tabular-nums ${outOfStock ? "text-text-secondary" : "text-price"}`}>{total ? `${fa.format(total)} تومان` : "-"}</span>
        </div>
        <p className="mt-2 text-[11px] leading-6 text-text-secondary">قبل از انتقال به پرداخت، موجودی و قیمت مجدداً بررسی می‌شود.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">نام و نام خانوادگی <span className="text-error">*</span></span>
          <input name="name" required className={field} placeholder="نام شما" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">شماره تماس <span className="text-error">*</span></span>
          <input name="phone" required inputMode="tel" dir="ltr" className={`${field} text-left`} placeholder="0912..." autoComplete="tel" />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-text-primary">توضیحات (اختیاری)</span>
        <textarea name="note" rows={3} className={field} placeholder="توضیح یا درخواست شما..." />
      </label>

      <button type="submit" disabled={pending || outOfStock || !selected?.unitPrice} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-deep-teal px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-deep-rose-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-disabled disabled:text-white/90 disabled:shadow-none" aria-busy={pending}>
        {pending ? (
          <>
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
            <span>در حال انتقال به پرداخت...</span>
          </>
        ) : outOfStock ? "این کالا ناموجود است" : "ادامه و پرداخت آنلاین"}
      </button>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-text-secondary">
        <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />بررسی موجودی قبل از پرداخت</span>
        <span className="inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-accent" />قیمت لحظه‌ای</span>
      </div>
      <p className="text-[11px] leading-6 text-text-secondary/90">در حال حاضر درگاه بانکی واقعی متصل نیست؛ پرداخت به‌صورت آنلاین در محیط تست انجام می‌شود و بعداً به درگاه بانکی متصل خواهد شد.</p>
    </form>
  );
}
