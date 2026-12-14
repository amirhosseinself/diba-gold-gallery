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
      window.location.href = data.redirectUrl as string;
    } catch (err: unknown) {
      toast.error((err instanceof Error ? err.message : "") || "خطا در ثبت درخواست خرید.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-800">
        این بخش فقط برای <span className="font-semibold">خرید شمش و سکه</span> است. قبل از انتقال به پرداخت، موجودی و قیمت لحظه‌ای بررسی می‌شود.
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-text-primary">انتخاب کالا <span className="text-error">*</span></span>
        <select value={productId} onChange={(e) => setProductId(e.target.value)} className={field} required>
          <optgroup label="سکه">
            {products.filter((p) => p.kind === "coin").map((p) => (
              <option key={p.id} value={p.id} disabled={!p.isActive || p.stock <= 0}>
                {p.label} - {fa.format(p.weightGram)} گرم {(!p.isActive || p.stock <= 0) ? "(ناموجود)" : `(موجودی ${fa.format(p.stock)})`}
              </option>
            ))}
          </optgroup>
          <optgroup label="شمش طلا">
            {products.filter((p) => p.kind === "bullion").map((p) => (
              <option key={p.id} value={p.id} disabled={!p.isActive || p.stock <= 0}>
                {p.label} - {fa.format(p.weightGram)} گرم {(!p.isActive || p.stock <= 0) ? "(ناموجود)" : `(موجودی ${fa.format(p.stock)})`}
              </option>
            ))}
          </optgroup>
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
          <span className={`font-medium tabular-nums ${outOfStock ? "text-red-600" : "text-emerald-700"}`}>
            {selected ? (selected.stock > 0 ? `${fa.format(selected.stock)} عدد` : "ناموجود") : "-"}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-text-secondary">قیمت واحد (لحظه‌ای)</span>
          <span className="font-medium tabular-nums text-text-primary">{selected?.unitPrice ? `${fa.format(selected.unitPrice)} تومان` : "نامشخص"}</span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-text-secondary">مبلغ قابل پرداخت</span>
          <span className="font-semibold tabular-nums text-price">{total ? `${fa.format(total)} تومان` : "-"}</span>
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

      <button type="submit" disabled={pending || outOfStock || !selected?.unitPrice} className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold disabled:opacity-60">
        {pending ? "در حال انتقال به پرداخت..." : "ادامه و پرداخت آنلاین"}
      </button>
      <p className="text-[11px] leading-6 text-text-secondary">در حال حاضر درگاه بانکی واقعی متصل نیست؛ پرداخت به‌صورت آنلاین در محیط تست انجام می‌شود و بعداً به درگاه بانکی متصل خواهد شد.</p>
    </form>
  );
}
