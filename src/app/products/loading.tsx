import { ProductCardSkeleton } from "@/components/storefront/ProductCardSkeleton";

export default function ProductsLoading() {
  return (
    <div
      className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8"
      aria-busy="true"
      aria-label="در حال بارگذاری محصولات"
    >
      <div className="h-4 w-24 animate-pulse rounded bg-border/60" />
      <div className="space-y-2">
        <div className="h-8 w-32 animate-pulse rounded bg-border/60" />
        <div className="h-4 w-28 animate-pulse rounded bg-border/60" />
      </div>
      <div className="h-10 w-full animate-pulse rounded-lg bg-border/60" />

      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="hidden h-96 w-64 shrink-0 animate-pulse rounded-2xl bg-border/40 lg:block" />

        <div className="grid flex-1 grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-6 xl:grid-cols-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
