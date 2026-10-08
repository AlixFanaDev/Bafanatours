"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { filterTrips } from "@/lib/api";
import { useDebounce } from "@/hooks/useDebounce";
import {
  DURATION_BUCKETS,
  REGIONS,
  tripsInRegion,
  type DurationBucketSlug,
} from "@/config/regions";
import { TripCard } from "@/components/trips/TripCard";
import { Stagger, StaggerItem, FadeIn } from "@/components/animations";
import { Button, Input, Modal, SearchIcon } from "@/components/ui";
import { cn, pluralize } from "@/lib/utils";
import type { TripListItem, TripSort } from "@/types/trip";

const SORT_OPTIONS: { value: TripSort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "rating", label: "Top rated" },
  { value: "duration", label: "Shortest first" },
];

interface TripBrowserProps {
  trips: TripListItem[];
}

/* ------------------------------------------------------------------ */
/* Controls (shared by the desktop sidebar and the mobile sheet)       */
/* ------------------------------------------------------------------ */

function RegionControls({
  region,
  setRegion,
  /** Counts faceted by every other active filter (duration, search). */
  counts,
  anywhereCount,
}: {
  region: string | null;
  setRegion: (value: string | null) => void;
  counts: Record<string, number>;
  anywhereCount: number;
}) {
  return (
    <fieldset>
      <legend className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">
        Region
      </legend>
      <div className="mt-3 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => setRegion(null)}
          aria-pressed={region === null}
          className={cn(
            "rounded-lg px-3 py-2 text-left text-sm transition-colors",
            region === null
              ? "bg-surface-2 font-medium text-text"
              : "text-muted hover:text-text",
          )}
        >
          Anywhere
          <span className="float-right text-xs text-subtle">{anywhereCount}</span>
        </button>
        {REGIONS.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setRegion(region === item.slug ? null : item.slug)}
            aria-pressed={region === item.slug}
            className={cn(
              "rounded-lg px-3 py-2 text-left text-sm transition-colors",
              region === item.slug
                ? "bg-surface-2 font-medium text-text"
                : "text-muted hover:text-text",
            )}
          >
            {item.name}
            <span className="float-right text-xs text-subtle">
              {counts[item.slug] ?? 0}
            </span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function DurationControls({
  duration,
  setDuration,
}: {
  duration: string | null;
  setDuration: (value: string | null) => void;
}) {
  return (
    <fieldset>
      <legend className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">
        Length
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {DURATION_BUCKETS.map((bucket) => (
          <button
            key={bucket.slug}
            type="button"
            onClick={() => setDuration(duration === bucket.slug ? null : bucket.slug)}
            aria-pressed={duration === bucket.slug}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              duration === bucket.slug
                ? "border-accent-ink/50 bg-accent-soft text-accent-ink"
                : "border-border text-muted hover:border-border-strong hover:text-text",
            )}
          >
            {bucket.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */

export function TripBrowser({ trips }: TripBrowserProps) {
  const [searchInput, setSearchInput] = useState("");
  const search = useDebounce(searchInput, 250);
  const [region, setRegion] = useState<string | null>(null);
  const [duration, setDuration] = useState<string | null>(null);
  const [sort, setSort] = useState<TripSort>("featured");
  const [sheetOpen, setSheetOpen] = useState(false);
  const seeded = useRef(false);

  /* Seed filters from the URL — hero search & footer links land here with
     ?region=…&duration=…&q=… (window access keeps the route static).
     The query string is an external system, so this is a legitimate
     state-sync effect. */
  useEffect(() => {
    if (seeded.current) return;
    seeded.current = true;
    const params = new URLSearchParams(window.location.search);
    const urlRegion = params.get("region");
    const urlDuration = params.get("duration");
    const urlQuery = params.get("q") ?? params.get("search");

    /* eslint-disable react-hooks/set-state-in-effect -- URL query params are external input read once post-hydration */
    if (urlRegion && REGIONS.some((r) => r.slug === urlRegion)) setRegion(urlRegion);
    if (urlDuration && DURATION_BUCKETS.some((b) => b.slug === urlDuration)) {
      setDuration(urlDuration as DurationBucketSlug);
    }
    if (urlQuery) setSearchInput(urlQuery);
    const urlSort = params.get("sort");
    if (urlSort && SORT_OPTIONS.some((option) => option.value === urlSort)) {
      setSort(urlSort as TripSort);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  /* Keep the filter state shareable via the address bar. */
  useEffect(() => {
    if (!seeded.current) return;
    const params = new URLSearchParams();
    if (region) params.set("region", region);
    if (duration) params.set("duration", duration);
    if (search.trim()) params.set("q", search.trim());
    if (sort !== "featured") params.set("sort", sort);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }, [region, duration, search, sort]);

  const results = useMemo(
    () => filterTrips(trips, { region, duration, search, sort }),
    [trips, region, duration, search, sort],
  );

  /* Region counts faceted by the *other* active filters — picking a duration
     or a search term updates the sidebar so its counts always match what a
     click would actually show. The region filter itself is excluded. */
  const regionFacet = useMemo(
    () => filterTrips(trips, { duration, search }),
    [trips, duration, search],
  );
  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of REGIONS) counts[item.slug] = tripsInRegion(regionFacet, item.slug);
    return counts;
  }, [regionFacet]);

  const activeCount = (region ? 1 : 0) + (duration ? 1 : 0);

  const clearAll = () => {
    setRegion(null);
    setDuration(null);
    setSearchInput("");
    setSort("featured");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-10">
      {/* ---------- desktop sidebar ---------- */}
      <aside className="hidden lg:block">
        <div className="sticky top-28 space-y-7 border-r border-border pr-6">
          <RegionControls
            region={region}
            setRegion={setRegion}
            counts={regionCounts}
            anywhereCount={regionFacet.length}
          />

          <DurationControls duration={duration} setDuration={setDuration} />

          {activeCount > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="text-sm text-accent-ink underline underline-offset-4 hover:text-accent-hover"
            >
              Clear all filters
            </button>
          )}
        </div>
      </aside>

      {/* ---------- results column ---------- */}
      <div className="min-w-0">
        {/* toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search dunes, gorges, villages…"
              aria-label="Search trips"
              startAdornment={<SearchIcon className="size-4" />}
              className="pr-10"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-subtle hover:text-text"
              >
                <svg
                  className="size-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="m4 4 8 8m0-8-8 8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="surface"
              size="md"
              className="lg:hidden"
              onClick={() => setSheetOpen(true)}
            >
              Filters{activeCount > 0 ? ` (${activeCount})` : ""}
            </Button>

            <label className="sr-only" htmlFor="sort-trips">
              Sort trips
            </label>
            <select
              id="sort-trips"
              value={sort}
              onChange={(event) => setSort(event.target.value as TripSort)}
              className="h-11 cursor-pointer rounded-xl border border-border bg-surface-2 px-3 text-sm text-text focus:border-accent-ink focus:outline-none"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* region chips */}
        <div className="-mx-1 mt-4 scrollbar-none flex gap-2 overflow-x-auto px-1 pb-1">
          <button
            type="button"
            onClick={() => setRegion(null)}
            aria-pressed={region === null}
            className={cn(
              "shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
              region === null
                ? "border-transparent bg-text text-canvas"
                : "border-border text-muted hover:border-border-strong hover:text-text",
            )}
          >
            All regions
          </button>
          {REGIONS.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setRegion(region === item.slug ? null : item.slug)}
              aria-pressed={region === item.slug}
              className={cn(
                "shrink-0 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
                region === item.slug
                  ? "border-transparent bg-accent text-white"
                  : "border-border text-muted hover:border-border-strong hover:text-text",
              )}
            >
              {item.shortName}
            </button>
          ))}
        </div>

        {/* count */}
        <div className="mt-5 flex items-center justify-between gap-4 border-b border-border pb-4">
          <p className="text-sm text-muted" aria-live="polite">
            <span className="font-medium text-text">{results.length}</span>{" "}
            {pluralize(results.length, "trip")} found
          </p>
          {(activeCount > 0 || search) && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-medium text-accent-ink hover:text-accent-hover"
            >
              Reset
            </button>
          )}
        </div>

        {/* results */}
        {results.length > 0 ? (
          <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((trip) => (
              <StaggerItem key={trip.id}>
                <TripCard trip={trip} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <FadeIn className="mt-8">
            <div className="rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-16 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-surface-2 text-muted">
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="m16.5 16.5 4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold">
                No trips match those filters
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
                Try another region or length — or tell us what you had in mind and
                we&apos;ll build it.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button variant="gold" size="sm" onClick={clearAll}>
                  Clear filters
                </Button>
                <Button variant="outline" size="sm" href="/contact">
                  Request a custom trip
                </Button>
              </div>
            </div>
          </FadeIn>
        )}
      </div>

      {/* ---------- mobile filters ---------- */}
      <Modal open={sheetOpen} onClose={() => setSheetOpen(false)} title="Filters">
        <div className="space-y-8">
          <RegionControls
            region={region}
            setRegion={setRegion}
            counts={regionCounts}
            anywhereCount={regionFacet.length}
          />
          <DurationControls duration={duration} setDuration={setDuration} />
        </div>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">
          <button
            type="button"
            onClick={clearAll}
            className="text-sm text-muted underline underline-offset-4 hover:text-text"
          >
            Clear all
          </button>
          <Button variant="gold" size="md" onClick={() => setSheetOpen(false)}>
            Show {pluralize(results.length, "trip")}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
