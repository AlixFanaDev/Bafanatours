import "server-only";

import { ApiError, apiFetch, filterTrips, toListItem } from "@/lib/api";
import { MOCK_REVIEWS, MOCK_TRIPS } from "@/lib/mock/trips";
import type { PaginatedTrips, Trip, TripFilters, TripListItem } from "@/types/trip";
import type { Review } from "@/types/user";

const ISR_SECONDS = 300; // ISR revalidation window for trip listings

let backendWarned = false;

function fallbackTrips(filters: TripFilters = {}): TripListItem[] {
  return filterTrips(MOCK_TRIPS.map(toListItem), filters);
}

/**
 * All trips as list items. Calls the FastAPI backend and revalidates every
 * 5 minutes; silently falls back to the seeded fixture when the API is down
 * (first run, CI, `next build` without docker).
 */
export async function getTrips(filters: TripFilters = {}): Promise<TripListItem[]> {
  try {
    const params = new URLSearchParams();
    if (filters.search) params.set("search", filters.search);
    if (filters.region) params.set("region", filters.region);
    if (filters.sort) params.set("sort", filters.sort);
    params.set("page_size", "100");

    const data = await apiFetch<PaginatedTrips>(`/trips?${params.toString()}`, {
      next: { revalidate: ISR_SECONDS, tags: ["trips"] },
    });
    // Server-side pre-filter when the API only narrowed by `region`/`search`.
    return filterTrips(data.items, { ...filters, region: undefined, search: undefined });
  } catch (error) {
    if (!backendWarned) {
      backendWarned = true;
      console.warn(
        `[api] FastAPI unreachable (${error instanceof ApiError ? error.message : "unknown"}). ` +
          "Serving the seeded fixture dataset.",
      );
    }
    return fallbackTrips(filters);
  }
}

/** Full detail for one trip page (SSG + ISR). */
export async function getTrip(slug: string): Promise<Trip | null> {
  try {
    return await apiFetch<Trip>(`/trips/${slug}`, {
      next: { revalidate: ISR_SECONDS, tags: ["trips", `trip:${slug}`] },
    });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    if (!backendWarned) {
      backendWarned = true;
      console.warn(`[api] FastAPI unreachable — using fixture for /trips/${slug}.`);
    }
    return MOCK_TRIPS.find((trip) => trip.slug === slug) ?? null;
  }
}

/** Every slug, for generateStaticParams(). */
export async function getTripSlugs(): Promise<string[]> {
  const trips = await getTrips();
  return trips.map((trip) => trip.slug);
}

/** Reviews for a trip, fixture-backed when the API is offline. */
export async function getTripReviews(tripId: string): Promise<Review[]> {
  try {
    return await apiFetch<Review[]>(`/trips/${tripId}/reviews`, {
      next: { revalidate: ISR_SECONDS, tags: ["reviews"] },
    });
  } catch {
    return MOCK_REVIEWS.filter((review) => review.tripId === tripId);
  }
}

/** A handful of trips for the landing page. */
export async function getFeaturedTrips(limit = 3): Promise<TripListItem[]> {
  const trips = await getTrips({ sort: "rating" });
  return trips.slice(0, limit);
}
