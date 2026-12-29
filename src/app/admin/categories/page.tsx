import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createCategory, deleteCategory, updateCategory } from "./actions";
import { DeleteButton } from "../products/DeleteButton";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export const instant = false;

const fieldClass =
  "h-10 w-full rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

const ERROR_MESSAGES: Record<string, string> = {
  required: "نام دسته‌بندی الزامی است.",
  slug: "اسلاگ فقط می‌تواند شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.",
  duplicate: "این اسلاگ قبلاً استفاده شده است.",
  "self-parent": "یک دسته‌بندی نمی‌تواند والد خودش باشد.",
  "has-products": "این دسته‌بندی محصول دارد؛ ابتدا محصولات را جابه‌جا کنید.",
  "has-children": "این دسته‌بندی زیردسته دارد؛ ابتدا زیردسته‌ها را حذف یا جابه‌جا کنید.",
  unknown: "عملیات ناموفق بود. دوباره تلاش کنید.",
};

const SUCCESS_MESSAGES: Record<string, string> = {
  created: "دسته‌بندی ساخته شد.",
  updated: "تغییرات دسته‌بندی ذخیره شد.",
};

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const categories = await prisma.category.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    include: { _count: { select: { products: true } } },
  });

  const byId = new Map(categories.map((category) => [category.id, category]));
  const childrenOf = new Map<string | null, string[]>();
  for (const category of categories) {
    const key = category.parentId ?? null;
    const list = childrenOf.get(key) ?? [];
    list.push(category.id);
    childrenOf.set(key, list);
  }

  const invalidParentIds = (id: string): Set<string> => {
    const blocked = new Set<string>([id]);
    const stack = [...(childrenOf.get(id) ?? [])];
    while (stack.length > 0) {
      const current = stack.pop()!;
      if (blocked.has(current)) continue;
      blocked.add(current);
      stack.push(...(childrenOf.get(current) ?? []));
    }
    return blocked;
  };

  const errorMessage = sp.error ? ERROR_MESSAGES[sp.error] ?? ERROR_MESSAGES.unknown : null;
  const successMessage = sp.saved ? SUCCESS_MESSAGES[sp.saved] ?? "ذخیره شد." : sp.deleted ? "دسته‌بندی حذف شد." : null;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-sans text-3xl text-text-primary">دسته‌بندی‌ها</h1>
        <p className="mt-2 text-sm text-text-secondary">
          {new Intl.NumberFormat("fa-IR").format(categories.length)} دسته‌بندی · ترتیب نمایش با عدد کوچک‌تر جلوتر است.
        </p>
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

      <form action={createCategory} className="rounded-xl border border-border bg-surface p-4">
        <h2 className="text-sm font-semibold text-text-primary">دسته‌بندی جدید</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block lg:col-span-2">
            <span className="mb-1.5 block text-xs text-text-secondary">نام</span>
            <input name="name" placeholder="مثلاً گردنبند" className={fieldClass} required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">اسلاگ</span>
            <input name="slug" placeholder="necklace" className={fieldClass} dir="ltr" required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">ترتیب</span>
            <input name="sortOrder" type="number" defaultValue={0} className={fieldClass} />
          </label>
          <label className="flex items-end gap-2 pb-2.5 text-xs text-text-primary">
            <input type="checkbox" name="isActive" defaultChecked className="h-4 w-4 accent-deep-rose-gold" />
            فعال
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <label className="block min-w-52 flex-1">
            <span className="mb-1.5 block text-xs text-text-secondary">دسته والد (اختیاری)</span>
            <select name="parentId" defaultValue="" className={fieldClass}>
              <option value="">بدون والد (دسته اصلی)</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <AdminSubmitButton className="h-10 rounded-lg bg-deep-teal px-5 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال افزودن...">
            افزودن دسته‌بندی
          </AdminSubmitButton>
        </div>
      </form>

      <div className="space-y-2">
        {categories.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
            هنوز دسته‌بندی‌ای ثبت نشده است.
          </div>
        ) : (
          categories.map((category) => {
            const blocked = invalidParentIds(category.id);
            const parent = category.parentId ? byId.get(category.parentId) : null;
            return (
              <div key={category.id} className="rounded-xl border border-border bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium text-text-primary">
                    {category.name}
                    <span className="ms-2 text-xs font-normal text-text-secondary" dir="ltr">
                      ({category.slug})
                    </span>
                    {parent ? (
                      <span className="ms-2 rounded-full border border-border px-2 py-0.5 text-[11px] font-normal text-text-secondary">
                        زیرمجموعه {parent.name}
                      </span>
                    ) : null}
                  </p>
                  <p className="text-xs text-text-secondary tabular-nums">
                    {new Intl.NumberFormat("fa-IR").format(category._count.products)} محصول
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-end gap-2">
                  <form action={updateCategory} className="flex flex-1 flex-wrap items-end gap-2">
                    <input type="hidden" name="id" value={category.id} />
                    <label className="block min-w-40 flex-1">
                      <span className="mb-1 block text-[11px] text-text-secondary">نام</span>
                      <input name="name" defaultValue={category.name} className={fieldClass} required />
                    </label>
                    <label className="block min-w-36">
                      <span className="mb-1 block text-[11px] text-text-secondary">اسلاگ</span>
                      <input name="slug" defaultValue={category.slug} className={fieldClass} dir="ltr" required />
                    </label>
                    <label className="block w-20">
                      <span className="mb-1 block text-[11px] text-text-secondary">ترتیب</span>
                      <input name="sortOrder" type="number" defaultValue={category.sortOrder} className={fieldClass} />
                    </label>
                    <label className="block min-w-44">
                      <span className="mb-1 block text-[11px] text-text-secondary">والد</span>
                      <select name="parentId" defaultValue={category.parentId ?? ""} className={fieldClass}>
                        <option value="">بدون والد</option>
                        {categories
                          .filter((option) => !blocked.has(option.id))
                          .map((option) => (
                            <option key={option.id} value={option.id}>
                              {option.name}
                            </option>
                          ))}
                      </select>
                    </label>
                    <label className="flex h-10 items-center gap-2 text-xs text-text-primary">
                      <input
                        type="checkbox"
                        name="isActive"
                        defaultChecked={category.isActive}
                        className="h-4 w-4 accent-deep-rose-gold"
                      />
                      فعال
                    </label>
                    <AdminSubmitButton className="h-10 rounded-lg bg-deep-teal px-4 text-xs font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال ذخیره...">
                      ذخیره
                    </AdminSubmitButton>
                  </form>

                  <form action={deleteCategory}>
                    <input type="hidden" name="id" value={category.id} />
                    <DeleteButton confirmMessage={`دسته‌بندی «${category.name}» حذف شود؟`}>حذف</DeleteButton>
                  </form>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
