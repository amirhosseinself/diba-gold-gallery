"use client";

import { useActionState, useEffect, useRef } from "react";
import { useToast } from "@/components/providers/ToastProvider";
import Link from "next/link";
import type { BlogActionState } from "./actions";
import { ImageUploader } from "@/components/admin/ImageUploader";

type CategoryOption = { id: string; name: string };

export type BlogFormValues = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  status: string;
  seoTitle: string;
  seoDescription: string;
};

const emptyValues: BlogFormValues = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  categoryId: "",
  status: "draft",
  seoTitle: "",
  seoDescription: "",
};

const labelClass = "mb-1.5 block text-xs font-medium text-text-secondary";
const fieldClass =
  "h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";
const areaClass =
  "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm leading-7 text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

export function BlogPostForm({
  action,
  categories,
  values,
}: {
  action: (state: BlogActionState, formData: FormData) => Promise<BlogActionState>;
  categories: CategoryOption[];
  values?: Partial<BlogFormValues>;
}) {
  const initial = { ...emptyValues, ...values };
  const [state, formAction, pending] = useActionState(action, {} as BlogActionState);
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
    <form action={formAction} data-no-loading-toast="true" onSubmit={() => show("در حال ذخیره مقاله...", "loading")} className="space-y-5 rounded-xl border border-border bg-surface p-5">
      {state?.error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
          {state.error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>عنوان مقاله</span>
          <input name="title" defaultValue={initial.title} className={fieldClass} required />
        </label>
        <label className="block">
          <span className={labelClass}>اسلاگ</span>
          <input name="slug" defaultValue={initial.slug} className={fieldClass} dir="ltr" required />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>دسته‌بندی</span>
          <select name="categoryId" defaultValue={initial.categoryId} className={fieldClass}>
            <option value="">بدون دسته</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={labelClass}>وضعیت</span>
          <select name="status" defaultValue={initial.status} className={fieldClass}>
            <option value="draft">پیش‌نویس</option>
            <option value="published">منتشرشده</option>
          </select>
        </label>
      </div>

      <div>
        <span className={labelClass}>تصویر کاور</span>
        <ImageUploader name="coverImage" defaultValue={initial.coverImage} multiple={false} />
      </div>

      <label className="block">
        <span className={labelClass}>خلاصه</span>
        <textarea name="excerpt" rows={2} defaultValue={initial.excerpt} className={areaClass} />
      </label>

      <label className="block">
        <span className={labelClass}>متن مقاله</span>
        <textarea
          name="content"
          rows={14}
          defaultValue={initial.content}
          className={areaClass}
          placeholder="متن کامل مقاله… (خطوط جدید حفظ می‌شوند)"
          required
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelClass}>عنوان سئو</span>
          <input name="seoTitle" defaultValue={initial.seoTitle} className={fieldClass} />
        </label>
        <label className="block">
          <span className={labelClass}>توضیح سئو</span>
          <input name="seoDescription" defaultValue={initial.seoDescription} className={fieldClass} />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-70"
          aria-busy={pending}
        >
          {pending ? (
            <>
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
              <span>در حال ذخیره...</span>
            </>
          ) : (
            "ذخیره مقاله"
          )}
        </button>
        <Link
          href="/admin/blog"
          className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-5 text-sm text-text-primary transition-colors hover:border-accent"
        >
          بازگشت به لیست
        </Link>
        {values?.slug ? (
          <Link
            href={`/blog/${values.slug}`}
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
