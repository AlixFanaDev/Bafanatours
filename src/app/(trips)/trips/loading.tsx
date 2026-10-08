import { Container, Skeleton, SkeletonGrid } from "@/components/ui";

/**
 * Instant loading state for /trips — mirrors the real page (header, sidebar
 * filters, toolbar, chips, count bar, results grid) so the swap is seamless.
 */
export default function TripsLoading() {
  return (
    <Container className="py-10 sm:py-14" aria-busy="true">
      <p className="sr-only" role="status">
        Loading tours…
      </p>

      {/* ---------- header ---------- */}
      <header className="max-w-2xl">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="mt-3 h-8 w-2/3 rounded-lg sm:h-10" />
        <div className="mt-4 space-y-2">
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-11/12 rounded-md" />
        </div>
      </header>

      {/* ---------- sidebar + results ---------- */}
      <div className="mt-8 grid gap-8 sm:mt-10 lg:grid-cols-[240px_1fr] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-7 border-r border-border pr-6">
            <div>
              <Skeleton className="h-3 w-16" />
              <div className="mt-3 space-y-1">
                {Array.from({ length: 6 }).map((_, index) => (
                  <Skeleton key={index} className="h-8 w-full rounded-lg" />
                ))}
              </div>
            </div>
            <div>
              <Skeleton className="h-3 w-14" />
              <div className="mt-3 flex flex-wrap gap-2">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton key={index} className="h-7 w-20 rounded-full" />
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          {/* toolbar: search + filters button + sort */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Skeleton className="h-11 flex-1" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-11 w-24" />
              <Skeleton className="h-11 w-28" />
            </div>
          </div>

          {/* region chips */}
          <div className="-mx-1 mt-4 flex gap-2 overflow-hidden px-1 pb-1">
            {Array.from({ length: 7 }).map((_, index) => (
              <Skeleton key={index} className="h-8 w-24 shrink-0 rounded-full" />
            ))}
          </div>

          {/* count bar */}
          <div className="mt-5 border-b border-border pb-4">
            <Skeleton className="h-4 w-32 rounded-md" />
          </div>

          {/* results */}
          <SkeletonGrid className="mt-6" count={9} />
        </div>
      </div>
    </Container>
  );
}
