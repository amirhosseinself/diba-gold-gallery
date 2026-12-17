export function ProductCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-surface shadow-sm">
      <div className="relative aspect-[3/4] animate-pulse bg-[#ece7df]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

        <div className="absolute start-3 top-3 h-6 w-16 rounded-full bg-white/70" />
        <div className="absolute end-3 top-3 flex flex-col gap-2">
          <div className="h-10 w-10 rounded-full bg-white/75" />
          <div className="h-10 w-10 rounded-full bg-white/75" />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
          <div className="space-y-2">
            <div className="h-4 w-3/4 rounded bg-white/75" />
            <div className="h-3 w-1/2 rounded bg-white/60" />
          </div>
        </div>
      </div>
    </div>
  );
}
