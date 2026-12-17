"use server";

import { getCatalogProducts } from "@/server/products/repository";
import { filterProducts, paginate, sortProducts, type SortOption } from "@/features/products/catalog";
import type { Product } from "@/features/products/types";

export type ProductListFilters = {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  availableOnly?: boolean;
  sort?: SortOption;
};

export async function loadMoreProducts(input: {
  filters: ProductListFilters;
  page: number;
  pageSize: number;
}): Promise<{ items: Product[]; total: number; page: number; totalPages: number }> {
  const products = await getCatalogProducts();
  const filtered = filterProducts(products, input.filters);
  const sorted = sortProducts(filtered, input.filters.sort ?? "recommended");
  const result = paginate(sorted, input.page, input.pageSize);
  return {
    items: result.items,
    total: result.total,
    page: result.page,
    totalPages: result.totalPages,
  };
}
