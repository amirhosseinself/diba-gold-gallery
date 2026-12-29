import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteBlogCategory, createBlogCategory, updateBlogCategory } from "./actions";
import { DeleteButton } from "../../products/DeleteButton";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export const instant = false;

const fieldClass =
  "h-10 w-full rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

const ERROR_MESSAGES: Record<string, string> = {
  required: "نام دسته الزامی است.",
  slug: "اسلاگ فقط می‌تواند شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.",
  duplicate: "این نام یا اسلاگ قبلاً استفاده شده است.",
  "in-use": "این دسته مقاله دارد؛ ابتدا دسته مقاله‌ها را تغییر دهید.",
  unknown: "عملیات ناموفق بود. دوباره تلاش کنید.",
};

const SUCCESS_MESSAGES: Record<string, string> = {
  created: "دسته ساخته شد.",
  updated: "تغییرات دسته ذخیره شد.",
};

export default async function AdminBlogCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;

  const categories = await prisma.blogCategory.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } },
  });

  const fa = new Intl.NumberFormat("fa-IR");
  const errorMessage = sp.error ? ERROR_MESSAGES[sp.error] ?? ERROR_MESSAGES.unknown : null;
  const successMessage = sp.saved
    ? SUCCESS_MESSAGES[sp.saved] ?? "ذخیره شد."
    : sp.deleted
      ? "دسته حذف شد."
      : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <nav aria-label="مسیر صفحه" className="mb-2 text-xs text-text-secondary">
            <Link href="/admin/blog" className="hover:text-deep-rose-gold">
              بلاگ
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-text-primary">دسته‌بندی‌ها</span>
          </nav>
          <h1 className="font-sans text-3xl text-text-primary">دسته‌های بلاگ</h1>
          <p className="mt-1 text-xs text-text-secondary">{fa.format(categories.length)} دسته</p>
        </div>
        <Link
          href="/admin/blog"
          className="rounded-lg border border-border px-4 py-2 text-sm text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
        >
          بازگشت به مقاله‌ها
        </Link>
      </div>

      {errorMessage ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700" role="alert">
          {errorMessage}
        </div>
      ) : null}
      {successMessage ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          {successMessage}
        </div>
      ) : null}

      <form action={createBlogCategory} className="rounded-xl border border-border bg-surface p-4">
        <h2 className="text-sm font-semibold text-text-primary">دسته جدید</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">نام</span>
            <input name="name" placeholder="مثلاً نگهداری طلا" className={fieldClass} required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">اسلاگ</span>
            <input name="slug" placeholder="gold-care" className={fieldClass} dir="ltr" required />
          </label>
          <AdminSubmitButton className="h-10 self-end rounded-lg bg-deep-teal px-5 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال افزودن...">
            افزودن
          </AdminSubmitButton>
        </div>
      </form>

      <div className="space-y-2">
        {categories.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
            هنوز دسته‌ای ثبت نشده است.
          </div>
        ) : (
          categories.map((category) => (
            <div key={category.id} className="rounded-xl border border-border bg-surface p-4">
              <form action={updateBlogCategory} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                <input type="hidden" name="id" value={category.id} />
                <label className="block">
                  <span className="mb-1 block text-[11px] text-text-secondary">نام</span>
                  <input name="name" defaultValue={category.name} className={fieldClass} required />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[11px] text-text-secondary">اسلاگ</span>
                  <input name="slug" defaultValue={category.slug} className={fieldClass} dir="ltr" required />
                </label>
                <AdminSubmitButton className="h-10 self-end rounded-lg bg-deep-teal px-4 text-xs font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال ذخیره...">
                  ذخیره
                </AdminSubmitButton>
              </form>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-text-secondary">
                  {fa.format(category._count.posts)} مقاله
                </span>
                <form action={deleteBlogCategory}>
                  <input type="hidden" name="id" value={category.id} />
                  <DeleteButton confirmMessage={`دسته «${category.name}» حذف شود؟`}>حذف دسته</DeleteButton>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
