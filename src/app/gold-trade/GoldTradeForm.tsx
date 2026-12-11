"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { GoldTradeProduct } from "@/lib/gold-trade";

const field =
  "w-full rounded-xl border border-border bg-bg-primary px-3.5 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors duration-200 focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-deep-teal/15";

const fa = new Intl.NumberFormat("fa-IR");

type Props = {
  products: GoldTradeProduct[];
};

export function GoldTradeForm({ products }: Props) {
  const [pending, setPending] = useState(false);
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);

  const selected = useMemo(() => products.find((p) => p.id === productId) ?? products[0], [products, productId]);
  const total = selected?.unitPrice ? selected.unitPrice * Math.max(1, quantity) : undefined;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const note = String(fd.get("note") || "").trim();

    if (!name || !phone) {
      toast.error("نام و شماره موبایل را وارد کنید.");
      return;
    }
    if (!selected) {
      toast.error("لطفاً یک کالا انتخاب کنید.");
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/gold-trade", {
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
      if (!res.ok) throw new Error(data?.error || "خطا در ثبت درخواست");
      (e.target as HTMLFormElement).reset();
      setQuantity(1);
      setProductId(products[0]?.id ?? "");
      toast.success("درخواست خرید شما ثبت شد. کارشناسان دیبا برای هماهنگی تماس می‌گیرند.");
    } catch (err: any) {
      toast.error(err?.message || "ثبت درخواست ناموفق بود.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-800">
        این فرم فقط برای <span className="font-semibold">خرید از دیبا</span> است. قیمت‌ها بر اساس وزن مشخص کالا و نرخ لحظه‌ای محاسبه می‌شوند.
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-text-primary">انتخاب کالا <span className="text-error">*</span></span>
        <select value={productId} onChange={(e) => setProductId(e.target.value)} className={field} required>
          <optgroup label="سکه">
            {products.filter((p) => p.kind === "coin").map((p) => (
              <option key={p.id} value={p.id}>{p.label} — {fa.format(p.weightGram)} گرم</option>
            ))}
          </optgroup>
          <optgroup label="شمش طلا">
            {products.filter((p) => p.kind === "bullion").map((p) => (
              <option key={p.id} value={p.id}>{p.label} — {fa.format(p.weightGram)} گرم</option>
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
            <span className="tabular-nums">{selected ? fa.format(selected.weightGram * Math.max(1, quantity)) : "—"}</span>
            <span className="mr-1 text-text-secondary">گرم</span>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-bg-primary/60 p-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-text-secondary">قیمت واحد (لحظه‌ای)</span>
          <span className="font-medium tabular-nums text-text-primary">{selected?.unitPrice ? `${fa.format(selected.unitPrice)} تومان` : "ناموجود"}</span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-text-secondary">مبلغ تقریبی</span>
          <span className="font-semibold tabular-nums text-price">{total ? `${fa.format(total)} تومان` : "—"}</span>
        </div>
        <p className="mt-2 text-[11px] leading-6 text-text-secondary">مبلغ نهایی هنگام هماهنگی و بر اساس نرخ همان لحظه قطعی می‌شود.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">نام و نام خانوادگی <span className="text-error">*</span></span>
          <input name="name" required className={field} placeholder="نام شما" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">شماره موبایل <span className="text-error">*</span></span>
          <input name="phone" required inputMode="tel" dir="ltr" className={`${field} text-left`} placeholder="0912..." autoComplete="tel" />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-text-primary">توضیحات (اختیاری)</span>
        <textarea name="note" rows={3} className={field} placeholder="زمان مدنظر، شهر تحویل یا توضیح تکمیلی..." />
      </label>

      <button type="submit" disabled={pending || !selected?.unitPrice} className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold disabled:opacity-60">
        {pending ? "در حال ثبت..." : "ثبت درخواست خرید"}
      </button>
      <p className="text-[11px] leading-6 text-text-secondary">با ثبت درخواست، کارشناسان دیبا برای تأیید موجودی و نهایی‌سازی قیمت با شما تماس می‌گیرند.</p>
    </form>
  );
}
