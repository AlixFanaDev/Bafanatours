import { unsplash } from "@/config/regions";
import type { Trip } from "@/types/trip";

const img = (id: string, alt: string, caption?: string) => ({
  url: unsplash(id, 1600),
  alt,
  caption,
});

/**
 * Seed dataset. Mirrors `backend/app/data/mock_trips.py` exactly — the API is
 * the source of truth at runtime, this fixture only keeps the frontend
 * buildable/demo-able while the backend is offline (CI, `next build`, …).
 */
export const MOCK_TRIPS: Trip[] = [
  {
    id: "t-001",
    slug: "erg-chebbi-desert-camp",
    title: "Erg Chebbi Sahara Desert Camp",
    region: "sahara",
    summary:
      "Three days from Marrakech to the great dunes of Merzouga — kasbahs, gorges and a night under Saharan stars.",
    description:
      "Cross the High Atlas by the Tizi n'Tichka pass, wander the UNESCO kasbah of Aït Ben Haddou, then trade the tarmac for a camel caravan into Erg Chebbi. Your night is spent at a private desert camp where dinner is served around the fire and the Milky Way does the rest.",
    highlights: [
      "Sunset camel trek across the Erg Chebbi dunes",
      "Private camp with en-suite berber tents",
      "Aït Ben Haddou kasbah and Todra Gorge stop",
      "Small groups — maximum 12 travelers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Aït Ben Haddou",
        description:
          "Drive over the Tizi n'Tichka pass (2,260 m), stop for mint tea in the mountains and reach the UNESCO-listed ksar of Aït Ben Haddou by late afternoon.",
        meals: ["dinner"],
        overnight: "Kasbah guesthouse, Aït Ben Haddou",
      },
      {
        day: 2,
        title: "Gorges → camel trek → desert camp",
        description:
          "Follow the Rose Valley and the Todra Gorge, continue to Merzouga where camels wait at the dune edge. Ride into Erg Chebbi for sunset, then dinner, drums and stargazing at camp.",
        meals: ["breakfast", "dinner"],
        overnight: "Private Sahara camp, Erg Chebbi",
      },
      {
        day: 3,
        title: "Sunrise dunes → Marrakech",
        description:
          "Optional 05:30 walk to the dune ridge for sunrise, shower at the auberge and the long scenic drive back to Marrakech, arriving around 19:00.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Private 4x4 transport with AC",
      "English/French speaking driver-guide",
      "2 nights accommodation (kasbah + desert camp)",
      "Camel trek at sunset and sunrise",
      "Dinner and breakfasts as listed",
    ],
    notIncluded: ["Lunches", "Drinks", "Tips", "Travel insurance"],
    durationDays: 3,
    maxGroupSize: 12,
    rating: 4.9,
    reviewCount: 184,
    images: [
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of Erg Chebbi at sunset",
        "Erg Chebbi, Merzouga",
      ),
      img(
        "photo-1523044883946-4b4ad5c9bf45",
        "Camel caravan crossing Sahara dunes",
        "Camel caravan at golden hour",
      ),
      img(
        "photo-1592172578991-51bac865e437",
        "Desert camp tents under the stars",
        "Private camp, Erg Chebbi",
      ),
    ],
    tags: ["desert", "camp", "kasbahs", "small group"],
    departures: [
      { date: "2026-10-10", spotsLeft: 6 },
      { date: "2026-10-24", spotsLeft: 2 },
      { date: "2026-11-07", spotsLeft: 9 },
      { date: "2026-11-21", spotsLeft: 0 },
      { date: "2027-01-16", spotsLeft: 11 },
    ],
    difficulty: "easy",
    createdAt: "2025-11-02T10:00:00Z",
  },
  {
    id: "t-002",
    slug: "marrakech-sahara-grand-tour",
    title: "Marrakech to Sahara Grand Tour",
    region: "sahara",
    summary:
      "Six days through the south: Aït Ben Haddou, Dades and Todra gorges, Merzouga dunes and the Draa palm valley.",
    description:
      "The classic Moroccan south in one unhurried loop. Six days take you from Marrakech's Jemaa el-Fnaa to the Saharan edge at Merzouga, with nights in family-run kasbahs, a day walking the Todra Gorge and time to simply sit still by the pool in the Dades Valley.",
    highlights: [
      "Two full nights on the edge of the Sahara",
      "Dades and Todra gorges by 4x4",
      "Family-run kasbahs, not chain hotels",
      "Sunrise over Erg Chebbi on day 5",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Ouarzazate",
        description:
          "Tizi n'Tichka pass, Aït Ben Haddou and the road of a thousand kasbahs.",
        meals: ["dinner"],
        overnight: "Kasbah hotel, Ouarzazate",
      },
      {
        day: 2,
        title: "Valley of the Roses → Dades",
        description:
          "Skoura palm groves, the Rose Valley and evening walk in the Dades canyon.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Dades Valley",
      },
      {
        day: 3,
        title: "Todra Gorge → Erfoud",
        description:
          "300 m limestone walls at Todra, then the fossil workshops of Erfoud.",
        meals: ["breakfast", "dinner"],
        overnight: "Hotel, Erfoud",
      },
      {
        day: 4,
        title: "Merzouga → Erg Chebbi camp",
        description:
          "Music and villages of the Sahara before the camel trek and camp night.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi",
      },
      {
        day: 5,
        title: "Draa Valley → Ouarzazate",
        description: "Sunrise on the dunes, then the long palm-lined Draa valley north.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Ouarzazate",
      },
      {
        day: 6,
        title: "Return to Marrakech",
        description: "Morning at leisure, mountain road back to Marrakech for ~18:00.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "4x4 transport and driver-guide for 6 days",
      "5 nights in kasbahs, riads and desert camp",
      "Daily breakfast + 5 dinners",
      "Camel trek and desert camp experience",
      "All tolls and fuel",
    ],
    notIncluded: ["Lunches", "Entry fees", "Drinks", "Tips"],
    durationDays: 6,
    maxGroupSize: 10,
    rating: 4.8,
    reviewCount: 96,
    images: [
      img(
        "photo-1539020140153-e479b8c22e70",
        "Moroccan kasbah and palm grove",
        "Southern kasbahs",
      ),
      img(
        "photo-1535190823090-3c159ed10a97",
        "Sahara dune ridge at dawn",
        "Dawn over Erg Chebbi",
      ),
      img(
        "photo-1571406761713-615eb52fb588",
        "4x4 crossing the desert track",
        "The road to Merzouga",
      ),
      img(
        "photo-1489749798305-4fea3ae63d43",
        "Spice market in Marrakech",
        "Before departure — Marrakech souk",
      ),
    ],
    tags: ["desert", "road trip", "kasbahs", "culture"],
    departures: [
      { date: "2026-10-03", spotsLeft: 4 },
      { date: "2026-11-14", spotsLeft: 7 },
      { date: "2026-12-05", spotsLeft: 10 },
      { date: "2027-02-13", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2025-11-04T10:00:00Z",
  },
  {
    id: "t-003",
    slug: "toubkal-ascent-imlil",
    title: "Mount Toubkal Ascent from Imlil",
    region: "atlas",
    summary:
      "Four days to North Africa's highest peak (4,167 m), with mule support and Berber mountain refuges.",
    description:
      "A classic acclimatised ascent of Jebel Toubkal, the highest point in the Maghreb. Two nights in the Neltner refuge, a local guide who has summited it over a hundred times and enough time built in for the altitude to be enjoyed rather than survived.",
    highlights: [
      "Summit sunrise at 4,167 m",
      "Muleteers carry the heavy kit",
      "Refuge nights with hot tagine",
      "Acclimatisation day at 3,200 m",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Imlil → Toubkal refuge",
        description:
          "Short briefing in Marrakech, drive to Imlil and a 3-hour walk up to the refuge (3,207 m).",
        meals: ["dinner"],
        overnight: "Neltner refuge",
      },
      {
        day: 2,
        title: "Acclimatisation hike",
        description:
          "Walk to the Aremd plateau and the Tizi n'Tamatert shoulder, back for cards and early night.",
        meals: ["breakfast", "dinner"],
        overnight: "Neltner refuge",
      },
      {
        day: 3,
        title: "Summit day — Toubkal 4,167 m",
        description:
          "04:00 start, head-torch scramble to the summit ridge for sunrise, then descend to Imlil.",
        meals: ["breakfast", "dinner"],
        overnight: "Mountain guesthouse, Imlil",
      },
      {
        day: 4,
        title: "Village walk → Marrakech",
        description:
          "Morning through walnut groves and Berber terraces before the transfer back to the city.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Licensed mountain guide (IFM/BMGA)",
      "Muleteers and mules for luggage",
      "2 refuge nights + 1 guesthouse",
      "All meals on the mountain",
      "Transfers Marrakech ⇄ Imlil",
    ],
    notIncluded: [
      "Sleeping bag hire",
      "Personal insurance",
      "Drinks",
      "Guide gratuities",
    ],
    durationDays: 4,
    maxGroupSize: 8,
    rating: 4.9,
    reviewCount: 72,
    images: [
      img(
        "photo-1527528635755-d2ed9370e552",
        "Snow-dusted High Atlas ridgeline",
        "High Atlas ridgeline",
      ),
      img(
        "photo-1534003085889-5e1870403fdc",
        "Hiker above the clouds in the Atlas",
        "Above the cloud line",
      ),
      img(
        "photo-1593535988128-7214bc2cbedc",
        "Berber village below Toubkal",
        "Imlil valley",
      ),
    ],
    tags: ["trekking", "high altitude", "mountains", "small group"],
    departures: [
      { date: "2026-09-26", spotsLeft: 3 },
      { date: "2026-10-17", spotsLeft: 5 },
      { date: "2026-11-07", spotsLeft: 2 },
      { date: "2027-04-10", spotsLeft: 8 },
    ],
    difficulty: "challenging",
    createdAt: "2025-11-06T10:00:00Z",
  },
  {
    id: "t-004",
    slug: "atlas-berber-valleys",
    title: "Atlas Berber Valleys Trek",
    region: "atlas",
    summary:
      "Three gentle days of mule trails, walnut groves and village hospitality between Imlil and the Azzaden valley.",
    description:
      "No altitude records here — just the Atlas at walking pace. Trails link terraced fields and mud-brick villages, lunch is a rooftop tagine cooked by the family hosting you, and evenings end with bread baked in the village oven.",
    highlights: [
      "Village homestay with a Berber family",
      "Mules carry the picnic and bags",
      "Swimmable pools in the Azzaden valley",
      "Beginner-friendly, 6–10 km per day",
    ],
    itinerary: [
      {
        day: 1,
        title: "Imlil → Tizi Mzik",
        description:
          "Warm-up climb through apple orchards to the Tizi Mzik pass and the first panorama of Toubkal.",
        meals: ["lunch", "dinner"],
        overnight: "Family homestay, Aremd",
      },
      {
        day: 2,
        title: "Azzaden valley traverse",
        description:
          "8 km along irrigation channels, walnut groves and the weekly village market if the day lines up.",
        meals: ["breakfast", "lunch", "dinner"],
        overnight: "Mountain lodge, Azzaden",
      },
      {
        day: 3,
        title: "Descent to Imlil",
        description:
          "Morning swim in the river pools, easy descent past the mule trails to Imlil and Marrakech.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Local guide and mule support",
      "2 nights homestay / lodge",
      "All meals listed",
      "Marrakech ⇄ Imlil transfers",
      "Village entrance donation",
    ],
    notIncluded: ["Alcoholic drinks", "Tips", "Travel insurance"],
    durationDays: 3,
    maxGroupSize: 12,
    rating: 4.7,
    reviewCount: 58,
    images: [
      img(
        "photo-1588167185347-ec3803dc0f4b",
        "Terraced Berber village in the Atlas",
        "Terraces above Imlil",
      ),
      img(
        "photo-1604569251410-025ed59f126a",
        "Mule trail through the mountains",
        "The mule trail",
      ),
      img(
        "photo-1597662786834-8eea85ad4841",
        "Valley light in the High Atlas",
        "Azzaden valley light",
      ),
    ],
    tags: ["trekking", "villages", "family friendly", "slow travel"],
    departures: [
      { date: "2026-10-05", spotsLeft: 8 },
      { date: "2026-10-19", spotsLeft: 12 },
      { date: "2026-11-02", spotsLeft: 6 },
      { date: "2027-03-15", spotsLeft: 10 },
    ],
    difficulty: "moderate",
    createdAt: "2025-11-08T10:00:00Z",
  },
  {
    id: "t-005",
    slug: "chefchaouen-blue-escape",
    title: "Chefchaouen Blue City Escape",
    region: "chefchaouen",
    summary:
      "A two-day northern escape: the indigo medina, the Spanish Mosque at sunset and a Rif mountain waterfall hike.",
    description:
      "Two days in Morocco's blue city. Wander the indigo maze with a local photographer, climb to the Spanish Mosque for the best sunset terrace in the Rif, and spend the morning swimming under the Akchour falls before returning to Fes.",
    highlights: [
      "Golden-hour walk with a local photographer",
      "Sunset from the Spanish Mosque viewpoint",
      "Akchour waterfall hike and natural pool",
      "Rooftop dinner overlooking the medina",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fes → Chefchaouen medina",
        description:
          "Morning transfer over the Rif, lunch on Place Outa el-Hammam and an afternoon getting lost in the blue lanes.",
        meals: ["dinner"],
        overnight: "Riad in the medina",
      },
      {
        day: 2,
        title: "Akchour hike → sunset",
        description:
          "Morning hike to the Cascades d'Akchour (3 h round trip), afternoon at leisure and the Spanish Mosque at sunset.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Return transfer Fes ⇄ Chefchaouen",
      "1 night riad with breakfast",
      "Local guide for the medina walk",
      "Rooftop dinner on day 1",
      "Akchour national park fee",
    ],
    notIncluded: ["Lunches", "Drinks", "Tips"],
    durationDays: 2,
    maxGroupSize: 10,
    rating: 4.8,
    reviewCount: 143,
    images: [
      img(
        "photo-1593350054764-2ea4054328ba",
        "Blue painted alley in Chefchaouen",
        "The blue maze",
      ),
      img(
        "photo-1538600838042-6a0c694ffab5",
        "Chefchaouen medina doorway",
        "Doors of the medina",
      ),
      img(
        "photo-1569383746724-6f1b882b8f46",
        "Steps painted blue in Chefchaouen",
        "Rue Hassi",
      ),
    ],
    tags: ["city break", "photography", "rif", "weekend"],
    departures: [
      { date: "2026-10-09", spotsLeft: 5 },
      { date: "2026-10-23", spotsLeft: 7 },
      { date: "2026-11-13", spotsLeft: 4 },
      { date: "2027-01-22", spotsLeft: 9 },
    ],
    difficulty: "easy",
    createdAt: "2025-11-10T10:00:00Z",
  },
  {
    id: "t-006",
    slug: "essaouira-coastal-getaway",
    title: "Essaouira Coastal Getaway",
    region: "coast",
    summary:
      "Two days of sea wind, ramparts and grilled sardines in Morocco's whitewashed Atlantic town.",
    description:
      "Essaouira does one thing better than anywhere in Morocco: slow afternoons. Walk the Portuguese ramparts, browse the woodworkers' souk, eat the morning's catch on the harbour and watch the gulls work the trade winds over the blue boats.",
    highlights: [
      "Harbour-to-ramparts guided walk",
      "Fresh fish lunch at the port",
      "Gnawa music evening (Thursday–Sunday)",
      "Argan oil cooperative stop on the way",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech → Essaouira",
        description:
          "Atlantic plain via the argan cooperatives, arrival for lunch and an afternoon on the ramparts.",
        meals: ["dinner"],
        overnight: "Riad inside the medina walls",
      },
      {
        day: 2,
        title: "Medina, beach and return",
        description:
          "Guided souk walk, free afternoon on Sidi Kaouki beach or at the hammam, evening transfer back.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Return transport Marrakech ⇄ Essaouira",
      "1 night riad with breakfast",
      "Local guide for the medina walk",
      "Dinner on day 1",
    ],
    notIncluded: ["Lunches", "Water sports", "Drinks", "Tips"],
    durationDays: 2,
    maxGroupSize: 14,
    rating: 4.6,
    reviewCount: 118,
    images: [
      img(
        "photo-1596034673118-205e8541ed89",
        "Blue fishing boats in Essaouira harbour",
        "Essaouira harbour",
      ),
      img(
        "photo-1627632449807-4b43957b59be",
        "Atlantic beach at golden hour",
        "Sidi Kaouki beach",
      ),
      img(
        "photo-1621621155905-b887f3e00f38",
        "Waves on the Atlantic coast",
        "The Atlantic edge",
      ),
    ],
    tags: ["coast", "seafood", "weekend", "city break"],
    departures: [
      { date: "2026-10-16", spotsLeft: 9 },
      { date: "2026-11-06", spotsLeft: 12 },
      { date: "2026-12-18", spotsLeft: 14 },
      { date: "2027-03-05", spotsLeft: 11 },
    ],
    difficulty: "easy",
    createdAt: "2025-11-12T10:00:00Z",
  },
  {
    id: "t-007",
    slug: "taghazout-surf-slow-days",
    title: "Taghazout Surf & Slow Days",
    region: "coast",
    summary:
      "Three days of dawn surfs, cliff walks and fish tacos between Agadir and the village of Taghazout.",
    description:
      "Designed for beginners and returning intermediates: two coached surf sessions a day at Anchor Point and Panoramas, video feedback over breakfast and long afternoons in hammam or hammock. Boards, wetsuits and transfers included.",
    highlights: [
      "4 coached surf sessions with video review",
      "Boards, wetsuits and beach transfers included",
      "Cliff walk to Anchor Point at sunset",
      "Village seafood lunches and rooftop sunsets",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & first session",
        description:
          "Airport transfer, board fitting and a late-afternoon beginner session at Panoramas beach.",
        meals: ["dinner"],
        overnight: "Surf house, Taghazout",
      },
      {
        day: 2,
        title: "Dawn patrol at Anchor Point",
        description:
          "06:30 session on the right-hander, video review at breakfast, hammam or cliff walk in the afternoon.",
        meals: ["breakfast", "lunch"],
        overnight: "Surf house, Taghazout",
      },
      {
        day: 3,
        title: "Final session & departure",
        description:
          "Morning session, photos at the cap, transfer to Agadir airport by early afternoon.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "2 nights surf house with breakfast",
      "4 coached sessions + video analysis",
      "Board and wetsuit hire",
      "Airport/Agadir transfers",
      "One hammam session",
    ],
    notIncluded: ["Flights", "Lunches and dinners (except day 1)", "Travel insurance"],
    durationDays: 3,
    maxGroupSize: 8,
    rating: 4.7,
    reviewCount: 64,
    images: [
      img(
        "photo-1650634198115-ad33cbd1f7a9",
        "Surfer riding an Atlantic wave",
        "Anchor Point, Taghazout",
      ),
      img(
        "photo-1674109830287-433d9ec7f2c7",
        "Coastal cliffs above the ocean",
        "Cliff walk at sunset",
      ),
      img("photo-1621621155905-b887f3e00f38", "Atlantic swell", "Morning swell"),
    ],
    tags: ["surf", "coast", "learn to surf", "small group"],
    departures: [
      { date: "2026-09-28", spotsLeft: 2 },
      { date: "2026-10-12", spotsLeft: 4 },
      { date: "2026-11-02", spotsLeft: 6 },
      { date: "2027-03-29", spotsLeft: 8 },
    ],
    difficulty: "moderate",
    createdAt: "2025-11-14T10:00:00Z",
  },
  {
    id: "t-008",
    slug: "imperial-cities-circuit",
    title: "Imperial Cities Circuit",
    region: "imperial",
    summary:
      "Five days across Marrakech, Fes, Meknes and Rabat — palaces, madrasas and tanneries with expert local guides.",
    description:
      "Morocco's four former capitals in five well-paced days. Skip-the-line access to the Fes tanneries and Bou Inania madrasa, a storyteller in Marrakech's Jemaa el-Fnaa and the quietest hours in each monument, thanks to guides who know exactly when the tour buses leave.",
    highlights: [
      "Guides licensed in each imperial city",
      "Fes tanneries and Bou Inania madrasa",
      "Jemaa el-Fnaa at dusk with a storyteller",
      "Rabat's Hassan Tower and Kasbah des Oudayas",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech medina",
        description:
          "Bahia Palace, the dyers' souk and sunset over the Koutoubia, ending in Jemaa el-Fnaa.",
        meals: ["dinner"],
        overnight: "Riad, Marrakech",
      },
      {
        day: 2,
        title: "Marrakech → Fes",
        description:
          "Morning flight or scenic drive via Meknes, evening walk on the Bou Inania ramparts.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Fes el-Bali",
      },
      {
        day: 3,
        title: "Fes el-Bali deep dive",
        description:
          "Tanneries at opening hour, the world's oldest university and a mint tea above the potters.",
        meals: ["breakfast"],
        overnight: "Riad, Fes",
      },
      {
        day: 4,
        title: "Meknes & Volubilis",
        description:
          "Roman columns of Volubilis, the Heri es-Souani granaries and the gates of Meknes.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Rabat",
      },
      {
        day: 5,
        title: "Rabat → departure",
        description: "Hassan Tower, Kasbah des Oudayas and the train or flight onward.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Licensed guide in each city",
      "4 nights riads with breakfast",
      "All intercity transport",
      "Entry fees to monuments listed",
      "Dinner on days 1, 2 and 4",
    ],
    notIncluded: ["Flights", "Lunches", "Drinks", "Tips"],
    durationDays: 5,
    maxGroupSize: 12,
    rating: 4.7,
    reviewCount: 87,
    images: [
      img(
        "photo-1519594445471-0e5f86b3fb09",
        "Moroccan palace courtyard",
        "Bahia Palace, Marrakech",
      ),
      img(
        "photo-1564507004663-b6dfb3c824d5",
        "Ornate Moroccan architecture detail",
        "Zellige and carved cedar",
      ),
      img(
        "photo-1568241360857-e23e825c4e08",
        "Lanterns glowing in the souk",
        "Souk lanterns, Fes",
      ),
      img(
        "photo-1515386474292-47555758ef2e",
        "Marrakech rooftops at dusk",
        "Rooftops at dusk",
      ),
    ],
    tags: ["culture", "history", "cities", "guided"],
    departures: [
      { date: "2026-10-08", spotsLeft: 7 },
      { date: "2026-11-05", spotsLeft: 5 },
      { date: "2027-01-14", spotsLeft: 12 },
      { date: "2027-03-11", spotsLeft: 10 },
    ],
    difficulty: "easy",
    createdAt: "2025-11-16T10:00:00Z",
  },
];

/** Sample reviews used by the detail page while the API is offline. */
export const MOCK_REVIEWS = [
  {
    id: "r-001",
    tripId: "t-001",
    authorName: "Claire M.",
    country: "France",
    rating: 5,
    comment:
      "The camp was far from anything and absolutely perfect — dinner by the fire, then the guide pointed out constellations for an hour. Best night of the trip.",
    createdAt: "2026-06-18T18:20:00Z",
  },
  {
    id: "r-002",
    tripId: "t-001",
    authorName: "Tom & Aisha",
    country: "United Kingdom",
    rating: 5,
    comment:
      "Exactly the pace we hoped for. Two stops we'd never have found on our own, and Hassan's driving over the passes felt effortless.",
    createdAt: "2026-05-02T09:05:00Z",
  },
  {
    id: "r-003",
    tripId: "t-001",
    authorName: "Jonas K.",
    country: "Germany",
    rating: 4,
    comment:
      "Three days feel tight for the drive from Marrakech — bring a book for the road. The dunes themselves are unforgettable.",
    createdAt: "2026-04-27T14:40:00Z",
  },
  {
    id: "r-004",
    tripId: "t-003",
    authorName: "Sofia R.",
    country: "Spain",
    rating: 5,
    comment:
      "The acclimatisation day made all the difference — everyone in our group made the summit. Youssef knew every rock up there.",
    createdAt: "2026-07-11T07:30:00Z",
  },
  {
    id: "r-005",
    tripId: "t-005",
    authorName: "Marta L.",
    country: "Poland",
    rating: 5,
    comment:
      "We arrived in Chefchaouen at golden hour and the whole medina was glowing. The rooftop dinner sealed it.",
    createdAt: "2026-08-04T20:15:00Z",
  },
];
