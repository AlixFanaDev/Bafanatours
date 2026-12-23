/** Types shared with the FastAPI backend (backend/app/schemas). */

export interface TripImage {
  url: string;
  alt: string;
  caption?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals: string[];
  overnight: string;
}

export interface DepartureDate {
  date: string; // ISO yyyy-mm-dd
  spotsLeft: number;
}

export interface Trip {
  id: string;
  slug: string;
  title: string;
  region: string;
  summary: string;
  description: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  notIncluded: string[];
  durationDays: number;
  maxGroupSize: number;
  /** Editorial order, 1 first — drives "Featured" and the landing page. */
  featuredRank: number;
  images: TripImage[];
  tags: string[];
  departures: DepartureDate[];
  difficulty: "easy" | "moderate" | "challenging";
  createdAt: string;
}

export interface TripListItem {
  id: string;
  slug: string;
  title: string;
  region: string;
  summary: string;
  durationDays: number;
  maxGroupSize: number;
  /** Editorial order, 1 first — drives "Featured" and the landing page. */
  featuredRank: number;
  images: TripImage[];
  tags: string[];
  difficulty: Trip["difficulty"];
  nextDeparture?: string;
}

export interface PaginatedTrips {
  items: TripListItem[];
  total: number;
  page: number;
  pageSize: number;
  pages: number;
}

export type TripSort = "featured" | "duration";

export interface TripFilters {
  search?: string | null;
  region?: string | null;
  duration?: string | null; // DURATION_BUCKETS slug
  sort?: TripSort;
}
