export default function AboutLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" aria-busy="true" aria-label="در حال بارگذاری درباره ما">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-surface">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:p-12">
          <div className="space-y-4">
            <div className="h-3 w-24 animate-pulse rounded bg-border/60" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-border/60" />
            <div className="h-4 w-full animate-pulse rounded bg-border/40" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-border/40" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-border/40" />
          </div>
          <div className="aspect-[4/3] animate-pulse rounded-3xl bg-border/40" />
        </div>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-border bg-surface p-6">
            <div className="h-10 w-10 animate-pulse rounded-xl bg-border/40" />
            <div className="mt-4 h-5 w-1/2 animate-pulse rounded bg-border/60" />
            <div className="mt-3 h-4 w-full animate-pulse rounded bg-border/40" />
            <div className="mt-2 h-4 w-4/5 animate-pulse rounded bg-border/40" />
          </div>
        ))}
      </div>
    </div>
  );
}