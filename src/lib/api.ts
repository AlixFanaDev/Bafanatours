import { DURATION_BUCKETS, regionLabel } from "@/config/regions";
import type { Trip, TripFilters, TripListItem, TripSort } from "@/types/trip";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api/v1";

/**
 * Base URL used by apiFetch. In the browser we use the public URL (which may
 * be a relative path proxied by nginx); on the server we prefer the `API_URL`
 * env var so Server Components can reach the API through Docker's internal
 * network (e.g. http://backend:8000/api/v1).
 */
function apiBaseUrl(): string {
  if (typeof window === "undefined" && process.env.API_URL) {
    return process.env.API_URL;
  }
  return API_URL;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type FetchInit = RequestInit & { next?: { revalidate?: number; tags?: string[] } };

/** Thin typed wrapper around fetch() pointed at the FastAPI backend. */
export async function apiFetch<T>(path: string, init: FetchInit = {}): Promise<T> {
  const url = path.startsWith("http") ? path : `${apiBaseUrl()}${path}`;

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...init.headers,
      },
    });
  } catch (error) {
    // Network-level failure (backend offline) — surface as ApiError so callers
    // can fall back to the seeded fixture.
    throw new ApiError(0, error instanceof Error ? error.message : "Network error");
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new ApiError(response.status, detail || `Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

/* ------------------------------------------------------------------ */
/* Shared filtering/sorting — used by the fallback fixture AND the     */
/* client-side TripFilters so behaviour is identical either way.       */
/* ------------------------------------------------------------------ */

export function toListItem(trip: Trip): TripListItem {
  const next = trip.departures.find(
    (d) => new Date(d.date) >= new Date(new Date().toDateString()),
  );
  return {
    id: trip.id,
    slug: trip.slug,
    title: trip.title,
    region: trip.region,
    summary: trip.summary,
    durationDays: trip.durationDays,
    maxGroupSize: trip.maxGroupSize,
    rating: trip.rating,
    reviewCount: trip.reviewCount,
    images: trip.images,
    tags: trip.tags,
    difficulty: trip.difficulty,
    nextDeparture: next?.date,
  };
}

/** Everything a search token may match for one trip — order-insensitive. */
function searchHaystack(trip: TripListItem): string {
  return (
    [trip.title, trip.summary, trip.region, regionLabel(trip.region), trip.tags.join(" ")]
      .join(" ")
      .toLowerCase()
      // "4×4" in titles should also match a typed "4x4".
      .replace(/×/g, "x")
  );
}

export function filterTrips(
  trips: TripListItem[],
  filters: TripFilters = {},
): TripListItem[] {
  /* Every word must appear somewhere in the trip (any order), so
     "fes merzouga" matches "Fes to Merzouga" instead of being a phrase match. */
  const tokens = filters.search
    ?.trim()
    .toLowerCase()
    .split(/\s+/)
    .map((token) => token.replace(/×/g, "x"))
    .filter(Boolean);

  let result = trips.filter((trip) => {
    if (filters.region && trip.region !== filters.region) return false;

    if (filters.duration) {
      const bucket = DURATION_BUCKETS.find((b) => b.slug === filters.duration);
      if (bucket && (trip.durationDays < bucket.min || trip.durationDays > bucket.max)) {
        return false;
      }
    }

    if (tokens?.length) {
      const haystack = searchHaystack(trip);
      if (!tokens.every((token) => haystack.includes(token))) return false;
    }

    return true;
  });

  result = sortTrips(result, filters.sort ?? "featured");
  return result;
}

function sortTrips(trips: TripListItem[], sort: TripSort): TripListItem[] {
  const sorted = [...trips];
  switch (sort) {
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "duration":
      return sorted.sort((a, b) => a.durationDays - b.durationDays);
    case "featured":
    default:
      return sorted.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
  }
}
