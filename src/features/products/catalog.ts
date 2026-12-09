import type { Product } from "./types";
import { getCategoryFamilyNames } from "@/lib/categories";

export type SortOption = "recommended" | "price-asc" | "price-desc" | "newest";

export type ProductFilters = {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  availableOnly?: boolean;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
};

export function normalizeText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\s+/g, " ");
}

export function matchesSearch(product: Product, query: string) {
  const q = normalizeText(query);
  if (!q) return true;
  const haystack = normalizeText(
    [product.name, product.category, product.purity, product.slug].join(" ")
  );
  return haystack.includes(q);
}

export function filterProducts(products: Product[], filters: ProductFilters) {
  return products.filter((product) => {
    if (!product.isPublished) return false;
    if (filters.query && !matchesSearch(product, filters.query)) return false;
    if (filters.category && !getCategoryFamilyNames(filters.category).includes(product.category)) return false;
    if (typeof filters.minPrice === "number" && product.manualPrice < filters.minPrice) return false;
    if (typeof filters.maxPrice === "number" && product.manualPrice > filters.maxPrice) return false;
    if (filters.availableOnly && !product.isAvailable) return false;
    return true;
  });
}

export function sortProducts(products: Product[], sort: SortOption = "recommended") {
  const list = [...products];
  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => a.manualPrice - b.manualPrice);
    case "price-desc":
      return list.sort((a, b) => b.manualPrice - a.manualPrice);
    case "newest":
      return list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
    default:
      return list;
  }
}

export function paginate<T>(items: T[], page = 1, pageSize = 8) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: safePage,
    pageSize,
    total,
    totalPages,
  };
}