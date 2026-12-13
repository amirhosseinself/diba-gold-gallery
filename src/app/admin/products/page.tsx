import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { deleteProduct, toggleProductPublished } from "./actions";
import { DeleteButton } from "./DeleteButton";
import { calcProductPrice, roundToman } from "@/lib/pricing";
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
    const making = Number(product.makingPercent ?? 0);
    if (goldPerGram && making > 0 && Number(product.netWeight) > 0) {
      return roundToman(
        calcProductPrice({
          goldPerGram,
          weightGram: Number(product.netWeight),
          makingPercent: making,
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
        <label htmlFor="admin-product-q" className="sr-only">
          جستجوی محصول
        </label>
        <input
          id="admin-product-q"
          name="q"
          defaultValue={q}
          placeholder="نام یا اسلاگ محصول…"
          className={`${fieldClass} min-w-52 flex-1`}
        />
        <label htmlFor="admin-product-status" className="sr-only">
          وضعیت محصول
        </label>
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
          <Link href="/admin/products" className="h-10 rounded-lg border border-border px-4 text-sm leading-10 text-text-secondary transition-colors hover:border-accent">
            پاک کردن
          </Link>
        ) : null}
      </form>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center text-sm text-text-secondary">
          محصولی با این فیلترها پیدا نشد.
        </div>
      ) : (
        <div className="space-y-2">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface p-3 text-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/admin/products/${product.id}/edit`}
                    className="truncate font-medium text-text-primary transition-colors hover:text-deep-rose-gold"
                  >
                    {product.name}
                  </Link>
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                      product.isPublished
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-amber-200 bg-amber-50 text-amber-800"
                    }`}
                  >
                    {product.isPublished ? "منتشرشده" : "پیش‌نویس"}
                  </span>
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                      product.isAvailable
                        ? "border-sky-200 bg-sky-50 text-sky-800"
                        : "border-rose-200 bg-rose-50 text-rose-800"
                    }`}
                  >
                    {product.isAvailable ? "موجود" : "ناموجود"}
                  </span>
                  {product.images.length === 0 ? (
                    <span className="inline-flex rounded-full border border-border px-2 py-0.5 text-[11px] text-text-secondary">
                      بدون تصویر
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-xs text-text-secondary">
                  {product.category?.name ?? "بدون دسته"} · {product.slug} · {Number(product.netWeight)} گرم ·{" "}
                  <span className="tabular-nums">{fa.format(priceOf(product))}</span> تومان
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className="text-xs font-medium text-deep-rose-gold underline-offset-4 hover:underline"
                >
                  ویرایش
                </Link>
                <form action={toggleProductPublished}>
                  <input type="hidden" name="id" value={product.id} />
                  <button type="submit" className="text-xs text-text-secondary transition-colors hover:text-text-primary hover:underline">
                    {product.isPublished ? "لغو انتشار" : "انتشار"}
                  </button>
                </form>
                <form action={deleteProduct}>
                  <input type="hidden" name="id" value={product.id} />
                  <DeleteButton confirmMessage={`محصول «${product.name}» حذف شود؟ این کار قابل بازگشت نیست.`} />
                </form>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 ? (
        <nav aria-label="صفحه‌بندی محصولات" className="flex items-center justify-center gap-1.5">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => {
            const active = pageNumber === page;
            return (
              <Link
                key={pageNumber}
                href={buildUrl({ page: String(pageNumber) })}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm tabular-nums transition-colors ${
                  active
                    ? "bg-deep-teal font-medium text-on-dark"
                    : "border border-border text-text-primary hover:bg-bg-primary"
                }`}
              >
                {fa.format(pageNumber)}
              </Link>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
