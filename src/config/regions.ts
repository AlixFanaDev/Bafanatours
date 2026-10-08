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
      "Ride camels over the dunes of Erg Chebbi and Zagora, then sleep in a haima between the sand with drums around the campfire.",
    heroImage: unsplash("photo-1489573280374-2e193c63726c", 1600),
    keywords: ["Merzouga desert tours", "Erg Chebbi", "Zagora"],
  },
  {
    slug: "atlas",
    name: "Atlas Mountains",
    shortName: "Atlas",
    description:
      "Every desert route crosses the High Atlas by the Tizi n'Tichka pass or the Middle Atlas through Ifrane and Azrou — Berber hamlets, kasbahs and cedar forest.",
    heroImage: unsplash("photo-1527528635755-d2ed9370e552", 1600),
    keywords: ["High Atlas", "Tizi n'Tichka", "Berber villages"],
  },
  {
    slug: "chefchaouen",
    name: "Chefchaouen",
    shortName: "Chefchaouen",
    description:
      "Wander the indigo maze of the Rif, sip mint tea on rooftop terraces and walk to the Spanish Mosque above the blue city.",
    heroImage: unsplash("photo-1593350054764-2ea4054328ba", 1600),
    keywords: ["blue city", "Rif mountains", "Akchour"],
  },
  {
    slug: "coast",
    name: "Atlantic Coast",
    shortName: "Coast",
    description:
      "Sea wind and ramparts in Essaouira, argan cooperatives on the road, surf at Taghazout and fresh sardines in Agadir.",
    heroImage: unsplash("photo-1596034673118-205e8541ed89", 1600),
    keywords: ["Essaouira", "Taghazout surf", "Agadir beach"],
  },
  {
    slug: "imperial",
    name: "Imperial Cities",
    shortName: "Cities",
    description:
      "Casablanca, Rabat, Fes and Marrakech — the Hassan II Mosque, the medinas, the tanneries and the squares where the old caravan routes still end.",
    heroImage: unsplash("photo-1539020140153-e479b8c22e70", 1600),
    keywords: ["Marrakech medina", "Fes medina", "kasbahs"],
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
