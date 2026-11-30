import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";

export const instant = false;
import { getCatalogProducts, getCategories } from "@/server/products/repository";
import { filterProducts, sortProducts, paginate, type SortOption } from "@/features/products/catalog";

type SearchParams = {
  q?: string;
  category?: string;
  min?: string;
  max?: string;
  available?: string;
  sort?: string;
  page?: string;
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const products = await getCatalogProducts();
  const dbCategories = await getCategories();
  const categories = dbCategories.map((c) => c.name);
  const filters = {
    query: sp.q,
    category: sp.category,
    minPrice: sp.min ? Number(sp.min) : undefined,
    maxPrice: sp.max ? Number(sp.max) : undefined,
    availableOnly: sp.available === "1",
    sort: (sp.sort as SortOption) ?? "recommended",
    page: sp.page ? Number(sp.page) : 1,
    pageSize: 8,
  };

  const filtered = filterProducts(products, filters);
  const sorted = sortProducts(filtered, filters.sort);
  const result = paginate(sorted, filters.page, filters.pageSize);

  const buildUrl = (overrides: Partial<SearchParams>) => {
    const params = new URLSearchParams();
    if (sp.q) params.set("q", sp.q);
    if (sp.category) params.set("category", sp.category);
    if (sp.min) params.set("min", sp.min);
    if (sp.max) params.set("max", sp.max);
    if (sp.available) params.set("available", sp.available);
    if (sp.sort) params.set("sort", sp.sort);
    if (sp.page) params.set("page", sp.page);
    Object.entries(overrides).forEach(([k, v]) => {
      if (v === undefined || v === null || v === "") params.delete(k);
      else params.set(k, String(v));
    });
    return `/products?${params.toString()}`;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <nav className="text-sm text-text-secondary">
        <Link href="/" className="hover:text-accent">خانه</Link> / <span>محصولات</span>
      </nav>

      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-semibold">محصولات</h1>
        <p className="text-sm text-text-secondary">{result.total} محصول</p>
      </div>

      {/* Search */}
      <form action="/products" method="get" className="flex gap-2">
        <input
          type="search"
          name="q"
          defaultValue={sp.q ?? ""}
          placeholder="جستجوی محصول..."
          className="flex-1 rounded-md border border-border px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary">
          جستجو
        </button>
        {sp.q ? (
          <Link href={buildUrl({ q: "" })} className="rounded-md border border-border px-4 py-2 text-sm">
            پاک کردن
          </Link>
        ) : null}
      </form>

      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        {/* Filters */}
        <form action="/products" method="get" className="space-y-4 rounded-lg bg-bg-secondary p-4">
          {sp.q ? <input type="hidden" name="q" value={sp.q} /> : null}
          <h2 className="text-sm font-semibold">فیلترها</h2>
          <div className="space-y-2 text-sm">
            <p className="font-medium">دسته‌بندی</p>
            {categories.map((c) => (
              <label key={c} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="category"
                  value={c}
                  defaultChecked={sp.category === c}
                />
                {c}
              </label>
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">محدوده قیمت</p>
            <input name="min" type="number" placeholder="از" defaultValue={sp.min ?? ""} className="w-full rounded border border-border px-2 py-1 text-sm" />
            <input name="max" type="number" placeholder="تا" defaultValue={sp.max ?? ""} className="w-full rounded border border-border px-2 py-1 text-sm" />
          </div>
          <div className="space-y-2 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="available" value="1" defaultChecked={sp.available === "1"} />
              فقط موجود
            </label>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">مرتب‌سازی</p>
            <select name="sort" defaultValue={sp.sort ?? "recommended"} className="w-full rounded border border-border px-2 py-1 text-sm">
              <option value="recommended">پیش‌فرض</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
              <option value="newest">جدیدترین</option>
            </select>
          </div>
          <button type="submit" className="w-full rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary">
            اعمال فیلتر
          </button>
          <Link href="/products" className="block text-center text-sm text-accent">
            پاک کردن همه
          </Link>
        </form>

        {/* Grid */}
        <div className="space-y-6">
          {result.items.length === 0 ? (
            <div className="rounded-lg bg-bg-secondary p-6 text-center text-sm text-text-secondary">
              محصولی یافت نشد.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
              {result.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 text-sm">
            {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={buildUrl({ page: String(p) })}
                className={`rounded-md px-3 py-1 ${p === result.page ? "bg-text-primary text-bg-secondary" : "border border-border"}`}
              >
                {p}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}