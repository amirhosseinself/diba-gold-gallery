export default function ProductsLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8" aria-busy="true" aria-label="در حال بارگذاری محصولات">
      <div className="h-4 w-24 animate-pulse rounded bg-border/60" />
      <div className="space-y-2">
        <div className="h-8 w-32 animate-pulse rounded bg-border/60" />
        <div className="h-4 w-28 animate-pulse rounded bg-border/60" />
      </div>
      <div className="h-10 w-full animate-pulse rounded-lg bg-border/60" />
      <div className="flex flex-col gap-8 lg:flex-row">
        <div className="hidden h-96 w-64 shrink-0 animate-pulse rounded-2xl bg-border/40 lg:block" />
        <div className="grid flex-1 grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="aspect-[4/5] animate-pulse bg-border/40" />
              <div className="space-y-2.5 p-4 sm:p-5">
                <div className="h-4 w-3/4 animate-pulse rounded bg-border/60" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-border/40" />
                <div className="h-5 w-2/3 animate-pulse rounded bg-border/60" />
                <div className="h-10 w-full animate-pulse rounded-xl bg-border/40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}