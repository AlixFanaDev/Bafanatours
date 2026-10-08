import { Container, Skeleton } from "@/components/ui";

/**
 * Instant loading state for /trips/[slug] — mirrors the detail page shape
 * (breadcrumb, header, facts, gallery, body + sticky booking card).
 */
export default function TripLoading() {
  return (
    <Container className="py-8 sm:py-12" aria-busy="true">
      <p className="sr-only" role="status">
        Loading tour…
      </p>

      {/* ---------- breadcrumb ---------- */}
      <Skeleton className="h-3 w-64 rounded-md" />

      {/* ---------- header ---------- */}
      <div className="mt-5 flex gap-2">
        <Skeleton className="h-6 w-24 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-28 rounded-full" />
      </div>
      <Skeleton className="mt-4 h-9 w-3/4 max-w-3xl rounded-lg sm:h-12" />
      <div className="mt-4 max-w-2xl space-y-2">
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-10/12 rounded-md" />
      </div>

      {/* ---------- facts ---------- */}
      <div className="mt-7 rounded-2xl border border-border bg-surface p-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index}>
              <Skeleton className="h-3 w-16 rounded-md" />
              <Skeleton className="mt-2 h-4 w-24 rounded-md" />
            </div>
          ))}
        </div>
      </div>

      {/* ---------- gallery ---------- */}
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        <Skeleton className="col-span-full aspect-16/10 md:col-span-2 md:aspect-4/3" />
        <Skeleton className="aspect-16/10 md:aspect-4/3" />
      </div>

      {/* ---------- body + sticky booking ---------- */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-14">
        <div className="min-w-0 space-y-14">
          {/* about */}
          <section>
            <Skeleton className="h-7 w-56 rounded-md" />
            <div className="mt-4 space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-2/3 rounded-md" />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="h-4 w-full rounded-md" />
              ))}
            </div>
          </section>

          {/* itinerary */}
          <section>
            <Skeleton className="h-7 w-64 rounded-md" />
            <div className="mt-7 space-y-5">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center gap-4">
                  <Skeleton className="size-8 shrink-0 rounded-full" />
                  <Skeleton className="h-4 flex-1 rounded-md" />
                </div>
              ))}
            </div>
          </section>

          {/* included / not included */}
          <section>
            <Skeleton className="h-7 w-48 rounded-md" />
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {Array.from({ length: 2 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border bg-surface p-5"
                >
                  <Skeleton className="h-3 w-24 rounded-md" />
                  <div className="mt-3 space-y-2.5">
                    {Array.from({ length: 4 }).map((_, row) => (
                      <Skeleton key={row} className="h-4 w-full rounded-md" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* booking card */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-4 rounded-2xl border border-border bg-surface p-5">
            <Skeleton className="h-7 w-32 rounded-md" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4 rounded-md" />
          </div>
        </aside>
      </div>
    </Container>
  );
}
