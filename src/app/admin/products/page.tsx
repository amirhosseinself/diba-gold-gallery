import { requireAdmin } from "@/lib/auth";
import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { deleteProduct, toggleProductPublished } from "./actions";
import { DeleteButton } from "./DeleteButton";
import { AdminSubmitButton } from "@/components/admin/AdminSubmitButton";
import { calcProductPrice, roundToman, DEFAULT_PROFIT_PERCENT, DEFAULT_TAX_PERCENT } from "@/lib/pricing";
import { getGold18kPricePerGram } from "@/lib/market-prices";

export const instant = false;

const PAGE_SIZE = 20;
const fieldClass =
  "h-10 rounded-lg border border-border bg-white px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string; deleted?: string }>;
}) {
  await requireAdmin();
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const status = sp.status ?? "all";
  const page = Math.max(1, Number(sp.page) || 1);

  const where: Prisma.ProductWhereInput = {};
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { slug: { contains: q, mode: "insensitive" } },
    ];
  }
  if (status === "published") where.isPublished = true;
  else if (status === "draft") where.isPublished = false;
  else if (status === "available") where.isAvailable = true;
  else if (status === "out") where.isAvailable = false;

  const [products, total, goldPerGram] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        category: { select: { name: true } },
        images: { select: { id: true }, take: 1 },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.product.count({ where }),
    getGold18kPricePerGram(),
  ]);

  const fa = new Intl.NumberFormat("fa-IR");
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const priceOf = (product: (typeof products)[number]) => {
    const mode = ((product as { pricingMode?: unknown }).pricingMode === "manual") ? "manual" : "live";
    const making = Number(product.makingPercent ?? 0);
    const profitPercent = Number((product as { profitPercent?: unknown }).profitPercent ?? DEFAULT_PROFIT_PERCENT);
    const taxPercent = Number((product as { taxPercent?: unknown }).taxPercent ?? DEFAULT_TAX_PERCENT);
    if (mode === "live" && goldPerGram && Number(product.netWeight) > 0) {
      return roundToman(
        calcProductPrice({
          goldPerGram,
          weightGram: Number(product.netWeight),
          makingPercent: making,
          profitPercent,
          taxPercent,
        }).total
      );
    }
    return Math.round(Number(product.manualPrice));
  };

  const buildUrl = (overrides: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (status !== "all") params.set("status", status);
    if (page > 1) params.set("page", String(page));
    Object.entries(overrides).forEach(([key, value]) => {
      if (!value || value === "all") params.delete(key);
      else params.set(key, value);
    });
    const query = params.toString();
    return query ? `/admin/products?${query}` : "/admin/products";
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-sans text-3xl text-text-primary">محصولات</h1>
          <p className="mt-1 text-xs text-text-secondary">{fa.format(total)} محصول</p>
        </div>
        <Link
          href="/admin/products/new"
          className="rounded-lg bg-deep-teal px-4 py-2 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold"
        >
          افزودن محصول
        </Link>
      </div>

      {sp.deleted ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          محصول حذف شد.
        </div>
      ) : null}

      <form method="get" action="/admin/products" className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-3">
        <label htmlFor="admin-product-q" className="sr-only">جستجوی محصول</label>
        <input
          id="admin-product-q"
          name="q"
          defaultValue={q}
          placeholder="نام یا اسلاگ محصول..."
          className={`${fieldClass} min-w-52 flex-1`}
        />
        <label htmlFor="admin-product-status" className="sr-only">وضعیت محصول</label>
        <select id="admin-product-status" name="status" defaultValue={status} className={fieldClass}>
          <option value="all">همه وضعیت‌ها</option>
          <option value="published">منتشرشده</option>
          <option value="draft">پیش‌نویس</option>
          <option value="available">موجود</option>
          <option value="out">ناموجود</option>
        </select>
        <button type="submit" className="h-10 rounded-lg bg-deep-teal px-4 text-sm text-on-dark transition-colors hover:bg-deep-rose-gold">
          فیلتر
        </button>
        {q || status !== "all" ? (
          <Link href="/admin/products" className="text-xs text-deep-rose-gold hover:text-text-primary">
            پاک کردن
          </Link>
        ) : null}
      </form>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        <table className="w-full min-w-[860px] text-sm">
          <thead className="bg-bg-primary text-right text-xs text-text-secondary">
            <tr>
              <th className="p-3 font-medium">محصول</th>
              <th className="p-3 font-medium">دسته‌بندی</th>
              <th className="p-3 font-medium">قیمت (تومان)</th>
              <th className="p-3 font-medium">وزن خالص</th>
              <th className="p-3 font-medium">حالت قیمت</th>
              <th className="p-3 font-medium">وضعیت</th>
              <th className="p-3 font-medium">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-border align-middle">
                <td className="p-3">
                  <div className="font-medium text-text-primary">{p.name}</div>
                  <div className="mt-1 font-mono text-[11px] text-text-secondary" dir="ltr">{p.slug}</div>
                </td>
                <td className="p-3 text-text-secondary">{p.category?.name ?? "—"}</td>
                <td className="p-3 tabular-nums">{fa.format(priceOf(p))}</td>
                <td className="p-3 text-text-secondary tabular-nums">{fa.format(Number(p.netWeight))} گرم</td>
                <td className="p-3">
                  <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] ${((p as { pricingMode?: unknown }).pricingMode === "manual") ? "border-amber-200 bg-amber-50 text-amber-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"}`}>
                    {((p as { pricingMode?: unknown }).pricingMode === "manual") ? "دستی" : "لحظه‌ای"}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-1.5">
                    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] ${p.isPublished ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-800"}`}>
                      {p.isPublished ? "منتشرشده" : "پیش‌نویس"}
                    </span>
                    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] ${p.isAvailable ? "border-sky-200 bg-sky-50 text-sky-800" : "border-rose-200 bg-rose-50 text-rose-800"}`}>
                      {p.isAvailable ? "موجود" : "ناموجود"}
                    </span>
                  </div>
                </td>
                <td className="p-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/admin/products/${p.id}/edit`} className="rounded-md border border-border px-2.5 py-1.5 text-xs text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold">
                      ویرایش
                    </Link>
                    <form action={toggleProductPublished}>
                      <input type="hidden" name="id" value={p.id} />
                      <AdminSubmitButton className="rounded-md border border-border px-2.5 py-1.5 text-xs text-text-primary transition-colors hover:border-accent hover:text-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60" pendingLabel="...">
                        {p.isPublished ? "پیش‌نویس" : "انتشار"}
                      </AdminSubmitButton>
                    </form>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p.id} />
                      <DeleteButton
                        confirmMessage={`محصول «${p.name}» حذف شود؟ این عملیات قابل بازگشت نیست.`}
                        className="rounded-md border border-rose-200 px-2.5 py-1.5 text-xs text-rose-700 transition-colors hover:bg-rose-50"
                      >
                        حذف
                      </DeleteButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 ? (
              <tr>
                <td className="p-8 text-center text-sm text-text-secondary" colSpan={7}>
                  محصولی پیدا نشد.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {totalPages > 1 ? (
        <nav aria-label="صفحه‌بندی محصولات" className="flex flex-wrap items-center justify-center gap-2">
          <Link
            href={buildUrl({ page: String(Math.max(1, page - 1)) })}
            aria-disabled={page <= 1}
            className={`rounded-lg border px-3 py-2 text-xs ${page <= 1 ? "pointer-events-none border-border text-text-secondary/50" : "border-border text-text-primary hover:border-accent"}`}
          >
            قبلی
          </Link>
          <span className="text-xs text-text-secondary tabular-nums">صفحه {fa.format(page)} از {fa.format(totalPages)}</span>
          <Link
            href={buildUrl({ page: String(Math.min(totalPages, page + 1)) })}
            aria-disabled={page >= totalPages}
            className={`rounded-lg border px-3 py-2 text-xs ${page >= totalPages ? "pointer-events-none border-border text-text-secondary/50" : "border-border text-text-primary hover:border-accent"}`}
          >
            بعدی
          </Link>
        </nav>
      ) : null}
    </div>
  );
}
