export function MovieCardSkeleton() {
  return (
    <div className="min-w-0" aria-hidden="true">
      <div className="skeleton-shimmer aspect-[2/3] w-full rounded-3xl border border-white/5" />
      <div className="mt-3 space-y-2 px-1">
        <div className="skeleton-shimmer h-4 w-4/5 rounded-full" />
        <div className="skeleton-shimmer h-3 w-1/3 rounded-full" />
      </div>
    </div>
  );
}
