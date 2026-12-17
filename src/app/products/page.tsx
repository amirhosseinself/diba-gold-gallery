import Link from "next/link";
import { redirect } from "next/navigation";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductFiltersForm } from "@/components/storefront/ProductFiltersForm";
import { getCatalogProducts } from "@/server/products/repository";
import { getCategories } from "@/server/categories/repository";
import { getCategoryHint, getMainCategories, getSubCategories } from "@/lib/categories";
import { ChevronDownIcon, GemIcon } from "@/components/ui/icons";
import {
  filterProducts,
  sortProducts,
  paginate,
  type SortOption,
} from "@/features/products/catalog";

export const instant = false;

export const metadata = {
  title: "محصولات",
  description: "مجموعه کامل طلا و جواهرات ۱۸ عیار دیبا گالری؛ ۱۴ دسته‌بندی شامل انگشتر، گردنبند، گوشواره، دستبند، بنگل، چارم، مرواریدی، گلد استایل، پیرسینگ، مردانه، تک نگین، نیم‌ست و کالکشن کودک.",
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
const chipClass =
  "inline-flex h-9 shrink-0 items-center rounded-full border px-3.5 text-xs font-medium transition-colors duration-200";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const products = await getCatalogProducts();
  await getCategories();

  const mainCategories = getMainCategories();

  // Coin products are sold via the dedicated gold-trade page.
  if (sp.category) {
    const coinMain = mainCategories.find((c) => c.slug === "coin");
    const coinSubs = coinMain ? getSubCategories(coinMain.slug) : [];
    const isCoin = sp.category === coinMain?.name || coinSubs.some((s) => s.name === sp.category);
    if (isCoin) redirect("/gold-trade");
  }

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

  const hasActiveFilters = Boolean(
    sp.q || sp.category || sp.min || sp.max || sp.available || (sp.sort && sp.sort !== "recommended")
  );
  const advancedFilterCount = [sp.min, sp.max, sp.available === "1", sp.sort && sp.sort !== "recommended"].filter(
    Boolean
  ).length;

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
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:space-y-8 sm:px-6 lg:px-8">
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

      <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
        <aside className="lg:w-64 lg:shrink-0">
          {/* ---------- Mobile: quick category chips + collapsible filters ---------- */}
          <div className="lg:hidden">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold text-text-secondary">دسته‌بندی</p>
              <span className="text-[11px] text-text-secondary tabular-nums">
                {faNumber.format(result.total)} محصول
              </span>
            </div>
            <div className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex gap-2">
                <Link
                  href={buildUrl({ category: "", page: "" })}
                  aria-current={!sp.category ? "true" : undefined}
                  className={`${chipClass} ${
                    !sp.category
                      ? "border-deep-teal bg-deep-teal text-on-dark"
                      : "border-border bg-surface text-text-primary hover:border-accent hover:text-deep-rose-gold"
                  }`}
                >
                  همه
                </Link>
                {mainCategories.map((category) => {
                  const active = sp.category === category.name;
                  const href = category.slug === "coin" ? "/gold-trade" : buildUrl({ category: category.name, page: "" });
                  return (
                    <Link
                      key={category.slug}
                      href={href}
                      aria-current={active ? "true" : undefined}
                      className={`${chipClass} ${
                        active
                          ? "border-deep-teal bg-deep-teal text-on-dark"
                          : "border-border bg-surface text-text-primary hover:border-accent hover:text-deep-rose-gold"
                      }`}
                    >
                      {category.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            <details className="group mt-3 rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-text-primary">
                <span className="inline-flex items-center gap-2">
                  فیلترهای بیشتر
                  {advancedFilterCount > 0 ? (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-deep-rose-gold px-1.5 text-[10px] font-medium text-on-dark tabular-nums">
                      {faNumber.format(advancedFilterCount)}
                    </span>
                  ) : null}
                </span>
                <ChevronDownIcon className="h-4 w-4 text-text-secondary transition-transform duration-200 group-open:rotate-180" />
              </summary>

              <form action="/products" method="get" className="mt-4 space-y-4">
                {sp.q ? <input type="hidden" name="q" value={sp.q} /> : null}
                {sp.category ? <input type="hidden" name="category" value={sp.category} /> : null}

                <div>
                  <p className="mb-2 text-xs font-semibold text-text-secondary">محدوده قیمت</p>
                  <div className="grid grid-cols-2 gap-2">
                    <label htmlFor="mobile-min-price" className="sr-only">
                      حداقل قیمت
                    </label>
                    <input
                      id="mobile-min-price"
                      name="min"
                      type="number"
                      inputMode="numeric"
                      placeholder="از"
                      defaultValue={sp.min ?? ""}
                      className={fieldClass}
                    />
                    <label htmlFor="mobile-max-price" className="sr-only">
                      حداکثر قیمت
                    </label>
                    <input
                      id="mobile-max-price"
                      name="max"
                      type="number"
                      inputMode="numeric"
                      placeholder="تا"
                      defaultValue={sp.max ?? ""}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-1 py-1 text-sm text-text-primary">
                  <input
                    type="checkbox"
                    name="available"
                    value="1"
                    defaultChecked={sp.available === "1"}
                    className="h-4 w-4 accent-deep-rose-gold"
                  />
                  فقط کالاهای موجود
                </label>

                <div>
                  <label htmlFor="mobile-sort" className="mb-2 block text-xs font-semibold text-text-secondary">
                    مرتب‌سازی
                  </label>
                  <select
                    id="mobile-sort"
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
                  <Link
                    href="/products"
                    className="block w-full text-center text-xs font-medium text-deep-rose-gold transition-colors duration-200 hover:text-text-primary"
                  >
                    پاک کردن همه فیلترها
                  </Link>
                </div>
              </form>
            </details>
          </div>

          {/* ---------- Desktop: full filter sidebar ---------- */}
          <div className="hidden lg:block">
            <ProductFiltersForm
              key={`${sp.q ?? ""}|${sp.category ?? ""}|${sp.min ?? ""}|${sp.max ?? ""}|${sp.available ?? ""}|${sp.sort ?? ""}`}
            >
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
                <div className="space-y-5">
                  <fieldset>
                    <legend className="mb-2 text-xs font-semibold text-text-secondary">
                      دسته‌بندی
                    </legend>
                    <div className="max-h-[340px] overflow-y-auto pe-1 space-y-1.5">
                      <label className="flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-2.5 text-sm text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold">
                        <input
                          type="radio"
                          name="category"
                          value=""
                          defaultChecked={!sp.category}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-deep-rose-gold"
                        />
                        <span className="font-medium leading-5">همه دسته‌بندی‌ها</span>
                      </label>
                      {mainCategories.map((category) => {
                        const subCategories = getSubCategories(category.slug);
                        const hint = getCategoryHint(category.name);
                        return (
                          <div key={category.slug} className="space-y-1">
                            <label className="flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-2.5 text-sm text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold">
                              <input
                                type="radio"
                                name="category"
                                value={category.name}
                                defaultChecked={sp.category === category.name}
                                className="mt-0.5 h-4 w-4 shrink-0 accent-deep-rose-gold"
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block font-medium leading-5">{category.name}</span>
                                {hint ? (
                                  <span className="mt-0.5 block text-[11px] leading-5 text-text-secondary line-clamp-2">
                                    {hint}
                                  </span>
                                ) : null}
                              </span>
                            </label>
                            {subCategories.length > 0 ? (
                              <div className="ms-6 space-y-1 border-s border-border/70 ps-3">
                                {subCategories.map((sub) => {
                                  const subHint = getCategoryHint(sub.name);
                                  return (
                                    <label
                                      key={sub.slug}
                                      className="flex cursor-pointer items-start gap-2.5 rounded-lg px-2 py-2 text-sm text-text-primary transition-colors duration-200 hover:bg-bg-primary hover:text-deep-rose-gold"
                                    >
                                      <input
                                        type="radio"
                                        name="category"
                                        value={sub.name}
                                        defaultChecked={sp.category === sub.name}
                                        className="mt-0.5 h-4 w-4 shrink-0 accent-deep-rose-gold"
                                      />
                                      <span className="min-w-0 flex-1">
                                        <span className="block text-[13px] font-medium leading-5">{sub.name}</span>
                                        {subHint ? (
                                          <span className="mt-0.5 block text-[11px] leading-5 text-text-secondary line-clamp-2">
                                            {subHint}
                                          </span>
                                        ) : null}
                                      </span>
                                    </label>
                                  );
                                })}
                              </div>
                            ) : null}
                          </div>
                        );
                      })}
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
              </div>
            </ProductFiltersForm>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {result.items.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface px-6 py-16 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-bg-primary text-deep-rose-gold">
                <GemIcon className="h-7 w-7" />
              </span>
              <p className="mt-4 text-sm font-medium text-text-primary">محصولی با این فیلترها پیدا نشد</p>
              <p className="mt-1 text-xs text-text-secondary">فیلترها را تغییر دهید یا همه محصولات را ببینید.</p>
              {hasActiveFilters ? (
                <Link
                  href="/products"
                  className="mt-4 inline-flex h-9 items-center justify-center rounded-lg border border-border px-4 text-xs font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold"
                >
                  پاک کردن فیلترها
                </Link>
              ) : null}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-6 xl:grid-cols-4">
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
      </div>
    </div>
  );
}
