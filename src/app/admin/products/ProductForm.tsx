"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { ProductActionState } from "./actions";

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

  return (
    <form action={formAction} className="space-y-5 rounded-xl border border-border bg-surface p-5">
      {state?.error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
          {state.error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>نام محصول</span>
          <input
            name="name"
            defaultValue={initial.name}
            placeholder="مثلاً گردنبند طلا"
            className={fieldClass}
            required
          />
        </label>
        <label className="block">
          <span className={labelClass}>اسلاگ (slug)</span>
          <input
            name="slug"
            defaultValue={initial.slug}
            placeholder="gold-necklace"
            className={fieldClass}
            dir="ltr"
            required
          />
          <span className="mt-1 block text-[11px] text-text-secondary">حروف انگلیسی کوچک، عدد و خط تیره.</span>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>دسته‌بندی</span>
          <select name="categoryId" defaultValue={initial.categoryId} className={fieldClass} required>
            <option value="" disabled>
              انتخاب دسته‌بندی
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>عیار</span>
          <select name="purity" defaultValue={initial.purity} className={fieldClass}>
            <option value="18K">۱۸ عیار (۱۸K)</option>
            <option value="21K">۲۱ عیار (۲۱K)</option>
            <option value="24K">۲۴ عیار (۲۴K)</option>
            <option value="750">۷۵۰</option>
            <option value="999">۹۹۹</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className={labelClass}>وزن ناخالص (گرم)</span>
          <input
            name="grossWeight"
            type="number"
            step="0.001"
            min="0"
            defaultValue={initial.grossWeight}
            placeholder="0.000"
            className={fieldClass}
            required
          />
        </label>
        <label className="block">
          <span className={labelClass}>وزن خالص طلا (گرم)</span>
          <input
            name="netWeight"
            type="number"
            step="0.001"
            min="0"
            defaultValue={initial.netWeight}
            placeholder="0.000"
            className={fieldClass}
            required
          />
        </label>
        <label className="block">
          <span className={labelClass}>وزن سنگ (گرم)</span>
          <input
            name="stoneWeight"
            type="number"
            step="0.001"
            min="0"
            defaultValue={initial.stoneWeight}
            placeholder="اختیاری"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className={labelClass}>درصد اجرت ساخت (%)</span>
          <input
            name="makingPercent"
            type="number"
            step="0.01"
            min="0"
            defaultValue={initial.makingPercent}
            placeholder="مثلاً 15"
            className={fieldClass}
            required
          />
        </label>
      </div>

      <label className="block">
        <span className={labelClass}>توضیحات محصول</span>
        <textarea
          name="description"
          rows={4}
          defaultValue={initial.description}
          placeholder="توضیح کوتاه درباره طراحی، جنس و کاربرد محصول…"
          className={areaClass}
        />
      </label>

      <label className="block">
        <span className={labelClass}>تصاویر محصول (هر خط یک آدرس)</span>
        <textarea
          name="imageUrls"
          rows={3}
          defaultValue={initial.imageUrls}
          placeholder={"/images/products/gold-necklace.jpg\nhttps://example.com/image.jpg"}
          className={areaClass}
          dir="ltr"
        />
        <span className="mt-1 block text-[11px] text-text-secondary">
          آدرس‌ها به ترتیب نمایش استفاده می‌شوند. اگر خالی بماند، تصویر جایگزین نمایش داده می‌شود.
        </span>
      </label>

      <label className="block">
        <span className={labelClass}>قیمت دستی (تومان) — فقط وقتی قیمت لحظه‌ای در دسترس نیست</span>
        <input
          name="manualPrice"
          type="number"
          min="0"
          defaultValue={initial.manualPrice}
          placeholder="فقط در صورت خطا/عدم دسترسی به قیمت لحظه‌ای"
          className={fieldClass}
        />
      </label>

      <div className="grid gap-3 rounded-xl border border-border bg-bg-primary/60 p-4 text-sm sm:grid-cols-2">
        <label className="flex cursor-pointer items-center gap-2.5 text-text-primary">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={initial.isPublished}
            className="h-4 w-4 accent-deep-rose-gold"
          />
          نمایش در سایت (منتشرشده)
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-text-primary">
          <input
            type="checkbox"
            name="isAvailable"
            defaultChecked={initial.isAvailable}
            className="h-4 w-4 accent-deep-rose-gold"
          />
          موجود برای خرید
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center rounded-lg bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "در حال ذخیره…" : "ذخیره محصول"}
        </button>
        <Link
          href="/admin/products"
          className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-5 text-sm text-text-primary transition-colors hover:border-accent"
        >
          بازگشت به لیست
        </Link>
        {values?.slug ? (
          <Link
            href={`/products/${values.slug}`}
            target="_blank"
            className="text-xs text-deep-rose-gold underline-offset-4 hover:underline"
          >
            مشاهده در سایت
          </Link>
        ) : null}
      </div>
    </form>
  );
}
