import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";
import { getCatalogProducts } from "@/server/products/repository";

export const instant = false;
import { getCategories } from "@/server/categories/repository";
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

      {/* Search */}
      <form action="/products" method="get" className="flex gap-2 mb-6">
        <input
          type="search"
          name="q"
          defaultValue={sp.q ?? ""}
          placeholder="جستجوی محصول..."
          className="flex-1 rounded-md border border-border px-3 py-2 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none"
        />
        <button type="submit" className="rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary hover:bg-deep-rose-gold transition-colors">
          جستجو
        </button>
        {sp.q ? (
          <Link href={buildUrl({ q: "" })} className="rounded-md border border-border px-4 py-2 text-sm text-text-primary hover:bg-bg-secondary transition-colors">
            پاک کردن
          </Link>
        ) : null}
      </form>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters */}
        <aside className="hidden lg:flex flex-col gap-6 w-64">
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-text-primary">فیلترها</h2>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-secondary">دسته‌بندی</p>
              {categories.map((c) => (
                <label key={c} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value={c}
                    defaultChecked={sp.category === c}
                    className="rounded border-border border text-accent focus:ring-accent"
                  />
                  {c}
                </label>
              ))}
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-secondary">محدوده قیمت</p>
              <div className="grid grid-cols-2 gap-2">
                <input name="min" type="number" placeholder="از" defaultValue={sp.min ?? ""} className="rounded border border-border px-2 py-1 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none" />
                <input name="max" type="number" placeholder="تا" defaultValue={sp.max ?? ""} className="rounded border border-border px-2 py-1 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="available" value="1" defaultChecked={sp.available === "1"} className="rounded border-border text-accent focus:ring-accent" />
                فقط موجود
              </label>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-text-secondary">مرتب‌سازی</p>
              <select name="sort" defaultValue={sp.sort ?? "recommended"} className="w-full rounded border border-border px-2 py-1 text-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none">
                <option value="recommended">پیش‌فرض</option>
                <option value="price-asc">ارزان‌ترین</option>
                <option value="price-desc">گران‌ترین</option>
                <option value="newest">جدیدترین</option>
              </select>
            </div>
          </div>
          <div className="pt-4">
            <button type="submit" form="filter-form" className="w-full rounded-md bg-text-primary px-4 py-2 text-sm text-bg-secondary hover:bg-deep-rose-gold transition-colors">
              اعمال فیلتر
            </button>
            <Link href="/products" className="block text-center text-sm text-accent hover:underline">
              پاک کردن همه
            </Link>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold text-text-primary">محصولات</h1>
            <p className="text-sm text-text-secondary">{result.total} محصول</p>
          </div>
          <form id="filter-form" action="/products" method="get" className="hidden">
            {sp.q ? <input type="hidden" name="q" value={sp.q} /> : null}
            {sp.category ? <input type="hidden" name="category" value={sp.category} /> : null}
            {sp.min ? <input type="hidden" name="min" value={sp.min} /> : null}
            {sp.max ? <input type="hidden" name="max" value={sp.max} /> : null}
            {sp.available ? <input type="hidden" name="available" value="1" /> : null}
            {sp.sort ? <input type="hidden" name="sort" value={sp.sort} /> : null}
          </form>
          <div className="space-y-6">
            {result.items.length === 0 ? (
              <div className="rounded-xl bg-bg-secondary p-12 text-center text-sm text-text-secondary border border-border">
                محصولی یافت نشد.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                {result.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 text-sm mt-4">
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={buildUrl({ page: String(p) })}
                  className={`rounded-md px-3 py-1.5 ${p === result.page ? "bg-text-primary text-bg-secondary" : "border border-border text-text-primary hover:bg-bg-secondary"}`}
                >
                  {p}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}