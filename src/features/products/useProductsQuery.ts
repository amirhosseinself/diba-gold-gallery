"use client";

import { useQuery } from "@tanstack/react-query";
import type { Product } from "./types";

type ProductSummary = Pick<
  Product,
  "id" | "name" | "slug" | "category" | "purity" | "netWeight" | "manualPrice" | "imageUrl" | "isAvailable"
>;

type ProductsResponse = { items: ProductSummary[] };

export function useProductsQuery(params: { q?: string; category?: string; limit?: number; enabled?: boolean }) {
  const search = new URLSearchParams();
  if (params.q) search.set("q", params.q);
  if (params.category) search.set("category", params.category);
  if (params.limit) search.set("limit", String(params.limit));
  const qs = search.toString();

  return useQuery<ProductsResponse>({
    queryKey: ["products", params.q ?? "", params.category ?? "", params.limit ?? 20],
    queryFn: async () => {
      const res = await fetch(`/api/products${qs ? `?${qs}` : ""}`);
      if (!res.ok) throw new Error("Failed to load products");
      return res.json();
    },
    enabled: params.enabled ?? true,
    staleTime: 60_000,
  });
}