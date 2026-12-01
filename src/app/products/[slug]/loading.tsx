export default function ProductDetailLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-busy="true" aria-label="در حال بارگذاری محصول">
      <div className="h-4 w-40 animate-pulse rounded bg-border/60" />
      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="aspect-[4/5] animate-pulse rounded-2xl bg-border/40" />
        <div className="space-y-5">
          <div className="h-3 w-20 animate-pulse rounded bg-border/40" />
          <div className="h-8 w-2/3 animate-pulse rounded bg-border/60" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-border/40" />
          <div className="h-48 animate-pulse rounded-2xl bg-border/30" />
          <div className="h-12 animate-pulse rounded-xl bg-border/40" />
        </div>
      </div>
    </div>
  );
}