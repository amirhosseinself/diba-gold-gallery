export default function ContactLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" aria-busy="true" aria-label="در حال بارگذاری تماس با ما">
      <div className="max-w-2xl space-y-3">
        <div className="h-3 w-20 animate-pulse rounded bg-border/60" />
        <div className="h-10 w-64 animate-pulse rounded bg-border/60" />
        <div className="h-4 w-full animate-pulse rounded bg-border/40" />
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-border bg-surface p-5">
              <div className="h-4 w-24 animate-pulse rounded bg-border/50" />
              <div className="mt-3 h-5 w-3/4 animate-pulse rounded bg-border/60" />
              <div className="mt-2 h-4 w-full animate-pulse rounded bg-border/40" />
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-4 w-20 animate-pulse rounded bg-border/50" />
                <div className="h-11 animate-pulse rounded-xl bg-border/40" />
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-4 w-20 animate-pulse rounded bg-border/50" />
            <div className="h-32 animate-pulse rounded-xl bg-border/40" />
          </div>
          <div className="mt-6 h-11 w-40 animate-pulse rounded-xl bg-border/60" />
        </div>
      </div>
    </div>
  );
}