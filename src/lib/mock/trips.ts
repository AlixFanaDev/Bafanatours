import { unsplash } from "@/config/regions";
import type { Trip } from "@/types/trip";

const img = (id: string, alt: string, caption?: string) => ({
  url: unsplash(id, 1600),
  alt,
  caption,
});

/**
 * Seed dataset — the five tours Bafanatours actually ran, rebuilt from the
 * archived site content (`bafanatours full content.md`): two routes from
 * Marrakech, one from Fes, one from Casablanca, all ending in the Sahara.
 */
export const MOCK_TRIPS: Trip[] = [
  {
    id: "t-001",
    slug: "zagora-desert-2-days",
    title: "2 Days to Zagora Desert",
    region: "sahara",
    summary:
      "2 day, 1 night tour from Marrakech to the Zagora desert — camel trek and a night in nomad tents in the Sahara.",
    description:
      "Two days from Marrakech to the sands of Zagora. We cross the High Atlas by the Tizi n'Tichka pass, stop at the UNESCO-listed kasbah of Ait Benhaddou, follow the Draa Valley and its six successive palm groves, then ride camels into the dunes for dinner with drum music in the middle of the Sahara and a night in nomad tents.",
    highlights: [
      "Tizi n'Tichka pass and impressive High Atlas landscapes",
      "Ait Benhaddou Kasbah — UNESCO World Heritage Site since 1987",
      "The Draa Valley palm groves and the former caravan route of the Sahara traders",
      "Camel caravan into the dunes at Zagora",
      "Dinner with Berber drum music and a night in nomad tents",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – Atlas Mountains – Draa Valley – Zagora",
        description:
          'In our company we start the 2 day trip from Marrakech to Zagora in the morning, on the 1st day we will pick-up you from the riad, hotel or the bus station in Marrakech and cross the High Atlas mountains and Tizi n\'Tichka pass, we will have time to stop and enjoy impressive landscapes and Berber hamlets, and we will get the chance to visit the universal Heritage Site of Ait Benhaddou Kasbah as it has been named by UNESCO in 1987. After lunch you will travel to the south and cross the second pass which is Tizi N\'Tnifift at 1710m and Ait Saoun village, the former route of caravans for Sahara traders coming from "Tombouktou", you will reach the first administrative centre called "Agdez Village" that marks the source of Draa Valley with it\'s 6 successive palm groves stating (Mezguita palmary, Fezouata...) and Kasbahs, on our arrival to Zagora will be toward the 16.00 we go to ride the camels who are waiting to take us on an adventure in the sahara, when we arrive at the camp dinner with drums music in the middle of the Sahara, we will spend the night in nomad tents.',
        meals: ["lunch", "dinner"],
        overnight: "Nomad tents, Sahara camp near Zagora",
      },
      {
        day: 2,
        title: "Zagora – Ouarzazate – Ait Ben Haddou – Atlas Mountains – Marrakech",
        description:
          "On the 2nd day we will wake up early morning to watch the sunrise in desert, then after breakfast and shower, we go back by camels and then diriving back to Marrakech making stops to enjoy the beautiful views and take tea pleasently. We arrive in the afternoon to Marrakech.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up and drop-off at your riad, hotel or bus station in Marrakech",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "Camel trek to the camp and back at sunrise",
      "Night in nomad tents at the desert camp",
      "Dinner at the camp with Berber drum music",
    ],
    notIncluded: ["Lunches", "Drinks", "Tips", "Travel insurance"],
    durationDays: 2,
    maxGroupSize: 8,
    rating: 4.7,
    reviewCount: 86,
    images: [
      img(
        "photo-1535190823090-3c159ed10a97",
        "Sunrise over the Sahara dunes near Zagora",
        "Sunrise in the Sahara",
      ),
      img(
        "photo-1539020140153-e479b8c22e70",
        "Kasbah and palm grove in the Draa Valley",
        "Draa Valley kasbahs",
      ),
      img(
        "photo-1523044883946-4b4ad5c9bf45",
        "Camel caravan crossing the dunes",
        "Camels waiting to take us on an adventure",
      ),
    ],
    tags: ["desert", "Zagora", "camel trek", "from Marrakech", "weekend"],
    departures: [
      { date: "2026-10-17", spotsLeft: 4 },
      { date: "2026-10-31", spotsLeft: 8 },
      { date: "2026-11-14", spotsLeft: 6 },
      { date: "2026-12-05", spotsLeft: 8 },
      { date: "2027-01-16", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-05T10:00:00Z",
  },
  {
    id: "t-002",
    slug: "marrakech-to-fes-3-days",
    title: "3 Days — Marrakech to Fes Tour",
    region: "sahara",
    summary:
      "3-day desert tour from Marrakech to Fes via the Sahara — Ait Ben Haddou, Dades and Todra gorges and a night in Erg Chebbi.",
    description:
      "The classic link between Morocco's two imperial cities, through the desert. Three days take you from Marrakech over the Tizi n'Tichka pass to the UNESCO kasbah of Ait Ben Haddou and the Hollywood of Africa, along the Valley of the Roses to Dades and Todra, then into the Sahara at Merzouga for a camel trek and a night under the stars before crossing the Middle Atlas to Fes.",
    highlights: [
      "Kasbah Ait Benhaddou and Ouarzazate — the Hollywood of Africa",
      "Todra Gorges — one of the most spectacular canyons in the world",
      "Camel trek into Erg Chebbi and a night at the desert camp",
      "Ziz Valley, Midelt and the cedar forest of Azrou",
      "Drop-off in the legendary city of Fes",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – High Atlas – Ait Ben Haddou – Ouarzazate – Skoura – Dades",
        description:
          "The beginning of our Marrakech to Fes desert tour will be around 08:00 from Marrakech crossing The Atlas Mountains to Dades Gorges via Tizi n'Tichka pass throughout the Atlas Mountains. After 4 hours driving in the mountains, we will get to the impressive landscapes and Berber villages, we will have a stop to visit The Heritage Site of Kasbah Ait Benhaddou. Those old Kasbahs have been used old Caravan routes and its a very important destination for international filmmakers for more than 50 films was also one of the most important fortress strongholds on the old Salt Road where caravans brought slaves, gold, ivory, salt, and silk from sub-Saharan countries to Marrakech and beyond. After Ait Ben Haddou we will continue to Ouarzazate (Hollywood of Africa) since it's has been as well a very famous city for filmmakers, Gladiator, The Mummy and other films were shot here. After Ouarzazate, we will continue driving to Dades Gorges, trough Mgouna, Skoura and serval Berber villages around the valley.",
        meals: ["dinner"],
        overnight: "Hotel, Dades Valley",
      },
      {
        day: 2,
        title: "Dades Gorges – Todra Gorges – Jorf – Erfoud – Merzouga",
        description:
          "After the breakfast and taking shower, we will start the 2nd on our adventure going from Dades to the Erg Chebbi Sahara desert. Many different Berber villages are scattered along the way, we'll pass through Tenghir, Tinjdad, Jorf and we will have stop and walk on Todra Gorges (One of the most spectacular canyons in the world). After Todra gorges we will continue to Erfoud in which we'll feel the beginning of the Saharan oasis and villages, then we continue driving to Merzouga desert, after having a rest we will go to ride the camels who will take us on a desert adventure into the sand dunes. We will spend the night in at the desert camp ( Nomad Berber tents ) with drums music in the middle of the Sahara, this is a great opportunity to take amazing pictures of the sunset and sunrise over the sand dunes. Dinner, Berber music at the camp.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi (nomad Berber tents)",
      },
      {
        day: 3,
        title: "Merzouga – Rissani – Ziz Valley – Azrou – Ifrane – Fes",
        description:
          "Our guide at the camp will wake you up early in the morning to watch the sunrise then we will ride the camels back to Merzouga, after taking shower and breakfast we'll start our tour to Fes. We will have some stops on the road to enjoy having tea or some pictures at Ziz Valley before passing through the Middle Atlas mountains. We will stop by a Midelt where we'll have lunch. Medilt is a very impressive mountain city at 1488m of altitude, situated down the Jbel Ayachi (3737 m). In the afternoon we'll continue to the legendary city of Fes by stopping in Ifrane and Azrou (Cedar Forest).",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up in Marrakech and drop-off in Fes",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "2 nights accommodation (hotel in Dades + desert camp in Erg Chebbi)",
      "Camel trek into the dunes at sunset and sunrise",
      "Dinner at the camp with Berber drum music",
      "Breakfasts as per the itinerary",
    ],
    notIncluded: ["Lunches", "Drinks", "Tips", "Travel insurance"],
    durationDays: 3,
    maxGroupSize: 8,
    rating: 4.8,
    reviewCount: 112,
    images: [
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of Erg Chebbi at sunset",
        "Erg Chebbi, Merzouga",
      ),
      img(
        "photo-1539020140153-e479b8c22e70",
        "Moroccan kasbah and palm grove",
        "Kasbahs on the old Salt Road",
      ),
      img(
        "photo-1592172578991-51bac865e437",
        "Desert camp tents under the stars",
        "The camp, Erg Chebbi",
      ),
      img(
        "photo-1489749798305-4fea3ae63d43",
        "Spice market in a Moroccan souk",
        "Before departure — Marrakech",
      ),
    ],
    tags: ["desert", "from Marrakech", "gorges", "kasbahs", "Erg Chebbi"],
    departures: [
      { date: "2026-10-16", spotsLeft: 5 },
      { date: "2026-10-30", spotsLeft: 2 },
      { date: "2026-11-13", spotsLeft: 7 },
      { date: "2026-11-27", spotsLeft: 8 },
      { date: "2027-01-15", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-04T10:00:00Z",
  },
  {
    id: "t-003",
    slug: "marrakech-to-merzouga-3-days",
    title: "3 Days Marrakech to Merzouga",
    region: "sahara",
    summary:
      "3-day desert tour from Marrakech to Merzouga and the Erg Chebbi dunes — kasbahs, gorges, camel trek and two nights on the way.",
    description:
      "Three days from Marrakech to the great dunes of Merzouga. We cross the High Atlas and the Tizi n'Tichka pass, visit the UNESCO kasbah of Ait Ben Haddou and the film studios of Ouarzazate, follow the Roses Valley and Dades to the Todra Gorges, then ride camels over the highest dunes of Erg Chebbi for sunset, sandboarding and a night of Berber drums around the campfire.",
    highlights: [
      "Ait Ben Haddou, a UNESCO World Heritage site",
      "Atlas Studios and Taourirt Kasbah in Ouarzazate — Hollywood of Africa",
      "Sunset camel ride across the highest dunes of Erg Chebbi",
      "Sandboarding on the dunes and Berber drums around the campfire",
      "A night under the stars, free time to walk to the nearest dunes",
    ],
    itinerary: [
      {
        day: 1,
        title:
          "Marrakech – Atlas Mountains – Ait Ben Haddou – Ouarzazate – Roses & Dades Valley",
        description:
          "We will pick you up from Marrakech in the morning then start the 3-day tour from Marrakech to Merzouga desert crossing the High Atlas Mountains, Tizi-n-Tichka passing through few Kasbahs and the traditional Atlas Berber villages, continuing driving on the Mountains, after few hours on the Atlas Mountains we will get to Kasbah Ait Ben Haddou, a UNESCO World Heritage site. We will have some walk visiting and have lunch near the Kasbah, then we continue driving to the Hollywood of Africa (Ouarzazate) where you will visit the atlas studios and Taourirt Kasbah where a lot of films where shot (Ex: Lawrence of Arabia, Game of Thrones...etc.). After those visits, we will continue to Skoura, Roses Valley and then to Dades where we will spend the night.",
        meals: ["dinner"],
        overnight: "Hotel, Dades Valley",
      },
      {
        day: 2,
        title: "Dades – Todra Gorges – El Jorf – Erfoud – Merzouga",
        description:
          "After having breakfast and taking shower at the hotel, we will start the 2nd day of our journey to the Sahara desert. Oasis, Valleys and old Berber villages are waiting for us to visit along the way. Our first stop today will be on a panoramic view of the Dades Valley before continuing to Todra Gorges, where you'll have time to walk through one of the most spectacular canyons in the world. We will continue driving to Tenhir, Tinjdad, Jorf having lunch on a Berber Villages before continuing to Erfoud where we the beginning of the Saharan Berber Villages and desert Oasis. We will continue our journey Merzouga, after few minutes driving from Erfoud you'll start seeing the highest sand dunes of Erg Chebbi. We will get to a hotel in Merzouga where you will leave some of your luggage and take only the necessary for the night in small bags. Our desert adventure starts by riding camels crossing the sand dunes. You will stop in dunes for sunset, a great opportunity to take magical photos of the sunset over the dunes. when we get to the desert camp, you'll have time to walk to one of the highest sand dunes for the Sandboarding. We will have dinner, Berber Drums music around a fire camp and you'll have free time to walk to te nearest dunes to watch the stars.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi",
      },
      {
        day: 3,
        title: "Merzouga – Alnif – N'kob – Agdz – High Atlas Mountains – Marrakech",
        description:
          "Our guides at the camp will wake you up early in the morning to watch the sunrise in the dunes before riding the camels back to Merzouga. After the breakfast and showering in the Desert Hotel, we will start the last day of our 3-day tour backing to Marrakech, today you'll have only a few stops because it takes almost 10 hours driving back to Marrakech passing through different desert areas and also few Berber villages (Ex: Alnif, Nkob, Agdz...etc). We will arrive in Ouarzazate around the noon, have lunch there and we will continue driving to Marrakech on the same road through the High Atlas Mountains.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up and drop-off at your riad or hotel in Marrakech",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "2 nights accommodation (hotel in Dades + desert camp in Erg Chebbi)",
      "Camel trek across the dunes at sunset and sunrise",
      "Dinner at the camp with Berber drum music",
      "Breakfasts as per the itinerary",
    ],
    notIncluded: ["Lunches", "Drinks", "Tips", "Travel insurance"],
    durationDays: 3,
    maxGroupSize: 8,
    rating: 4.9,
    reviewCount: 184,
    images: [
      img(
        "photo-1523044883946-4b4ad5c9bf45",
        "Camel caravan crossing the Sahara dunes",
        "Camel caravan at golden hour",
      ),
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of Erg Chebbi at sunset",
        "Sunset over Erg Chebbi",
      ),
      img(
        "photo-1592172578991-51bac865e437",
        "Desert camp tents under the stars",
        "The camp, Erg Chebbi",
      ),
      img(
        "photo-1571406761713-615eb52fb588",
        "4x4 crossing the desert track",
        "The road to Merzouga",
      ),
    ],
    tags: ["desert", "from Marrakech", "Erg Chebbi", "camel trek", "sandboarding"],
    departures: [
      { date: "2026-10-14", spotsLeft: 6 },
      { date: "2026-10-28", spotsLeft: 3 },
      { date: "2026-11-11", spotsLeft: 8 },
      { date: "2026-11-25", spotsLeft: 5 },
      { date: "2027-01-13", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-03T10:00:00Z",
  },
  {
    id: "t-004",
    slug: "fes-to-merzouga-3-days",
    title: "3 Days — Fes to Merzouga Desert",
    region: "sahara",
    summary:
      "3-day desert tour from Fes to Merzouga via the Middle Atlas — cedar forest, Todra Gorges and a night in the Erg Chebbi dunes.",
    description:
      "Three days from Fes to the Sahara. We head south through Ifrane, the cedar forest of Azrou and the Ziz Valley, walk the Todra Gorges, pass the fossil workshops of Erfoud and ride camels into the Erg Chebbi dunes for sunset, Berber music around the campfire and sunrise over the sand before returning to Fes by the Middle Atlas.",
    highlights: [
      'Ifrane — the "Switzerland of Morocco" — and the cedar forest of Azrou',
      "Barbary macaques in the Middle Atlas cedar forest",
      "Walk through the Todra Gorges before reaching Erfoud",
      "Camel trek into the Erg Chebbi dunes with sunset photography stop",
      "Sunrise over the dunes before the return to Fes",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fes – Ifrane – Azrou – Middle Atlas Mountains – Todra Gorges",
        description:
          'After breakfast in Fes, departure towards the south, crossing Ifrane (the "Switzerland of Morocco") and the cedar forest of Azrou, where Barbary macaques can be observed. Continue through the Middle Atlas Mountains, passing through Midelt and the Ziz Valley, arriving at Todra Gorges for an overnight stay.',
        meals: ["dinner"],
        overnight: "Hotel, Todra Gorges",
      },
      {
        day: 2,
        title: "Todra Gorges – Erfoud – Merzouga (camel trek & night in the desert)",
        description:
          "After breakfast, walk through Todra Gorges before driving to Erfoud, known for its fossil workshops. Continue to Merzouga, where the camel trek begins into the Erg Chebbi dunes. Stop for sunset photography, then arrive at the desert camp for dinner, Berber music around the campfire, and an overnight stay in nomad tents.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi (nomad tents)",
      },
      {
        day: 3,
        title: "Merzouga – Ziz Valley – Fes",
        description:
          "Wake early for sunrise over the dunes, then ride camels back to Merzouga. After breakfast and shower, begin the return journey to Fes, stopping at the Ziz Valley for panoramic views, passing through Midelt and the cedar forest, arriving in Fes in the evening.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up in Fes and drop-off at your riad or hotel in Fes",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "2 nights accommodation (hotel in Todra + desert camp in Erg Chebbi)",
      "Camel trek into the dunes at sunset and sunrise",
      "Dinner at the camp with Berber drum music",
      "Breakfasts as per the itinerary",
    ],
    notIncluded: ["Lunches", "Drinks", "Tips", "Travel insurance"],
    durationDays: 3,
    maxGroupSize: 8,
    rating: 4.8,
    reviewCount: 97,
    images: [
      img(
        "photo-1535190823090-3c159ed10a97",
        "Sahara dune ridge at dawn",
        "Dawn over Erg Chebbi",
      ),
      img(
        "photo-1593535988128-7214bc2cbedc",
        "Village in the Middle Atlas mountains",
        "The Middle Atlas",
      ),
      img(
        "photo-1592172578991-51bac865e437",
        "Desert camp tents under the stars",
        "Nomad tents, Erg Chebbi",
      ),
    ],
    tags: ["desert", "from Fes", "Middle Atlas", "Erg Chebbi", "gorges"],
    departures: [
      { date: "2026-10-18", spotsLeft: 4 },
      { date: "2026-11-01", spotsLeft: 6 },
      { date: "2026-11-15", spotsLeft: 8 },
      { date: "2026-12-06", spotsLeft: 7 },
      { date: "2027-01-17", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-02T10:00:00Z",
  },
  {
    id: "t-005",
    slug: "casablanca-imperial-cities-4-days",
    title: "4 Days — Casablanca & Imperial Cities",
    region: "imperial",
    summary:
      "4-day tour from Casablanca covering the imperial cities — Rabat and Fes — and the Sahara at Merzouga, finishing in Marrakech.",
    description:
      "Four days from Casablanca through Morocco's imperial cities and into the desert. We visit the Hassan II Mosque, the Hassan Tower and the Kasbah of the Udayas in Rabat, explore the Fes medina with a local guide, cross the Middle Atlas to Merzouga for a camel trek into Erg Chebbi, then come back through the Todra Gorges, Dades Valley and Ait Ben Haddou to Marrakech.",
    highlights: [
      "Hassan II Mosque in Casablanca and the monuments of Rabat",
      "The Fes medina explored with a local guide",
      "Camel trek into the Erg Chebbi dunes and a night at the camp",
      "Todra Gorges and the Dades Valley",
      "Kasbah Ait Ben Haddou (UNESCO) and the Tizi n'Tichka pass to Marrakech",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Casablanca – Rabat – Fes",
        description:
          "Arrival at Casablanca Mohammed V Airport. Visit the Hassan II Mosque, then drive to Rabat to see the Hassan Tower and the Kasbah of the Udayas. Continue to Fes for an overnight stay in a riad.",
        meals: ["dinner"],
        overnight: "Riad, Fes",
      },
      {
        day: 2,
        title: "Fes – Ifrane – Azrou – Midelt – Merzouga",
        description:
          "After breakfast, explore the Fes medina with a local guide, then depart towards Merzouga via Ifrane, Azrou, and the Middle Atlas. Arrive in Merzouga for a camel trek into the Erg Chebbi dunes and an overnight stay at a desert camp.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi",
      },
      {
        day: 3,
        title: "Merzouga – Todra Gorges – Dades Valley – Ouarzazate",
        description:
          "Enjoy sunrise over the dunes, then depart towards Ouarzazate, passing through Todra Gorges and the Dades Valley. Overnight in a hotel in Ouarzazate.",
        meals: ["breakfast", "dinner"],
        overnight: "Hotel, Ouarzazate",
      },
      {
        day: 4,
        title: "Ouarzazate – Ait Ben Haddou – Marrakech – Casablanca",
        description:
          "Visit the Atlas Studios and Kasbah Ait Ben Haddou (UNESCO World Heritage Site), then cross the High Atlas via Tizi n'Tichka pass to Marrakech. Drop-off at Casablanca Airport or a hotel in Marrakech.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Arrival transfer at Casablanca Mohammed V Airport",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "3 nights accommodation (riads and hotels + desert camp)",
      "Local guide for the Fes medina visit",
      "Camel trek into the Erg Chebbi dunes",
      "Breakfasts and dinners as per the itinerary",
    ],
    notIncluded: ["Lunches", "Monument entry fees", "Drinks", "Tips", "Travel insurance"],
    durationDays: 4,
    maxGroupSize: 8,
    rating: 4.7,
    reviewCount: 74,
    images: [
      img(
        "photo-1519594445471-0e5f86b3fb09",
        "Ornate courtyard of a Moroccan palace",
        "Imperial city architecture",
      ),
      img(
        "photo-1568241360857-e23e825c4e08",
        "Lanterns glowing in the souk",
        "Souk lanterns, Fes",
      ),
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of Erg Chebbi",
        "The Sahara on day 2",
      ),
      img(
        "photo-1515386474292-47555758ef2e",
        "Moroccan rooftops at dusk",
        "Rooftops at dusk",
      ),
    ],
    tags: ["imperial cities", "from Casablanca", "desert", "culture", "medinas"],
    departures: [
      { date: "2026-10-22", spotsLeft: 6 },
      { date: "2026-11-05", spotsLeft: 8 },
      { date: "2026-11-19", spotsLeft: 4 },
      { date: "2026-12-10", spotsLeft: 8 },
      { date: "2027-01-21", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-01T10:00:00Z",
  },
  {
    id: "t-006",
    slug: "merzouga-4x4-excursion-1-day",
    title: "1 Day — Merzouga 4×4 Desert Excursion",
    region: "sahara",
    summary:
      "Full-day 4×4 excursion from Merzouga — the Gnawa village of Khamlia, the flamingos of Dayet Srij, the M'ifis mines and sunset on the Erg Chebbi dunes.",
    description:
      "A full day around Merzouga in a 4x4 prepared for the desert, with air conditioning. We drive to Dayet Srij, the seasonal lake that fills after the rain and attracts flamingos and migratory birds, then to Khamlia, home of the Gnawa people and their spiritual music, and to the abandoned lead mines of M'ifis from the French colonial period. We share sweet mint tea with a nomad family in their tent, cross the palm groves of Hassi Labied and finish on the highest dunes of Erg Chebbi for sunset photography and sandboarding.",
    highlights: [
      "Dayet Srij — flamingos and migratory birds after the rain",
      "Khamlia village and the Gnawa music of its people",
      "M'ifis mines — abandoned lead and mineral workings",
      "Mint tea with a Berber nomad family in their tent",
      "Sunset and sandboarding on the Erg Chebbi dunes",
    ],
    itinerary: [
      {
        day: 1,
        title: "Merzouga – Dayet Srij – Khamlia – M'ifis – Hassi Labied – Erg Chebbi",
        description:
          "We pick you up at your hotel or riad in Merzouga and start with the seasonal lake of Dayet Srij, where flamingos gather after the rains. We continue to Khamlia, the Gnawa village 6 km south of Merzouga, where a small group performs with qraqeb, drums and the guembri — then to the M'ifis mines and a nomad family tent for sweet mint tea. After crossing the palm groves of Hassi Labied we drive out to the dunes of Erg Chebbi for sunset, sandboarding on the highest sand, and we return you to Merzouga in the evening.",
        meals: ["lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up and drop-off at your hotel in Merzouga",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "Lunch in a Berber family house",
      "Mint tea with a nomad family",
      "Sunset stop and sandboarding on the Erg Chebbi dunes",
    ],
    notIncluded: ["Drinks", "Tips", "Camel ride (can be added)", "Travel insurance"],
    durationDays: 1,
    maxGroupSize: 6,
    rating: 4.9,
    reviewCount: 64,
    images: [
      img(
        "photo-1571406761713-615eb52fb588",
        "4x4 crossing the desert track near Merzouga",
        "The road to the dunes",
      ),
      img(
        "photo-1535190823090-3c159ed10a97",
        "Sunrise light on the Erg Chebbi dunes",
        "Erg Chebbi",
      ),
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of the Sahara",
        "Sunset on the dunes",
      ),
    ],
    tags: ["desert", "4x4", "day trip", "from Merzouga", "Gnawa"],
    departures: [
      { date: "2026-10-12", spotsLeft: 4 },
      { date: "2026-10-13", spotsLeft: 6 },
      { date: "2026-10-14", spotsLeft: 2 },
      { date: "2026-10-15", spotsLeft: 6 },
      { date: "2026-10-16", spotsLeft: 5 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-17T10:00:00Z",
  },
  {
    id: "t-007",
    slug: "marrakech-city-tour-1-day",
    title: "1 Day — Marrakech Imperial City Tour",
    region: "imperial",
    summary:
      "One day in Marrakech with a local guide — the Bahia Palace, the Saadian Tombs, the medina souks and Jemaa el-Fna at dusk.",
    description:
      "A single day to get the measure of Marrakech. In the morning we visit the Bahia Palace and the Saadian Tombs with a licensed local guide, then lose ourselves in the souks — spices, leather, the dyers' quarter and the carpenters' square. After lunch in a riad the afternoon is free for the hammam or the Majorelle Garden, and we meet again at dusk for the carnivalesque street-theatre of Djemaa el-Fna, with its storytellers, musicians and food stalls.",
    highlights: [
      "Bahia Palace and the Saadian Tombs with a licensed guide",
      "The medina souks — spices, leather, dyers and lantern makers",
      "Afternoon free for the hammam or the Majorelle Garden",
      "Djemaa el-Fna at dusk — storytellers, musicians and food stalls",
      "Sunset over the Koutoubia from a rooftop café",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – Bahia Palace – souks – Djemaa el-Fna",
        description:
          "Pick-up at your riad at 09:00. We start with the Bahia Palace and the Saadian Tombs, then walk the medina with our guide: the spice square, the leather tanneries and the dyers' souk, with time to bargain in the lantern and carpet lanes. After lunch in a riad the afternoon is yours — hammam, Majorelle Garden or a mint tea on a rooftop. At dusk we meet for the sunset over the Koutoubia and the square of Djemaa el-Fna, where the food stalls open as the storytellers take their seats. We return you to your riad in the evening.",
        meals: ["lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up and drop-off at your riad or hotel in Marrakech",
      "Licensed local guide for the medina walk",
      "Entry fees to the Bahia Palace and the Saadian Tombs",
      "Lunch in a traditional riad",
      "Mint tea on a rooftop above Djemaa el-Fna",
    ],
    notIncluded: [
      "Drinks",
      "Tips",
      "Hammam and Majorelle Garden entry",
      "Travel insurance",
    ],
    durationDays: 1,
    maxGroupSize: 10,
    rating: 4.8,
    reviewCount: 132,
    images: [
      img(
        "photo-1519594445471-0e5f86b3fb09",
        "Ornate courtyard of a Moroccan palace",
        "Bahia Palace, Marrakech",
      ),
      img(
        "photo-1489749798305-4fea3ae63d43",
        "Spice stalls in the medina souk",
        "The souks",
      ),
      img(
        "photo-1515386474292-47555758ef2e",
        "Marrakech rooftops at dusk",
        "Rooftops above Jemaa el-Fna",
      ),
    ],
    tags: ["city break", "culture", "guided", "day trip", "from Marrakech"],
    departures: [
      { date: "2026-10-12", spotsLeft: 6 },
      { date: "2026-10-13", spotsLeft: 3 },
      { date: "2026-10-14", spotsLeft: 10 },
      { date: "2026-10-15", spotsLeft: 8 },
      { date: "2026-10-16", spotsLeft: 0 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-16T10:00:00Z",
  },
  {
    id: "t-008",
    slug: "marrakech-atlas-ait-ben-haddou-2-days",
    title: "2 Days — Marrakech, Atlas & Ait Ben Haddou",
    region: "atlas",
    summary:
      "2 day trip from Marrakech over the Tizi n'Tichka pass to the UNESCO kasbah of Ait Ben Haddou and the film studios of Ouarzazate.",
    description:
      "Two days to the south of Marrakech. We cross the High Atlas by the Tizi n'Tichka pass, stopping among Berber hamlets and impressive landscapes, to visit the UNESCO-listed ksar of Ait Ben Haddou — more than 50 films have been shot in and around these old kasbahs. In Ouarzazate, the Hollywood of Africa, we visit the Atlas Studios and the Taourirt Kasbah, where Lawrence of Arabia and Game of Thrones were filmed. The second day returns through the palm groves of Skoura and the Valley of the Roses.",
    highlights: [
      "Tizi n'Tichka pass and the High Atlas Berber hamlets",
      "Ait Ben Haddou — UNESCO World Heritage Site since 1987",
      "Atlas Studios and Taourirt Kasbah in Ouarzazate",
      "The Hollywood of Africa — Gladiator, The Mummy, Game of Thrones",
      "Skoura palm groves and the Valley of the Roses",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – Tizi n'Tichka – Ait Ben Haddou – Ouarzazate",
        description:
          "We pick you up from your riad around 08:00 and climb the Tizi n'Tichka pass through the High Atlas, stopping for photos among the Berber villages and the old kasbahs of the route. On arrival we visit the ksar of Ait Ben Haddou, the universal Heritage Site named by UNESCO in 1987, with time for lunch near the kasbah. In the afternoon we continue to Ouarzazate to visit the Atlas Studios and the Taourirt Kasbah, where a long list of films and series was shot. Night in a kasbah hotel in Ouarzazate.",
        meals: ["lunch", "dinner"],
        overnight: "Kasbah hotel, Ouarzazate",
      },
      {
        day: 2,
        title: "Ouarzazate – Skoura – Valley of the Roses – Marrakech",
        description:
          "After breakfast we drive to Skoura and its palm grove, then along the Valley of the Roses, where the damask roses are harvested each spring between Kelaat M'Gouna and Bou Thrar. We stop for tea and photos among the kasbahs of the valley before climbing back over the Tizi n'Tichka pass and descending to Marrakech, arriving in the late afternoon.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up and drop-off at your riad or hotel in Marrakech",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "1 night in a kasbah hotel in Ouarzazate with dinner and breakfast",
      "Entry to the Atlas Studios and Taourirt Kasbah",
      "Lunch on day 1",
    ],
    notIncluded: ["Lunch on day 2", "Drinks", "Tips", "Travel insurance"],
    durationDays: 2,
    maxGroupSize: 8,
    rating: 4.7,
    reviewCount: 71,
    images: [
      img(
        "photo-1539020140153-e479b8c22e70",
        "Moroccan kasbah and palm grove",
        "Kasbahs of the south",
      ),
      img(
        "photo-1527528635755-d2ed9370e552",
        "Snow-dusted High Atlas ridgeline",
        "The High Atlas",
      ),
      img(
        "photo-1604569251410-025ed59f126a",
        "Mountain trail in the Atlas",
        "Tizi n'Tichka pass",
      ),
    ],
    tags: ["kasbahs", "from Marrakech", "mountains", "UNESCO", "weekend"],
    departures: [
      { date: "2026-10-15", spotsLeft: 5 },
      { date: "2026-10-22", spotsLeft: 8 },
      { date: "2026-10-29", spotsLeft: 3 },
      { date: "2026-11-05", spotsLeft: 8 },
      { date: "2026-11-19", spotsLeft: 6 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "t-009",
    slug: "fes-to-chefchaouen-2-days",
    title: "2 Days — Fes to Chefchaouen",
    region: "chefchaouen",
    summary:
      "2 day trip from Fes to the blue city — the indigo medina, the Spanish Mosque at sunset and the Akchour waterfalls in the Rif.",
    description:
      "Two days in Morocco's blue city. We drive from Fes across the Rif mountains to Chefchaouen, then spend the afternoon getting lost in the indigo lanes of the medina. The second day takes us to the Cascades d'Akchour and its natural pool for a morning hike before the transfer back to Fes — with, time permitting, the sunset terrace of the Spanish Mosque on the way.",
    highlights: [
      "The blue lanes of the Chefchaouen medina",
      "Rooftop dinner overlooking the Rif",
      "Morning hike to the Cascades d'Akchour and its natural pool",
      "Sunset from the Spanish Mosque viewpoint",
      "Return transfer over the Rif mountains to Fes",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fes – Rif Mountains – Chefchaouen medina",
        description:
          "Morning departure from Fes, crossing the Rif mountains on the winding road to Chefchaouen (about 3.5 hours) with stops for photos and mint tea. After lunch in the medina we spend the afternoon walking the indigo lanes — Rue Hassi, the Ras El Maa waterfall and the dyers' terraces — before dinner on a rooftop over the old quarter. Night in a riad inside the medina.",
        meals: ["dinner"],
        overnight: "Riad, Chefchaouen",
      },
      {
        day: 2,
        title: "Akchour waterfalls – Chefchaouen – Fes",
        description:
          "Early breakfast and a transfer to Akchour, in the Talassemtane national park, for a walk of about three hours round trip to the Cascades d'Akchour and the natural pool beneath them — a swim if the season allows. After lunch we return to Chefchaouen for a last hour in the blue lanes and the viewpoints above the town, then drive back over the Rif to Fes, arriving in the evening.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Return transfer Fes ⇄ Chefchaouen in a private vehicle",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "1 night in a riad with dinner and breakfast",
      "Local guide for the medina walk",
      "Akchour national park entry fee",
      "Lunch on day 2",
    ],
    notIncluded: ["Lunch on day 1", "Drinks", "Tips", "Travel insurance"],
    durationDays: 2,
    maxGroupSize: 10,
    rating: 4.8,
    reviewCount: 95,
    images: [
      img(
        "photo-1593350054764-2ea4054328ba",
        "Blue painted alley in Chefchaouen",
        "The blue maze",
      ),
      img(
        "photo-1569383746724-6f1b882b8f46",
        "Steps painted blue in Chefchaouen",
        "Rue Hassi",
      ),
      img(
        "photo-1538600838042-6a0c694ffab5",
        "Chefchaouen medina doorway",
        "Doors of the medina",
      ),
    ],
    tags: ["blue city", "from Fes", "rif", "hiking", "weekend"],
    departures: [
      { date: "2026-10-16", spotsLeft: 7 },
      { date: "2026-10-23", spotsLeft: 4 },
      { date: "2026-10-30", spotsLeft: 10 },
      { date: "2026-11-06", spotsLeft: 6 },
      { date: "2026-11-13", spotsLeft: 0 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-14T10:00:00Z",
  },
  {
    id: "t-010",
    slug: "essaouira-coastal-escape-2-days",
    title: "2 Days — Essaouira Coastal Escape",
    region: "coast",
    summary:
      "2 days of sea wind, ramparts and grilled sardines in Essaouira — from Marrakech via the argan cooperatives.",
    description:
      "Essaouira does one thing better than anywhere in Morocco: slow afternoons. We cross the plain from Marrakech, stopping at a women's argan cooperative, and arrive for a lunch of the morning's catch on the harbour. The afternoon is for the Portuguese ramparts, the woodworkers' souk and the blue boats of the port — with a second morning to swim at Sidi Kaouki or simply sit still before the drive back.",
    highlights: [
      "Argan oil cooperative stop on the road from Marrakech",
      "Fresh fish lunch on the harbour",
      "Guided walk from the ramparts to the woodworkers' souk",
      "Morning on Sidi Kaouki beach or in the hammam",
      "Gnawa music in the medina (Thursday–Sunday)",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – argan cooperatives – Essaouira",
        description:
          "Morning departure from Marrakech across the Haouz plain towards the Atlantic (about 2.5 hours), with a stop at a women's argan cooperative to see how the oil is pressed. We arrive in time for lunch of grilled sardines and prawns on the harbour, then walk the Portuguese ramparts and the Skala de la Ville with our guide, browse the thuya wood souks and end the afternoon in the blue fishing port. Dinner in the medina and night in a riad inside the walls.",
        meals: ["dinner"],
        overnight: "Riad, Essaouira medina",
      },
      {
        day: 2,
        title: "Essaouira – Sidi Kaouki – Marrakech",
        description:
          "A slow morning: a walk or a horse/buggy ride on Sidi Kaouki beach south of town, a swim, or an hour in the hammam — lunch of fish by the sea. In the afternoon we meet again for the transfer back across the plain to Marrakech, arriving in the early evening.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Return transport Marrakech ⇄ Essaouira",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "1 night in a riad with dinner and breakfast",
      "Local guide for the ramparts and souk walk",
      "Argan cooperative stop",
      "Lunch on day 2",
    ],
    notIncluded: ["Lunch on day 1", "Drinks", "Water sports", "Tips", "Travel insurance"],
    durationDays: 2,
    maxGroupSize: 10,
    rating: 4.7,
    reviewCount: 108,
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
    tags: ["coast", "seafood", "from Marrakech", "weekend", "slow travel"],
    departures: [
      { date: "2026-10-16", spotsLeft: 9 },
      { date: "2026-10-23", spotsLeft: 5 },
      { date: "2026-10-30", spotsLeft: 10 },
      { date: "2026-11-13", spotsLeft: 7 },
      { date: "2026-11-27", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-13T10:00:00Z",
  },
  {
    id: "t-011",
    slug: "atlantic-coast-3-days",
    title: "3 Days — Atlantic Coast: Essaouira, Taghazout & Agadir",
    region: "coast",
    summary:
      "3 days on the Atlantic — Essaouira's ramparts, the surf village of Taghazout and the beaches of Agadir, finishing in Marrakech.",
    description:
      "Three days following the Moroccan Atlantic. We start in Essaouira with its ramparts and harbour, drive the coast road south to Taghazout — Anchor Point, the cliff walk and the surf cafés of the village — and finish in Agadir with its beach and the Souk El Had market before turning inland to Marrakech. Argan cooperatives, fresh fish and trade wind the whole way.",
    highlights: [
      "The ramparts and fishing port of Essaouira",
      "Cliff walk to Anchor Point in Taghazout",
      "Beach time and surf culture between Agadir and Taghazout",
      "Souk El Had market and fresh sardines in Agadir",
      "Argan cooperative stop on the road back to Marrakech",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – argan road – Essaouira",
        description:
          "Morning drive across the Haouz plain to the coast (2.5 hours) with a stop at an argan women's cooperative. Lunch of grilled fish on the Essaouira harbour, then an afternoon on the Portuguese ramparts, in the Skala and the thuya wood souks of the medina. Dinner in the old town and night in a riad inside the walls.",
        meals: ["dinner"],
        overnight: "Riad, Essaouira",
      },
      {
        day: 2,
        title: "Essaouira – Sidi Kaouki – Taghazout",
        description:
          "After breakfast we follow the coast road south: Sidi Kaouki beach for a walk or a swim, then the surf village of Taghazout, with its coffee terraces above Anchor Point and the cliff path to the point itself. Free afternoon for a first surf lesson or simply to watch the swell. Dinner in the village and night in a surf guesthouse.",
        meals: ["breakfast", "dinner"],
        overnight: "Guesthouse, Taghazout",
      },
      {
        day: 3,
        title: "Taghazout – Agadir – Marrakech",
        description:
          "Morning in Agadir: the long beach, the fishing port or the Souk El Had market, and a last lunch of fresh sardines by the sea. In the afternoon we turn inland and cross back over the mountains to Marrakech, arriving in the early evening.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Private transport for 3 days with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "1 night riad in Essaouira and 1 night guesthouse in Taghazout",
      "Dinners and breakfasts as per the itinerary",
      "Argan cooperative stop",
      "Lunch on day 3",
    ],
    notIncluded: ["Lunches on days 1 and 2", "Surf lessons", "Drinks", "Tips"],
    durationDays: 3,
    maxGroupSize: 10,
    rating: 4.6,
    reviewCount: 74,
    images: [
      img(
        "photo-1621621155905-b887f3e00f38",
        "Waves breaking on the Atlantic",
        "The surf at Taghazout",
      ),
      img(
        "photo-1596034673118-205e8541ed89",
        "Blue fishing boats in Essaouira",
        "Essaouira port",
      ),
      img("photo-1627632449807-4b43957b59be", "Beach at golden hour", "Agadir beach"),
    ],
    tags: ["coast", "surf", "seafood", "from Marrakech", "road trip"],
    departures: [
      { date: "2026-10-21", spotsLeft: 6 },
      { date: "2026-11-04", spotsLeft: 10 },
      { date: "2026-11-18", spotsLeft: 4 },
      { date: "2026-12-02", spotsLeft: 9 },
      { date: "2027-01-13", spotsLeft: 10 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-12T10:00:00Z",
  },
  {
    id: "t-012",
    slug: "chefchaouen-rif-3-days",
    title: "3 Days — Chefchaouen, Akchour & Volubilis",
    region: "chefchaouen",
    summary:
      "3 days from Tangier through the Rif — the blue medina, the Akchour waterfalls, the Roman ruins of Volubilis and Meknes, ending in Fes.",
    description:
      "A northern loop that ends in Fes. Two nights in Chefchaouen to walk the blue lanes at the quiet hours and hike to the Cascades d'Akchour, then a morning at the Roman columns of Volubilis and the gates of Meknes before arriving in the medina of Fes — arriving travelers get to see the Rif and the imperial cities in one journey.",
    highlights: [
      "Two nights in the blue city of Chefchaouen",
      "Hike to the Cascades d'Akchour and its natural pool",
      "Sunset from the Spanish Mosque viewpoint",
      "Roman mosaics at Volubilis and Bab Mansour in Meknes",
      "Arrival in Fes in the evening",
    ],
    itinerary: [
      {
        day: 1,
        title: "Tangier – Chefchaouen medina",
        description:
          "Pick-up at Tangier airport or port and a drive south across the Rif mountains to Chefchaouen (about 2.5 hours), with stops for mint tea in the mountain villages. After lunch we walk the indigo lanes of the medina with a local guide — Ras El Maa, the dye terraces and the artisan quarter — and end the day with dinner on a terrace above the old town. Night in a riad.",
        meals: ["dinner"],
        overnight: "Riad, Chefchaouen",
      },
      {
        day: 2,
        title: "Akchour waterfalls & the Rif",
        description:
          "After breakfast we drive into the Talassemtane national park for a walk of about three hours round trip to the Cascades d'Akchour and the natural pool beneath them, swimming if the season allows. A picnic lunch in the pines, then the afternoon free in Chefchaouen — the hammam, the craft shops, or up to the Spanish Mosque for the best sunset terrace in the Rif.",
        meals: ["breakfast", "lunch"],
        overnight: "Riad, Chefchaouen",
      },
      {
        day: 3,
        title: "Chefchaouen – Volubilis – Meknes – Fes",
        description:
          "Breakfast and departure south to the Roman ruins of Volubilis, where the mosaics of the ancient city are still in place, then to Meknes for the Bab Mansour gate, the Heri es-Souani granaries and the medina. After lunch we continue to Fes, arriving in the evening.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Private transport from Tangier to Fes",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "2 nights in a riad with breakfasts and dinners",
      "Local guide in Chefchaouen",
      "Entry fees to Volubilis and Akchour national park",
      "Lunches on days 2 and 3",
    ],
    notIncluded: ["Lunch on day 1", "Drinks", "Tips", "Travel insurance"],
    durationDays: 3,
    maxGroupSize: 10,
    rating: 4.7,
    reviewCount: 62,
    images: [
      img(
        "photo-1569383746724-6f1b882b8f46",
        "Steps painted blue in Chefchaouen",
        "Rue Hassi, Chefchaouen",
      ),
      img(
        "photo-1593350054764-2ea4054328ba",
        "Blue alley in Chefchaouen",
        "The blue city",
      ),
      img(
        "photo-1515386474292-47555758ef2e",
        "Moroccan rooftops at dusk",
        "Rooftops over the medina",
      ),
    ],
    tags: ["blue city", "from Tangier", "rif", "history", "ruins"],
    departures: [
      { date: "2026-10-19", spotsLeft: 5 },
      { date: "2026-11-02", spotsLeft: 8 },
      { date: "2026-11-16", spotsLeft: 3 },
      { date: "2026-11-30", spotsLeft: 10 },
      { date: "2027-01-11", spotsLeft: 10 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-11T10:00:00Z",
  },
  {
    id: "t-013",
    slug: "atlas-berber-valleys-4-days",
    title: "4 Days — Atlas Berber Valleys Trek",
    region: "atlas",
    summary:
      "Four days of mule trails, walnut groves and family guesthouses between Imlil and the Azzaden valley, under Toubkal.",
    description:
      "The Atlas at walking pace, without altitude records. Trails link terraced fields and mud-brick villages around Imlil and the Azzaden valley, lunch is a rooftop tagine cooked by the family hosting you, and evenings end with bread baked in the village oven. Mules carry the bags, the views of Toubkal stay with you, and every night is spent in a family guesthouse.",
    highlights: [
      "Family guesthouse nights in Aremd and the Azzaden valley",
      "Mules carry the luggage and the picnic",
      "First panorama of Toubkal from the Tizi Mzik pass",
      "8–10 km a day — beginner friendly",
      "Swimmable pools in the Azzaden valley",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – Imlil – Tizi Mzik – Aremd",
        description:
          "Drive from Marrakech to Imlil (about 90 minutes) where the mules and muleteers are waiting. A warm-up climb through apple orchards to the Tizi Mzik pass for the first panorama of Toubkal, then down into the valley to Aremd for a rooftop tagine dinner and a night in a family guesthouse.",
        meals: ["lunch", "dinner"],
        overnight: "Family guesthouse, Aremd",
      },
      {
        day: 2,
        title: "Azzaden valley traverse",
        description:
          "About 8 km along the irrigation channels and walnut groves of the Azzaden valley, with a stop in the weekly village market if the day lines up. Swimmable pools in the river for those who want them, lunch under the fruit trees, and the afternoon free before dinner and the night in a mountain lodge.",
        meals: ["breakfast", "lunch", "dinner"],
        overnight: "Mountain lodge, Azzaden",
      },
      {
        day: 3,
        title: "Azzaden – Tizi n'Tamatert – Imlil",
        description:
          "A ridge walk over the Tizi n'Tamatert with views down the Mizane valley and across to the summit of Toubkal, then a long descent through the mule trails to Imlil. Evening mint tea with the family that hosts us and dinner in the village.",
        meals: ["breakfast", "lunch", "dinner"],
        overnight: "Mountain guesthouse, Imlil",
      },
      {
        day: 4,
        title: "Village walk – Marrakech",
        description:
          "A last morning through the walnut groves and the Berber terraces, a visit to the village oven and the communal bread, then the transfer back to Marrakech, arriving in the mid-afternoon.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Local mountain guide and mule support",
      "Mules carry luggage and picnic",
      "3 nights guesthouse and lodge with all meals listed",
      "Marrakech ⇄ Imlil transfers",
      "Village entrance donation",
    ],
    notIncluded: ["Alcoholic drinks", "Tips", "Travel insurance", "Sleeping bag hire"],
    durationDays: 4,
    maxGroupSize: 8,
    rating: 4.8,
    reviewCount: 57,
    difficulty: "moderate",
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
    tags: ["trekking", "villages", "from Marrakech", "family friendly", "slow travel"],
    departures: [
      { date: "2026-10-18", spotsLeft: 6 },
      { date: "2026-10-25", spotsLeft: 8 },
      { date: "2026-11-08", spotsLeft: 4 },
      { date: "2026-11-22", spotsLeft: 8 },
      { date: "2027-03-14", spotsLeft: 8 },
    ],
    createdAt: "2026-01-10T10:00:00Z",
  },
  {
    id: "t-014",
    slug: "fes-to-marrakech-4-days",
    title: "4 Days — Fes to Marrakech via the Sahara",
    region: "sahara",
    summary:
      "4-day desert tour from Fes to Marrakech through the Middle Atlas, the Todra Gorges and a night in the Erg Chebbi dunes.",
    description:
      "The crossing that links Morocco's two great cities by the desert. From Fes we descend through Ifrane and the cedar forest of Azrou, follow the gorges of the Ziz Valley to Tinghir and the canyons of Todra, then cross the Sahara at Merzouga for a camel trek and a night in a nomad camp. The way back runs along the Draa Valley and over the Tizi n'Tichka, with a final visit to Ait Ben Haddou before Marrakech.",
    highlights: [
      "Ifrane and the cedar forest of Azrou with its Barbary macaques",
      "The gorges of the Ziz Valley and the canyons of Todra",
      "Camel trek into Erg Chebbi and a night in a nomad camp",
      "The Draa Valley palm groves via N'kob and Agdz",
      "Ait Ben Haddou and the Tizi n'Tichka pass into Marrakech",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fes – Ifrane – Azrou – Ziz Valley – Tinghir",
        description:
          'After breakfast we head south through Ifrane, the "Switzerland of Morocco", and the cedar forest of Azrou, where the Barbary macaques live. We stop for lunch in Midelt, then follow the gorges of the Ziz Valley south to Tinghir, with time for a walk among the palm groves before dinner and the night in a hotel.',
        meals: ["dinner"],
        overnight: "Hotel, Tinghir",
      },
      {
        day: 2,
        title: "Tinghir – Todra Gorges – Erfoud – Merzouga",
        description:
          "This morning we walk into the Todra Gorges, where the canyon walls rise 300 m on each side — one of the most spectacular canyons in the world. We continue to Erfoud, at the beginning of the Saharan oasis, for a stop in the fossil workshops, then on to Merzouga to leave the luggage at the hotel. The camels are waiting: we ride into the dunes for sunset and spend the night at the desert camp with Berber drums under the stars.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi (nomad tents)",
      },
      {
        day: 3,
        title: "Merzouga – Rissani – N'kob – Draa Valley – Ouarzazate",
        description:
          "Sunrise over the dunes, the camels back to Merzouga, breakfast and shower at the hotel. We then drive north-west through Rissani and the long palm groves of the Draa Valley, with stops among the kasbahs of N'kob and Agdz, arriving in Ouarzazate in the late afternoon.",
        meals: ["breakfast", "dinner"],
        overnight: "Hotel, Ouarzazate",
      },
      {
        day: 4,
        title: "Ouarzazate – Ait Ben Haddou – Tizi n'Tichka – Marrakech",
        description:
          "After breakfast we visit the kasbah of Ait Ben Haddou — more than 50 films have been shot here — and the film studios of Ouarzazate, then climb the Tizi n'Tichka pass and descend to Marrakech, arriving in the early evening.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up in Fes and drop-off at your riad in Marrakech",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "3 nights accommodation (hotels + desert camp in Erg Chebbi)",
      "Camel trek into the dunes at sunset and sunrise",
      "Dinner at the camp with Berber drum music",
      "Breakfasts as per the itinerary",
    ],
    notIncluded: ["Lunches", "Monument entry fees", "Drinks", "Tips", "Travel insurance"],
    durationDays: 4,
    maxGroupSize: 8,
    rating: 4.8,
    reviewCount: 93,
    images: [
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of Erg Chebbi",
        "Erg Chebbi on day 2",
      ),
      img(
        "photo-1593535988128-7214bc2cbedc",
        "Village in the Middle Atlas",
        "The Middle Atlas",
      ),
      img(
        "photo-1592172578991-51bac865e437",
        "Desert camp tents under the stars",
        "The camp, Erg Chebbi",
      ),
      img(
        "photo-1539020140153-e479b8c22e70",
        "Kasbah in the Draa Valley",
        "The Draa Valley",
      ),
    ],
    tags: ["desert", "from Fes", "gorges", "Draa Valley", "one way"],
    departures: [
      { date: "2026-10-20", spotsLeft: 4 },
      { date: "2026-11-03", spotsLeft: 7 },
      { date: "2026-11-17", spotsLeft: 2 },
      { date: "2026-12-01", spotsLeft: 8 },
      { date: "2027-01-19", spotsLeft: 8 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-09T10:00:00Z",
  },
  {
    id: "t-015",
    slug: "imperial-cities-6-days",
    title: "6 Days — Imperial Cities Circuit",
    region: "imperial",
    summary:
      "6 days across Marrakech, Fes, Meknes and Rabat — palaces, madrasas, tanneries and Roman ruins with a licensed guide in each city.",
    description:
      "Morocco's old capitals at an unhurried pace, with no desert this time — just the cities. Two nights in each of Marrakech and Fes with licensed guides, a day among the Roman columns of Volubilis and the gates of Meknes, and a final morning on the Hassan Tower and the Kasbah of the Udayas in Rabat before departing from Casablanca.",
    highlights: [
      "Licensed guide in each imperial city",
      "Bahia Palace, Saadian Tombs and the souks of Marrakech",
      "Fes el-Bali — the tanneries and the world's oldest university",
      "Roman Volubilis and the Bab Mansour gate of Meknes",
      "Rabat's Hassan Tower and Kasbah of the Udayas",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Marrakech",
        description:
          "Transfer from Marrakech airport to your riad in the medina, then an afternoon walk with our guide: the Bahia Palace, the Saadian Tombs and the spice square. Dinner in Jemaa el-Fna as the food stalls open, and sunset over the Koutoubia from a rooftop.",
        meals: ["dinner"],
        overnight: "Riad, Marrakech",
      },
      {
        day: 2,
        title: "Marrakech medina deep dive",
        description:
          "A morning in the souks with a licensed guide — the dyers' quarter, the carpenters' square, the leather tanneries — and a visit to the Ben Youssef madrasa. The afternoon is free for the hammam, the Majorelle Garden or a mint tea above the rooftops, and the evening ends with dinner on a terrace over the square.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Marrakech",
      },
      {
        day: 3,
        title: "Marrakech → Fes",
        description:
          "The morning train from Marrakech to Fes (about 7 hours) through the plains and the Middle Atlas — or a flight if you prefer. On arrival we walk to the Bab Boujloud gate for the evening light over the medina, and dinner in a traditional fondouk.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Fes el-Bali",
      },
      {
        day: 4,
        title: "Fes el-Bali with a local guide",
        description:
          "A full day in the largest car-free medina in the world: the Chouara tanneries at opening hour, the Bou Inania madrasa, the qarawiyyin — the oldest functioning university — and a mint tea above the potters' quarter, with time to get lost in the souks between.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Fes",
      },
      {
        day: 5,
        title: "Meknes & Volubilis → Rabat",
        description:
          "Morning drive to the Roman ruins of Volubilis, where the mosaics are still in place, then to Meknes for the Bab Mansour gate, the Heri es-Souani granaries and the medina. After lunch we continue to Rabat for the night.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Rabat",
      },
      {
        day: 6,
        title: "Rabat → departure",
        description:
          "A final morning at the Hassan Tower and the Kasbah of the Udayas, with time for the Kasbah's blue-and-white lanes and the Mohammed VI museum. After lunch the transfer takes you to Casablanca airport or the train station for your onward journey.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Licensed guide in each imperial city",
      "5 nights in riads and hotels with breakfast",
      "Intercity transport (train Marrakech → Fes + private car)",
      "Entry fees to monuments and ruins listed",
      "Dinners on days 1, 2, 3, 4 and 5",
      "Airport transfers on arrival and departure",
    ],
    notIncluded: ["Flights", "Lunches", "Drinks", "Tips", "Travel insurance"],
    durationDays: 6,
    maxGroupSize: 10,
    rating: 4.8,
    reviewCount: 88,
    images: [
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
        "photo-1519594445471-0e5f86b3fb09",
        "Moroccan palace courtyard",
        "Bahia Palace, Marrakech",
      ),
      img(
        "photo-1515386474292-47555758ef2e",
        "Moroccan rooftops at dusk",
        "Rooftops at dusk",
      ),
    ],
    tags: ["culture", "history", "cities", "guided", "no desert"],
    departures: [
      { date: "2026-10-24", spotsLeft: 8 },
      { date: "2026-11-07", spotsLeft: 5 },
      { date: "2026-11-28", spotsLeft: 10 },
      { date: "2027-01-09", spotsLeft: 10 },
      { date: "2027-03-13", spotsLeft: 6 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-08T10:00:00Z",
  },
  {
    id: "t-016",
    slug: "grand-tour-casablanca-8-days",
    title: "8 Days — Grand Tour: Casablanca, Fes, Sahara & Marrakech",
    region: "imperial",
    summary:
      "8-day grand loop from Casablanca — Rabat, Meknes, Fes, the Erg Chebbi dunes, the gorges and Marrakech, ending at the airport.",
    description:
      "The whole of Morocco in one loop, starting and finishing at Mohammed V Airport. We visit the Hassan II Mosque and the monuments of Rabat, the Roman ruins of Volubilis and the gates of Meknes, spend two nights exploring the Fes medina, cross the Middle Atlas to ride camels into Erg Chebbi for a night under the stars, then come back through the Todra and Dades gorges and Ait Ben Haddou to Marrakech, with a final transfer to Casablanca.",
    highlights: [
      "Hassan II Mosque in Casablanca and the Kasbah of the Udayas",
      "The Fes medina with a licensed local guide",
      "Camel trek into Erg Chebbi and a night at the desert camp",
      "Todra Gorges, Dades Valley and Ait Ben Haddou",
      "Jemaa el-Fna at dusk on the last evening in Marrakech",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Casablanca – Rabat",
        description:
          "Arrival at Casablanca Mohammed V Airport and a visit to the Hassan II Mosque, one of the largest mosques in the world, standing over the Atlantic. We then drive to Rabat for the Hassan Tower and the Kasbah of the Udayas, dinner in the medina and the night in a riad.",
        meals: ["dinner"],
        overnight: "Riad, Rabat",
      },
      {
        day: 2,
        title: "Rabat – Volubilis – Meknes – Fes",
        description:
          "Morning departure for the Roman ruins of Volubilis, then Meknes: Bab Mansour, the Heri es-Souani granaries and the medina. After lunch we continue to Fes for the evening walk on the Bou Inania ramparts and dinner in the old city.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Fes el-Bali",
      },
      {
        day: 3,
        title: "Fes medina with a local guide",
        description:
          "A full day in the medina with a licensed guide: the Chouara tanneries at opening hour, the Bou Inania madrasa, the oldest university in the world and the potters' quarter, with a mint tea above the souks in the afternoon. Free evening in the medina.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Fes",
      },
      {
        day: 4,
        title: "Fes – Ifrane – Azrou – Ziz Valley – Merzouga",
        description:
          "We head south through Ifrane and the cedar forest of Azrou, where the Barbary macaques watch from the trees, stop for lunch in Midelt and follow the gorges of the Ziz Valley to Merzouga. After a rest at the hotel the camels take us into Erg Chebbi for sunset and a night at the desert camp with drums around the fire.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi",
      },
      {
        day: 5,
        title: "Merzouga – Todra Gorges – Dades",
        description:
          "Sunrise on the dunes and the camels back to Merzouga for breakfast and a shower. We then drive through Erfoud and Tinghir to walk the canyons of the Todra Gorge, continuing along the Dades Valley for dinner and the night in a hotel among the kasbahs.",
        meals: ["breakfast", "dinner"],
        overnight: "Hotel, Dades Valley",
      },
      {
        day: 6,
        title: "Dades – Valley of the Roses – Ouarzazate – Ait Ben Haddou",
        description:
          "Along the Valley of the Roses and through the palm groves of Skoura to Ouarzazate, where we visit the film studios and the Taourirt Kasbah, and in the afternoon the ksar of Ait Ben Haddou. Night in a kasbah hotel.",
        meals: ["breakfast", "dinner"],
        overnight: "Kasbah hotel, Ait Ben Haddou",
      },
      {
        day: 7,
        title: "Ait Ben Haddou – Tizi n'Tichka – Marrakech",
        description:
          "After breakfast we climb the Tizi n'Tichka pass through the High Atlas and descend to Marrakech, arriving in the early afternoon. The rest of the day is free — the souks, the gardens, or a mint tea above Jemaa el-Fna — with dinner together in the square in the evening.",
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Marrakech",
      },
      {
        day: 8,
        title: "Marrakech – Casablanca departure",
        description:
          "A last morning in Marrakech: the Bahia Palace or the Majorelle Garden, lunch in the medina, then the afternoon transfer to Casablanca Mohammed V Airport or the train station for your flight home.",
        meals: ["breakfast"],
        overnight: "—",
      },
    ],
    included: [
      "Arrival and departure transfers at Casablanca Mohammed V Airport",
      "Private 4x4 / minibus with air conditioning for 8 days",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "7 nights accommodation (riads, hotels and desert camp)",
      "Licensed guide in the Fes medina",
      "Camel trek into Erg Chebbi at sunset and sunrise",
      "Breakfasts and dinners as per the itinerary",
    ],
    notIncluded: ["Lunches", "Monument entry fees", "Drinks", "Tips", "Travel insurance"],
    durationDays: 8,
    maxGroupSize: 10,
    rating: 4.9,
    reviewCount: 67,
    images: [
      img(
        "photo-1519594445471-0e5f86b3fb09",
        "Moroccan palace courtyard",
        "Imperial city architecture",
      ),
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of Erg Chebbi",
        "The Sahara on day 4",
      ),
      img(
        "photo-1539020140153-e479b8c22e70",
        "Kasbah and palm grove",
        "Kasbahs of the south",
      ),
      img(
        "photo-1568241360857-e23e825c4e08",
        "Lanterns glowing in the souk",
        "Evening in the medina",
      ),
    ],
    tags: ["grand tour", "imperial cities", "desert", "from Casablanca", "culture"],
    departures: [
      { date: "2026-10-17", spotsLeft: 6 },
      { date: "2026-10-31", spotsLeft: 10 },
      { date: "2026-11-14", spotsLeft: 4 },
      { date: "2026-11-28", spotsLeft: 10 },
      { date: "2027-01-16", spotsLeft: 10 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-07T10:00:00Z",
  },
  {
    id: "t-017",
    slug: "marrakech-sahara-fes-7-days",
    title: "7 Days — Marrakech, Sahara & Fes Crossing",
    region: "sahara",
    summary:
      "7 days from Marrakech to Fes across the High Atlas, the gorges and the Draa country, with a night under the Erg Chebbi dunes.",
    description:
      "The classic crossing, taken slowly. Seven days link Marrakech and Fes by the southern route: the Tizi n'Tichka pass and Ait Ben Haddou, the Valley of the Roses and the Dades canyon, the canyons of Todra and the fossil town of Erfoud, a night in a nomad camp among the dunes of Erg Chebbi, then north again by the Ziz gorges and the cedar forest before two nights to explore the medina of Fes.",
    highlights: [
      "Tizi n'Tichka pass, Ait Ben Haddou and the film studios of Ouarzazate",
      "The Dades canyon and the canyons of Todra",
      "Two nights on the edge of the Sahara, one of them in a nomad camp",
      "Rissani market and the gorges of the Ziz Valley",
      "Fes el-Bali with a licensed guide on the final day",
    ],
    itinerary: [
      {
        day: 1,
        title: "Marrakech – Tizi n'Tichka – Ait Ben Haddou – Ouarzazate",
        description:
          "Pick-up in Marrakech and the crossing of the High Atlas by the Tizi n'Tichka pass, with stops among the Berber hamlets. Visit of the ksar of Ait Ben Haddou, lunch near the kasbah, then Ouarzazate with its film studios and the Taourirt Kasbah. Night in a kasbah hotel.",
        meals: ["dinner"],
        overnight: "Kasbah hotel, Ouarzazate",
      },
      {
        day: 2,
        title: "Ouarzazate – Skoura – Valley of the Roses – Dades",
        description:
          "Through the palm groves of Skoura and along the Valley of the Roses to the Dades Gorges, where a short evening walk takes us up the canyon walls to watch the light change on the red rock. Dinner and night in a hotel in the valley.",
        meals: ["breakfast", "dinner"],
        overnight: "Hotel, Dades Valley",
      },
      {
        day: 3,
        title: "Dades – Todra Gorges – Erfoud",
        description:
          "After breakfast we descend the valley to Tinghir and walk into the Todra Gorges, where the canyon walls rise 300 m on each side. In the afternoon we continue through Tinjdad and Jorf to Erfoud, known for its fossil workshops and its date orchards. Dinner and night in a hotel.",
        meals: ["breakfast", "dinner"],
        overnight: "Hotel, Erfoud",
      },
      {
        day: 4,
        title: "Erfoud – Merzouga: night in the Erg Chebbi dunes",
        description:
          "A morning among the fossil workshops and the Saharan oasis, then on to Merzouga, where the camels wait at the edge of the dunes. We ride into Erg Chebbi for sunset photos, climb one of the highest dunes for sandboarding, and spend the night at the desert camp with dinner, Berber drums and the stars.",
        meals: ["breakfast", "dinner"],
        overnight: "Desert camp, Erg Chebbi (nomad tents)",
      },
      {
        day: 5,
        title: "Merzouga – Rissani – Ziz Valley – Midelt",
        description:
          "Sunrise on the dunes, the camels back to Merzouga, breakfast and shower. We visit the market town of Rissani, then follow the gorges of the Ziz Valley north, stopping for photos above the palm oases before arriving in Midelt, the mountain city at 1,488 m under Jbel Ayachi.",
        meals: ["breakfast", "dinner"],
        overnight: "Hotel, Midelt",
      },
      {
        day: 6,
        title: "Midelt – cedar forest – Azrou – Ifrane – Fes",
        description:
          'The road north through the Middle Atlas: lunch, the cedar forest of Azrou where the Barbary macaques gather, the mountain town of Ifrane — the "Switzerland of Morocco" — and arrival in Fes in the evening for dinner in the medina.',
        meals: ["breakfast", "dinner"],
        overnight: "Riad, Fes el-Bali",
      },
      {
        day: 7,
        title: "Fes medina with a local guide – departure",
        description:
          "A final morning in the largest car-free medina in the world: the Chouara tanneries, the Bou Inania madrasa and the oldest functioning university, with a mint tea above the potters. After lunch the transfer takes you to the airport or the train station.",
        meals: ["breakfast", "lunch"],
        overnight: "—",
      },
    ],
    included: [
      "Pick-up in Marrakech and drop-off in Fes",
      "Private 4x4 prepared for the desert, with air conditioning",
      "Professional guide speaking Spanish, French, English, Berber and Arabic",
      "6 nights accommodation (hotels, kasbah and desert camp)",
      "Camel trek into the dunes at sunset and sunrise",
      "Licensed guide for the Fes medina on day 7",
      "Breakfasts and dinners as per the itinerary",
    ],
    notIncluded: ["Lunches (except day 7)", "Entry fees", "Drinks", "Tips"],
    durationDays: 7,
    maxGroupSize: 10,
    rating: 4.9,
    reviewCount: 78,
    images: [
      img(
        "photo-1523044883946-4b4ad5c9bf45",
        "Camel caravan crossing the dunes",
        "Camel caravan at golden hour",
      ),
      img(
        "photo-1489573280374-2e193c63726c",
        "Golden dunes of Erg Chebbi",
        "Sunset over Erg Chebbi",
      ),
      img(
        "photo-1527528635755-d2ed9370e552",
        "High Atlas ridgeline",
        "The Tizi n'Tichka pass",
      ),
      img(
        "photo-1592172578991-51bac865e437",
        "Desert camp tents under the stars",
        "The camp, Erg Chebbi",
      ),
    ],
    tags: ["desert", "road trip", "from Marrakech", "gorges", "one way"],
    departures: [
      { date: "2026-10-17", spotsLeft: 5 },
      { date: "2026-10-31", spotsLeft: 8 },
      { date: "2026-11-14", spotsLeft: 3 },
      { date: "2026-11-28", spotsLeft: 10 },
      { date: "2027-01-23", spotsLeft: 10 },
    ],
    difficulty: "easy",
    createdAt: "2026-01-06T10:00:00Z",
  },
];

/** Sample reviews used by the detail page while the API is offline. */
export const MOCK_REVIEWS = [
  {
    id: "r-001",
    tripId: "t-003",
    authorName: "A reader of our blog",
    country: "Spain",
    rating: 5,
    comment:
      "Hermosa experiencia en Marruecos!! Los paisajes son increíbles, cada lugar tiene su magia única e inigualable. El trato amoroso, la alegría y entusiasmo tanto de Mustapha como de Mahjoub hacen de tu viaje un viaje increíble. Regresaré muy pronto al calor de la gente de Marruecos… siempre felices. Gracias gracias!!!",
    createdAt: "2026-06-18T18:20:00Z",
  },
  {
    id: "r-002",
    tripId: "t-003",
    authorName: "Tom & Aisha",
    country: "United Kingdom",
    rating: 5,
    comment:
      "Mustapha took care of everything from the first message to the last sunrise on the dunes. The camp dinner with the drums was the night we will talk about for years.",
    createdAt: "2026-05-02T09:05:00Z",
  },
  {
    id: "r-003",
    tripId: "t-004",
    authorName: "Jonas K.",
    country: "Germany",
    rating: 4,
    comment:
      "Three days feel tight for the drive from Fes — bring a book for the road. The Todra Gorges and the dunes themselves are unforgettable.",
    createdAt: "2026-04-27T14:40:00Z",
  },
  {
    id: "r-004",
    tripId: "t-005",
    authorName: "Sofia R.",
    country: "Spain",
    rating: 5,
    comment:
      "From the Hassan II Mosque to the last dune of Erg Chebbi in four days — perfectly paced, and the family treated us like one of their own.",
    createdAt: "2026-07-11T07:30:00Z",
  },
];
