"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ProductCard } from "@/components/storefront/ProductCard";
import { ProductCardSkeleton } from "@/components/storefront/ProductCardSkeleton";
import type { Product } from "@/features/products/types";
import type { SortOption } from "@/features/products/catalog";
import { loadMoreProducts } from "@/app/products/actions";

type Filters = {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  availableOnly?: boolean;
  sort?: SortOption;
};

const faNumber = new Intl.NumberFormat("fa-IR");

export function ProductsInfiniteGrid({
  initialItems,
  total,
  totalPages,
  pageSize,
  filters,
}: {
  initialItems: Product[];
  total: number;
  totalPages: number;
  pageSize: number;
  filters: Filters;
}) {
  const [items, setItems] = useState<Product[]>(initialItems);
  const [page, setPage] = useState(1);
  const [pagesTotal, setPagesTotal] = useState(totalPages);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const canLoadMore = page < pagesTotal;

  const loadMore = () => {
    if (!canLoadMore || isPending) return;
    setError(null);
    const nextPage = page + 1;
    startTransition(async () => {
      try {
        const res = await loadMoreProducts({ filters, page: nextPage, pageSize });
        setItems((prev) => {
          const seen = new Set(prev.map((p) => p.id));
          const merged = [...prev];
          for (const item of res.items) {
            if (!seen.has(item.id)) merged.push(item);
          }
          return merged;
        });
        setPage(res.page);
        setPagesTotal(res.totalPages);
      } catch {
        setError("در بارگذاری محصولات مشکلی پیش آمد. دوباره تلاش کنید.");
      }
    });
  };

  useEffect(() => {
    if (!canLoadMore) return;
    const node = sentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) loadMore();
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canLoadMore, page, pagesTotal, isPending, filters, pageSize]);

  const shownCountLabel = useMemo(() => {
    return `${faNumber.format(Math.min(items.length, total))} از ${faNumber.format(total)}`;
  }, [items.length, total]);

  const skeletonCount = Math.min(pageSize, Math.max(0, total - items.length));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-6 xl:grid-cols-4">
        <AnimatePresence initial={false}>
          {items.map((product, index) => (
            <motion.div
              key={product.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.28, ease: "easeOut", delay: reduceMotion ? 0 : Math.min((index % pageSize) * 0.025, 0.2) }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </AnimatePresence>

        {isPending
          ? Array.from({ length: skeletonCount || Math.min(4, pageSize) }).map((_, i) => (
              <motion.div
                key={`skeleton-${i}`}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                aria-hidden="true"
              >
                <ProductCardSkeleton />
              </motion.div>
            ))
          : null}
      </div>

      <div className="flex flex-col items-center gap-3 pt-2">
        <p className="text-xs text-text-secondary tabular-nums">نمایش {shownCountLabel} محصول</p>

        {error ? <p className="text-xs text-error">{error}</p> : null}

        {canLoadMore ? (
          <>
            <button
              type="button"
              onClick={loadMore}
              disabled={isPending}
              className="inline-flex h-11 items-center justify-center rounded-xl border border-border bg-surface px-6 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-deep-rose-gold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "در حال بارگذاری..." : "نمایش محصولات بیشتر"}
            </button>
            <div ref={sentinelRef} className="h-1 w-full" aria-hidden="true" />
          </>
        ) : (
          <p className="text-xs text-text-secondary">همه محصولات نمایش داده شد.</p>
        )}
      </div>
    </div>
  );
}
