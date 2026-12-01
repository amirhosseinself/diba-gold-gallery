import Link from "next/link";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductFiltersForm } from "@/components/storefront/ProductFiltersForm";
import { getCatalogProducts } from "@/server/products/repository";
import { getCategories } from "@/server/categories/repository";
import {
  filterProducts,
  sortProducts,
  paginate,
  type SortOption,
} from "@/features/products/catalog";

export const instant = false;

export const metadata = {
  title: "محصولات",
  description: "مجموعه کامل طلا و جواهرات ۱۸ عیار دیبا گالری؛ انگشتر، گردنبند، گوشواره و دستبند با طراحی مدرن.",
};

type SearchParams = {
  q?: string;
  category?: string;
  min?: string;
  max?: string;
  available?: string;
  sort?: string;
  page?: string;
};

const faNumber = new Intl.NumberFormat("fa-IR");
const fieldClass =
  "w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const products = await getCatalogProducts();
  const dbCategories = await getCategories();
  const categories = dbCategories.map((category) => category.name);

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
    Object.entries(overrides).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") params.delete(key);
      else params.set(key, String(value));
    });
    return `/products?${params.toString()}`;
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="مسیر صفحه" className="text-xs text-text-secondary">
        <Link href="/" className="transition-colors duration-200 hover:text-deep-rose-gold">
          خانه
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text-primary">محصولات</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">محصولات</h1>
          <p className="mt-1 text-xs text-text-secondary">
            {faNumber.format(result.total)} محصول یافت شد
          </p>
        </div>
      </div>

      <form action="/products" method="get" role="search" className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="product-search" className="sr-only">
          جستجوی محصول
        </label>
        <input
          id="product-search"
          type="search"
          name="q"
          defaultValue={sp.q ?? ""}
          placeholder="نام محصول را جستجو کنید…"
          className={`${fieldClass} flex-1`}
        />
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center rounded-lg bg-deep-teal px-5 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
        >
          جستجو
        </button>
        {sp.q ? (
          <Link
            href={buildUrl({ q: "" })}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border px-4 text-sm text-text-primary transition-colors duration-200 hover:bg-bg-primary"
          >
            پاک کردن
          </Link>
        ) : null}
      </form>

      <ProductFiltersForm
        key={`${sp.q ?? ""}|${sp.category ?? ""}|${sp.min ?? ""}|${sp.max ?? ""}|${sp.available ?? ""}|${sp.sort ?? ""}`}
        className="flex flex-col gap-8 lg:flex-row"
      >
        <aside className="lg:w-64 lg:shrink-0">
          <details
            open
            className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
          >
            <summary className="cursor-pointer list-none text-sm font-semibold text-text-primary lg:hidden">
              فیلتر و مرتب‌سازی
            </summary>

            <div className="mt-4 space-y-5 lg:mt-0">
              <fieldset>
                <legend className="mb-2 text-xs font-semibold text-text-secondary">
                  دسته‌بندی
                </legend>
                <div className="space-y-1.5">
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold">
                    <input
                      type="radio"
                      name="category"
                      value=""
                      defaultChecked={!sp.category}
                      className="h-4 w-4 accent-deep-rose-gold"
                    />
                    همه دسته‌بندی‌ها
                  </label>
                  {categories.map((category) => (
                    <label
                      key={category}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold"
                    >
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        defaultChecked={sp.category === category}
                        className="h-4 w-4 accent-deep-rose-gold"
                      />
                      {category}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <p className="mb-2 text-xs font-semibold text-text-secondary">محدوده قیمت</p>
                <div className="grid grid-cols-2 gap-2">
                  <label htmlFor="min-price" className="sr-only">
                    حداقل قیمت
                  </label>
                  <input
                    id="min-price"
                    name="min"
                    type="number"
                    inputMode="numeric"
                    placeholder="از"
                    defaultValue={sp.min ?? ""}
                    className={fieldClass}
                  />
                  <label htmlFor="max-price" className="sr-only">
                    حداکثر قیمت
                  </label>
                  <input
                    id="max-price"
                    name="max"
                    type="number"
                    inputMode="numeric"
                    placeholder="تا"
                    defaultValue={sp.max ?? ""}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2.5 text-sm text-text-primary transition-colors duration-200 hover:bg-bg-primary">
                  <input
                    type="checkbox"
                    name="available"
                    value="1"
                    defaultChecked={sp.available === "1"}
                    className="h-4 w-4 accent-deep-rose-gold"
                  />
                  فقط کالاهای موجود
                </label>
              </div>

              <div>
                <label htmlFor="sort" className="mb-2 block text-xs font-semibold text-text-secondary">
                  مرتب‌سازی
                </label>
                <select
                  id="sort"
                  name="sort"
                  defaultValue={sp.sort ?? "recommended"}
                  className={fieldClass}
                >
                  <option value="recommended">پیشنهاد دیبا</option>
                  <option value="price-asc">ارزان‌ترین</option>
                  <option value="price-desc">گران‌ترین</option>
                  <option value="newest">جدیدترین</option>
                </select>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-deep-teal px-4 text-sm font-medium text-on-dark transition-colors duration-200 hover:bg-deep-rose-gold"
                >
                  اعمال فیلتر
                </button>
                <button
                  type="reset"
                  className="block w-full text-center text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
                >
                  پاک کردن همه فیلترها
                </button>
              </div>
            </div>
          </details>
        </aside>

        <div className="min-w-0 flex-1">
          {result.items.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center text-sm text-text-secondary">
              محصولی با این فیلترها پیدا نشد. فیلترها را تغییر دهید.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-5">
              {result.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {result.totalPages > 1 ? (
            <nav aria-label="صفحه‌بندی" className="mt-8 flex items-center justify-center gap-1.5">
              {Array.from({ length: result.totalPages }, (_, index) => index + 1).map((page) => {
                const active = page === result.page;
                return (
                  <Link
                    key={page}
                    href={buildUrl({ page: String(page) })}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm tabular-nums transition-colors duration-200 ${
                      active
                        ? "bg-deep-teal font-medium text-on-dark"
                        : "border border-border text-text-primary hover:bg-bg-primary"
                    }`}
                  >
                    {faNumber.format(page)}
                  </Link>
                );
              })}
            </nav>
          ) : null}
        </div>
      </ProductFiltersForm>
    </div>
  );
}
