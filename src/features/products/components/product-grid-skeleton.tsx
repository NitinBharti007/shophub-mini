export function ProductGridSkeleton() {
  return (
    <div role="status" aria-label="Loading products">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="overflow-hidden rounded-xl border bg-card motion-safe:animate-pulse"
          >
            {/* Image skeleton */}
            <div className="aspect-square bg-muted" />

            {/* Content skeleton */}
            <div className="space-y-3 p-4">
              <div className="flex justify-between">
                <div className="h-4 w-20 rounded bg-muted" />

                <div className="h-4 w-16 rounded-full bg-muted" />
              </div>

              <div className="h-5 w-4/5 rounded bg-muted" />

              <div className="space-y-2">
                <div className="h-3 w-full rounded bg-muted" />

                <div className="h-3 w-2/3 rounded bg-muted" />
              </div>

              <div className="h-7 w-24 rounded bg-muted" />

              <div className="h-11 w-full rounded-lg bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
