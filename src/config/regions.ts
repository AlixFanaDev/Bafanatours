import type { TripListItem } from "@/types/trip";

export type RegionSlug = "sahara" | "atlas" | "chefchaouen" | "coast" | "imperial";

export interface Region {
  slug: RegionSlug;
  name: string;
  shortName: string;
  description: string;
  heroImage: string;
  /** used for per-region SEO copy on the listing page */
  keywords: string[];
}

export const unsplash = (id: string, w = 1400, q = 72) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const REGIONS: Region[] = [
  {
    slug: "sahara",
    name: "Sahara Desert",
    shortName: "Sahara",
    description:
      "Sleep under the stars in Erg Chebbi, ride camels over dunes and cross the Draa valley in a 4x4.",
    heroImage: unsplash("photo-1489573280374-2e193c63726c", 1600),
    keywords: ["Merzouga desert tours", "Erg Chebbi", "Sahara camp"],
  },
  {
    slug: "atlas",
    name: "Atlas Mountains",
    shortName: "Atlas",
    description:
      "Trek Toubkal, walk terraced Berber villages and breathe thin air above the cloud line.",
    heroImage: unsplash("photo-1527528635755-d2ed9370e552", 1600),
    keywords: ["Mount Toubkal trek", "Imlil valleys", "Berber villages"],
  },
  {
    slug: "chefchaouen",
    name: "Chefchaouen",
    shortName: "Chefchaouen",
    description:
      "Wander the indigo maze of the Rif, sip mint tea on rooftop terraces and hike to the Spanish Mosque.",
    heroImage: unsplash("photo-1593350054764-2ea4054328ba", 1600),
    keywords: ["blue city", "Rif mountains", "Akchour"],
  },
  {
    slug: "coast",
    name: "Atlantic Coast",
    shortName: "Coast",
    description:
      "Surf at Taghazout, wander Essaouira's ramparts and chase argan-scented wind between dunes and ocean.",
    heroImage: unsplash("photo-1596034673118-205e8541ed89", 1600),
    keywords: ["Essaouira", "Taghazout surf", "coastal Morocco"],
  },
  {
    slug: "imperial",
    name: "Imperial Cities",
    shortName: "Cities",
    description:
      "Marrakech, Fes, Meknes and Rabat — palaces, madrasas and souks guided by people who grew up in them.",
    heroImage: unsplash("photo-1539020140153-e479b8c22e70", 1600),
    keywords: ["Marrakech medina", "Fes tannery", "kasbahs"],
  },
];

export const regionBySlug = (slug: string) =>
  REGIONS.find((region) => region.slug === slug);

export const regionLabel = (slug: string) =>
  regionBySlug(slug)?.name ?? slug.replace(/-/g, " ");

export const DURATION_BUCKETS = [
  { slug: "short", label: "1–3 days", min: 1, max: 3 },
  { slug: "week", label: "4–6 days", min: 4, max: 6 },
  { slug: "long", label: "7+ days", min: 7, max: 99 },
] as const;

export type DurationBucketSlug = (typeof DURATION_BUCKETS)[number]["slug"];

/** Trips that run in a region — home, /destinations and TripBrowser all count. */
export const tripsInRegion = (trips: Pick<TripListItem, "region">[], slug: string) =>
  trips.filter((trip) => trip.region === slug).length;
