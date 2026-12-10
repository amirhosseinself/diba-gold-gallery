"use client";

import { useState } from "react";
import { toast } from "sonner";

const field =
  "w-full rounded-xl border border-border bg-bg-primary px-3.5 py-3 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors duration-200 focus:border-deep-teal focus:outline-none focus:ring-2 focus:ring-deep-teal/15";

type Props = {
  defaultType?: "buy" | "sell";
  assets: { label: string; value: string }[];
};

export function GoldTradeForm({ defaultType = "sell", assets }: Props) {
  const [pending, setPending] = useState(false);
  const [type, setType] = useState<"buy" | "sell">(defaultType);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    if (!String(payload.name || "").trim() || !String(payload.phone || "").trim()) {
      toast.error("نام و شماره موبایل را وارد کنید.");
      return;
    }
    setPending(true);
    try {
      const res = await fetch("/api/gold-trade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, type }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "خطا در ثبت درخواست");
      (e.target as HTMLFormElement).reset();
      setType(defaultType);
      toast.success("درخواست شما ثبت شد. کارشناسان ما به‌زودی تماس می‌گیرند.");
    } catch (err: any) {
      toast.error(err?.message || "ثبت درخواست ناموفق بود.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div>
        <p className="text-sm font-medium text-text-primary">نوع درخواست</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(["sell", "buy"] as const).map((v) => (
            <label key={v} className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm transition-colors ${type === v ? "border-deep-teal bg-deep-teal/5 text-deep-teal" : "border-border text-text-secondary hover:border-accent"}`}>
              <input type="radio" name="typeRadio" value={v} checked={type === v} onChange={() => setType(v)} className="sr-only" />
              {v === "sell" ? "فروش به دیبا" : "خرید از دیبا"}
            </label>
          ))}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">نوع دارایی <span className="text-error">*</span></span>
          <select name="assetType" className={field} defaultValue="coin" required>
            <option value="coin">سکه</option>
            <option value="bullion">شمش</option>
            <option value="gold">طلای آب‌شده / گرم</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">آیتم</span>
          <select name="assetName" className={field} defaultValue={assets[0]?.value}>
            {assets.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
            <option value="other">سایر</option>
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">تعداد / وزن (اختیاری)</span>
          <input name="quantity" className={field} placeholder="مثلاً ۲ عدد یا ۱۰ گرم" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-text-primary">مبلغ پیشنهادی (تومان، اختیاری)</span>
          <input name="amountToman" inputMode="numeric" className={field} placeholder="مثلاً 250000000" />
        </label>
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
        <textarea name="note" rows={3} className={field} placeholder="توضیح درباره وضعیت سکه/شمش، زمان مدنظر و..." />
      </label>
      <button type="submit" disabled={pending} className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-deep-teal px-6 text-sm font-medium text-white transition-colors hover:bg-deep-rose-gold disabled:opacity-60">
        {pending ? "در حال ثبت..." : "ثبت درخواست"}
      </button>
      <p className="text-[11px] leading-6 text-text-secondary">با ثبت درخواست، کارشناسان دیبا برای هماهنگی و اعلام قیمت نهایی با شما تماس می‌گیرند. قیمت‌ها لحظه‌ای تغییر می‌کنند.</p>
    </form>
  );
}
