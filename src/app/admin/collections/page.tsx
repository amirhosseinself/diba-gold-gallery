import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  addProductToCollection,
  createCollection,
  deleteCollection,
  removeProductFromCollection,
  updateCollection,
} from "./actions";
import { DeleteButton } from "../products/DeleteButton";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";

export const instant = false;

const fieldClass =
  "h-10 w-full rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

const ERROR_MESSAGES: Record<string, string> = {
  required: "نام کالکشن الزامی است.",
  slug: "اسلاگ فقط می‌تواند شامل حروف انگلیسی کوچک، عدد و خط تیره باشد.",
  duplicate: "این اسلاگ قبلاً استفاده شده است.",
  "already-in-collection": "این محصول از قبل در کالکشن وجود دارد.",
  unknown: "عملیات ناموفق بود. دوباره تلاش کنید.",
};

const SUCCESS_MESSAGES: Record<string, string> = {
  created: "کالکشن ساخته شد.",
  updated: "تغییرات کالکشن ذخیره شد.",
  products: "محصولات کالکشن به‌روزرسانی شد.",
};

export default async function AdminCollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const [collections, products] = await Promise.all([
    prisma.collection.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { products: true } },
        products: {
          orderBy: { sortOrder: "asc" },
          include: { product: { select: { id: true, name: true, slug: true } } },
        },
      },
    }),
    prisma.product.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true },
    }),
  ]);

  const errorMessage = sp.error ? ERROR_MESSAGES[sp.error] ?? ERROR_MESSAGES.unknown : null;
  const successMessage = sp.saved
    ? SUCCESS_MESSAGES[sp.saved] ?? "ذخیره شد."
    : sp.deleted
      ? "کالکشن حذف شد."
      : null;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-sans text-3xl text-text-primary">کالکشن‌ها</h1>
        <p className="mt-2 text-sm text-text-secondary">
          {new Intl.NumberFormat("fa-IR").format(collections.length)} کالکشن · کالکشن‌های فعال در صفحه کالکشن‌های سایت نمایش داده می‌شوند.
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

      <form action={createCollection} className="rounded-xl border border-border bg-surface p-4">
        <h2 className="text-sm font-semibold text-text-primary">کالکشن جدید</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">نام</span>
            <input name="name" placeholder="مثلاً کالکشن عروس" className={fieldClass} required />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-text-secondary">اسلاگ</span>
            <input name="slug" placeholder="bridal" className={fieldClass} dir="ltr" required />
          </label>
          <label className="block lg:col-span-2">
            <span className="mb-1.5 block text-xs text-text-secondary">تصویر (آدرس)</span>
            <input name="image" placeholder="/images/collections/bridal.jpg" className={fieldClass} dir="ltr" />
          </label>
        </div>
        <label className="mt-3 block">
          <span className="mb-1.5 block text-xs text-text-secondary">توضیحات</span>
          <textarea
            name="description"
            rows={2}
            placeholder="توضیح کوتاه درباره این کالکشن…"
            className="w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm leading-7 text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-text-primary">
            <input type="checkbox" name="isActive" defaultChecked className="h-4 w-4 accent-deep-rose-gold" />
            فعال
          </label>
          <AdminSubmitButton className="h-10 rounded-lg bg-deep-teal px-5 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال افزودن...">
            افزودن کالکشن
          </AdminSubmitButton>
        </div>
      </form>

      <div className="space-y-2">
        {collections.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
            هنوز کالکشنی ثبت نشده است.
          </div>
        ) : (
          collections.map((collection) => (
            <div key={collection.id} className="rounded-xl border border-border bg-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-text-primary">
                  {collection.name}
                  <span className="ms-2 text-xs font-normal text-text-secondary" dir="ltr">
                    ({collection.slug})
                  </span>
                  <span
                    className={`ms-2 inline-flex rounded-full border px-2 py-0.5 text-[11px] font-normal ${
                      collection.isActive
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    {collection.isActive ? "فعال" : "غیرفعال"}
                  </span>
                </p>
                <p className="text-xs text-text-secondary tabular-nums">
                  {new Intl.NumberFormat("fa-IR").format(collection._count.products)} محصول
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-end gap-2">
                <form action={updateCollection} className="flex flex-1 flex-wrap items-end gap-2">
                  <input type="hidden" name="id" value={collection.id} />
                  <label className="block min-w-40 flex-1">
                    <span className="mb-1 block text-[11px] text-text-secondary">نام</span>
                    <input name="name" defaultValue={collection.name} className={fieldClass} required />
                  </label>
                  <label className="block min-w-36">
                    <span className="mb-1 block text-[11px] text-text-secondary">اسلاگ</span>
                    <input name="slug" defaultValue={collection.slug} className={fieldClass} dir="ltr" required />
                  </label>
                  <label className="block min-w-56 flex-[2]">
                    <span className="mb-1 block text-[11px] text-text-secondary">تصویر</span>
                    <input name="image" defaultValue={collection.image ?? ""} className={fieldClass} dir="ltr" />
                  </label>
                  <label className="block min-w-48 flex-[2]">
                    <span className="mb-1 block text-[11px] text-text-secondary">توضیحات</span>
                    <input name="description" defaultValue={collection.description ?? ""} className={fieldClass} />
                  </label>
                  <label className="flex h-10 items-center gap-2 text-xs text-text-primary">
                    <input
                      type="checkbox"
                      name="isActive"
                      defaultChecked={collection.isActive}
                      className="h-4 w-4 accent-deep-rose-gold"
                    />
                    فعال
                  </label>
                  <AdminSubmitButton className="h-10 rounded-lg bg-deep-teal px-4 text-xs font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال ذخیره...">
                    ذخیره
                  </AdminSubmitButton>
                </form>

                <form action={deleteCollection}>
                  <input type="hidden" name="id" value={collection.id} />
                  <DeleteButton confirmMessage={`کالکشن «${collection.name}» حذف شود؟`}>حذف</DeleteButton>
                </form>
              </div>

              <details className="mt-3 rounded-lg border border-border bg-bg-primary/40 p-3">
                <summary className="cursor-pointer text-xs font-medium text-text-primary">
                  محصولات کالکشن ({new Intl.NumberFormat("fa-IR").format(collection.products.length)})
                </summary>

                {collection.products.length > 0 ? (
                  <ul className="mt-3 space-y-1.5">
                    {collection.products.map((entry) => (
                      <li
                        key={entry.productId}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-white px-3 py-2 text-xs"
                      >
                        <Link
                          href={`/admin/products/${entry.product.id}/edit`}
                          className="text-text-primary transition-colors hover:text-deep-rose-gold"
                        >
                          {entry.product.name}
                        </Link>
                        <form action={removeProductFromCollection}>
                          <input type="hidden" name="collectionId" value={collection.id} />
                          <input type="hidden" name="productId" value={entry.productId} />
                          <AdminSubmitButton className="text-rose-700 transition-colors hover:text-rose-900 hover:underline disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال حذف...">
                            حذف از کالکشن
                          </AdminSubmitButton>
                        </form>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-xs text-text-secondary">هنوز محصولی به این کالکشن اضافه نشده است.</p>
                )}

                {products.length > 0 ? (
                  <form action={addProductToCollection} className="mt-3 flex flex-wrap items-end gap-2">
                    <input type="hidden" name="collectionId" value={collection.id} />
                    <label className="block min-w-52 flex-1">
                      <span className="mb-1 block text-[11px] text-text-secondary">افزودن محصول</span>
                      <select name="productId" defaultValue="" className={fieldClass} required>
                        <option value="" disabled>
                          انتخاب محصول
                        </option>
                        {products
                          .filter(
                            (product) =>
                              !collection.products.some((entry) => entry.productId === product.id)
                          )
                          .map((product) => (
                            <option key={product.id} value={product.id}>
                              {product.name}
                            </option>
                          ))}
                      </select>
                    </label>
                    <AdminSubmitButton className="h-10 rounded-lg bg-deep-teal px-4 text-xs font-medium text-on-dark transition-colors hover:bg-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="در حال افزودن...">
                      افزودن
                    </AdminSubmitButton>
                  </form>
                ) : (
                  <p className="mt-3 text-xs text-text-secondary">
                    ابتدا از بخش محصولات یک محصول بسازید.
                  </p>
                )}
              </details>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
