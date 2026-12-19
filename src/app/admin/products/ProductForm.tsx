"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import Link from "next/link";
import type { ProductActionState } from "./actions";
import { ImageUploader } from "@/components/admin/ImageUploader";

type CategoryOption = {
  id: string;
  name: string;
};

export type ProductFormValues = {
  id?: string;
  name: string;
  slug: string;
  categoryId: string;
  purity: string;
  grossWeight: string;
  netWeight: string;
  stoneWeight: string;
  makingPercent: string;
  profitPercent: string;
  taxPercent: string;
  pricingMode: "live" | "manual";
  description: string;
  manualPrice: string;
  imageUrls: string;
  isPublished: boolean;
  isAvailable: boolean;
};

const emptyValues: ProductFormValues = {
  name: "",
  slug: "",
  categoryId: "",
  purity: "18K",
  grossWeight: "",
  netWeight: "",
  stoneWeight: "",
  makingPercent: "",
  profitPercent: "7",
  taxPercent: "10",
  pricingMode: "live",
  description: "",
  manualPrice: "",
  imageUrls: "",
  isPublished: true,
  isAvailable: true,
};

const labelClass = "mb-2 block text-sm font-medium text-text-primary";
const fieldClass =
  "h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";
const areaClass =
  "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm leading-7 text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

export function ProductForm({
  action,
  categories,
  values,
}: {
  action: (state: ProductActionState, formData: FormData) => Promise<ProductActionState>;
  categories: CategoryOption[];
  values?: Partial<ProductFormValues>;
}) {
  const initial = { ...emptyValues, ...values };
  const [state, formAction, pending] = useActionState(action, {} as ProductActionState);
  const [pricingMode, setPricingMode] = useState<"live" | "manual">(initial.pricingMode ?? "live");
  const { show, dismiss } = useToast();
  const wasPending = useRef(false);

  useEffect(() => {
    if (pending) {
      wasPending.current = true;
      return;
    }
    if (wasPending.current) {
      wasPending.current = false;
      dismiss();
      if (state?.error) show(state.error, "error");
    }
  }, [pending, state?.error, show, dismiss]);

  return (
    <form action={formAction} data-no-loading-toast="true" onSubmit={() => show("در حال ذخیره محصول...", "loading")} className="space-y-5 rounded-xl border border-border bg-surface p-5">
      {state?.error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
          {state.error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>نام محصول</span>
          <input name="name" defaultValue={initial.name} placeholder="مثلاً گردنبند طلا" className={fieldClass} required />
        </label>
        <label className="block">
          <span className={labelClass}>اسلاگ (slug)</span>
          <input name="slug" defaultValue={initial.slug} placeholder="gold-necklace" className={fieldClass} dir="ltr" required />
          <span className="mt-1 block text-[11px] text-text-secondary">حروف انگلیسی کوچک، عدد و خط تیره.</span>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>دسته‌بندی</span>
          <select name="categoryId" defaultValue={initial.categoryId} className={fieldClass} required>
            <option value="" disabled>انتخاب دسته‌بندی</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>عیار</span>
          <select name="purity" defaultValue={initial.purity} className={fieldClass}>
            <option value="18K">۱۸ عیار (18K)</option>
            <option value="21K">۲۱ عیار (21K)</option>
            <option value="24K">۲۴ عیار (24K)</option>
            <option value="750">۷۵۰</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className={labelClass}>وزن ناخالص (گرم)</span>
          <input name="grossWeight" type="number" step="0.001" min="0" defaultValue={initial.grossWeight} placeholder="0.000" className={fieldClass} required />
        </label>
        <label className="block">
          <span className={labelClass}>وزن خالص طلا (گرم)</span>
          <input name="netWeight" type="number" step="0.001" min="0" defaultValue={initial.netWeight} placeholder="0.000" className={fieldClass} required />
        </label>
        <label className="block">
          <span className={labelClass}>وزن سنگ (گرم)</span>
          <input name="stoneWeight" type="number" step="0.001" min="0" defaultValue={initial.stoneWeight} placeholder="اختیاری" className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>درصد اجرت ساخت (%)</span>
          <input name="makingPercent" type="number" step="0.01" min="0" defaultValue={initial.makingPercent} placeholder="مثلاً 15" className={fieldClass} />
        </label>
      </div>

      <div className="rounded-xl border border-border bg-bg-primary/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-text-primary">شیوه قیمت‌گذاری</p>
            <p className="mt-1 text-xs leading-6 text-text-secondary">
              فرمول لحظه‌ای: ارزش طلای خام + اجرت ساخت + سود + مالیات
            </p>
          </div>
          <div className="flex gap-2">
            <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${pricingMode === "live" ? "border-deep-teal bg-deep-teal/5 text-deep-teal" : "border-border text-text-secondary"}`}>
              <input type="radio" name="pricingMode" value="live" checked={pricingMode === "live"} onChange={() => setPricingMode("live")} className="accent-deep-teal" />
              لحظه‌ای (فرمول طلا)
            </label>
            <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${pricingMode === "manual" ? "border-deep-teal bg-deep-teal/5 text-deep-teal" : "border-border text-text-secondary"}`}>
              <input type="radio" name="pricingMode" value="manual" checked={pricingMode === "manual"} onChange={() => setPricingMode("manual")} className="accent-deep-teal" />
              قیمت دستی
            </label>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className={labelClass}>سود گالری (%)</span>
            <input name="profitPercent" type="number" step="0.01" min="0" defaultValue={initial.profitPercent} className={fieldClass} />
            <span className="mt-1 block text-[11px] text-text-secondary">پیش‌فرض ۷٪ از ارزش طلای خام</span>
          </label>
          <label className="block">
            <span className={labelClass}>مالیات (%)</span>
            <input name="taxPercent" type="number" step="0.01" min="0" defaultValue={initial.taxPercent} className={fieldClass} />
            <span className="mt-1 block text-[11px] text-text-secondary">پیش‌فرض ۱۰٪ از (اجرت + سود)</span>
          </label>
          <label className="block">
            <span className={labelClass}>{pricingMode === "manual" ? "قیمت دستی (تومان)" : "قیمت دستی/پشتیبان (تومان)"}</span>
            <input name="manualPrice" type="number" min="0" defaultValue={initial.manualPrice} placeholder={pricingMode === "manual" ? "الزامی در حالت دستی" : "اختیاری؛ fallback"} className={fieldClass} required={pricingMode === "manual"} />
            <span className="mt-1 block text-[11px] text-text-secondary">
              {pricingMode === "live" ? "اگر قیمت لحظه‌ای طلا در دسترس نباشد این مبلغ نمایش داده می‌شود." : "این مبلغ مستقیماً به‌عنوان قیمت محصول استفاده می‌شود."}
            </span>
          </label>
        </div>

        <div className="mt-4 rounded-lg border border-dashed border-border bg-white px-3 py-3 text-[11px] leading-6 text-text-secondary">
          <span className="font-medium text-text-primary">فرمول:</span> ارزش طلای خام = قیمت هر گرم طلای ۱۸ عیار × وزن خالص · اجرت = ارزش طلای خام × درصد اجرت · سود = ارزش طلای خام × درصد سود · مالیات = (اجرت + سود) × درصد مالیات · قیمت نهایی = جمع همه + گرد کردن به هزار تومان.
        </div>
      </div>

      <label className="block">
        <span className={labelClass}>توضیحات محصول</span>
        <textarea name="description" rows={4} defaultValue={initial.description} placeholder="توضیح کوتاه درباره طراحی، جنس و ویژگی‌های محصول..." className={areaClass} />
      </label>

      <div>
        <span className={labelClass}>تصاویر محصول</span>
        <ImageUploader name="imageUrls" defaultValue={initial.imageUrls} multiple max={8} />
        <span className="mt-1.5 block text-[11px] text-text-secondary">تصویر اول به‌عنوان تصویر اصلی نمایش داده می‌شود.</span>
      </div>

      <div className="grid gap-3 rounded-xl border border-border bg-bg-primary/60 p-4 text-sm sm:grid-cols-2">
        <label className="flex cursor-pointer items-center gap-2.5 text-text-primary">
          <input type="checkbox" name="isPublished" defaultChecked={initial.isPublished} className="h-4 w-4 accent-deep-rose-gold" />
          نمایش در سایت (منتشرشده)
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-text-primary">
          <input type="checkbox" name="isAvailable" defaultChecked={initial.isAvailable} className="h-4 w-4 accent-deep-rose-gold" />
          موجود برای خرید
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-70" aria-busy={pending}>
          {pending ? (
            <>
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
              <span>در حال ذخیره...</span>
            </>
          ) : (
            "ذخیره محصول"
          )}
        </button>
        <Link href="/admin/products" className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-5 text-sm text-text-primary transition-colors hover:border-accent">
          بازگشت به لیست
        </Link>
        {values?.slug ? (
          <Link href={`/products/${values.slug}`} target="_blank" className="text-xs text-deep-rose-gold underline-offset-4 hover:underline">
            مشاهده در سایت
          </Link>
        ) : null}
      </div>
    </form>
  );
}
