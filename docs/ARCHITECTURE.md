# BafanaTours — Architecture Graph

> Visual reference for the codebase: routes, components, data flow, and cross-cutting concerns.
> All diagrams are Mermaid — they render on GitHub, VS Code (Markdown Preview Mermaid Support), and most Git tools.

---

## 1. High-level system

Frontend-only checkout: `src/` (Next.js 16) + CI. The FastAPI `backend/`, `nginx/`, and Docker files referenced by the README are **not present** in this repo — the frontend talks to `/api/v1` over HTTP and falls back to bundled mock data when the backend is unreachable.

```mermaid
flowchart LR
    U["🌐 Browser<br/>(dark/light theme)"]

    subgraph FE["Next.js 16 — src/"]
        direction TB
        RL["root layout.tsx<br/>fonts · metadata · MotionConfig · JSON-LD"]
        TPL["template.tsx<br/>page transitions"]
        PAGES["Route groups<br/>(marketing) · (trips) · (booking)"]
        API["GET /api/health<br/>(liveness only)"]
        SHELL["SiteShell<br/>Navbar · main · Footer"]
    end

    subgraph BE["FastAPI backend — NOT in this checkout"]
        V1["/api/v1<br/>trips · reviews · bookings · auth"]
        DB[("PostgreSQL / Redis / MinIO")]
        V1 --> DB
    end

    MOCK["📦 src/lib/mock/trips.ts<br/>MOCK_TRIPS · MOCK_REVIEWS<br/>(fallback, build always passes)"]

    U --> RL --> TPL --> PAGES
    PAGES --> SHELL
    PAGES -->|"apiFetch (ISR 300/3600)"| V1
    V1 -.->|"network / 5xx error"| MOCK
    PAGES -.->|"offline fallback"| MOCK
```

---

## 2. Route map

```mermaid
flowchart TD
    L["layout.tsx (root)<br/>Inter + Space Grotesk · theme script · Website/TravelAgency JSON-LD"]
    T["template.tsx · fade/slide page transition"]

    L --> T

    subgraph M["(marketing) — layout → SiteShell"]
        HOME["/ <br/>hero search · 5 regions · featured trips<br/>revalidate 300"]
        ABOUT["/about <br/>static brand story"]
        CONTACT["/contact <br/>FAQ + ContactForm (simulated)"]
        DEST["/destinations <br/>REGIONS grid · revalidate 3600"]
        DESTR["/destinations/[region] <br/>filtered trips · generateStaticParams"]
    end

    subgraph TR["(trips) — layout → SiteShell"]
        LIST["/trips <br/>getTrips() → TripBrowser · revalidate 300"]
        DETAIL["/trips/[slug] <br/>trip + reviews + related · JSON-LD · revalidate 3600"]
        OG["/trips/[slug]/opengraph-image<br/>dynamic OG PNG"]
    end

    subgraph BK["(booking) — layout → SiteShell"]
        BOOK["/booking/[tripId] <br/>3-step BookingFlow · robots: noindex"]
    end

    subgraph AUX["Root-level"]
        NF["not-found.tsx · 404"]
        SM["/sitemap.xml · revalidate 86400"]
        RB["/robots.txt · disallow /booking /api/"]
        OH["/api/health · liveness JSON"]
        OGR["opengraph-image · root OG"]
    end

    T --> M
    T --> TR
    T --> BK
    T --> AUX
```

---

## 3. `src/` module graph

```mermaid
flowchart TD
    APP["src/app<br/>pages · layouts · API route · sitemap/robots/OG"]

    subgraph COMP["src/components"]
        UI["ui/<br/>Button Card Badge Container Input Modal Skeleton Icons"]
        ANIM["animations/<br/>FadeIn Stagger Parallax"]
        LAY["layout/<br/>SiteShell Navbar Footer ThemeToggle ContactForm"]
        TRP["trips/<br/>TripBrowser TripCard TripGallery RegionCard<br/>RatingStars ItineraryTimeline BookingCta ReviewSection"]
        BKC["booking/<br/>BookingFlow StepIndicator TripSummary"]
    end

    subgraph LIB["src/lib"]
        API["api.ts<br/>apiFetch · ApiError · filterTrips · sortTrips · toListItem"]
        TRIPS["trips.ts (server-only)<br/>getTrips getTrip getTripSlugs getTripReviews getFeaturedTrips"]
        BOOK["booking.ts<br/>createBooking → POST /bookings"]
        SEO["seo.ts<br/>JSON-LD builders"]
        UTILS["utils.ts<br/>cn() formatDate formatDeparture pluralize todayISO"]
        MOCKD["mock/trips.ts<br/>MOCK_TRIPS · MOCK_REVIEWS (749 lines)"]
    end

    subgraph HOOKS["src/hooks"]
        HT["useTheme (useSyncExternalStore)"]
        HM["useMounted"]
        HD["useDebounce"]
    end

    subgraph CFG["src/config + src/types"]
        SITE["site.ts · regions.ts"]
        TYPES["trip.ts · user.ts · booking.ts"]
    end

    APP --> COMP
    APP --> LIB
    APP --> CFG
    TRP --> UI
    TRP --> ANIM
    TRP --> UTILS
    BKC --> UI
    BKC --> ANIM
    LAY --> UI
    LAY --> HT
    TRIPS --> API
    BOOK --> API
    API -->|"GET/POST /api/v1"| MOCKD
    APP --> SEO
```

---

## 4. Data flow — server path (main)

Example: `/trips` listing.

```mermaid
sequenceDiagram
    participant P as page.tsx (RSC)
    participant T as lib/trips.ts<br/>(server-only)
    participant A as lib/api.ts<br/>apiFetch
    participant B as FastAPI /api/v1
    participant M as lib/mock/trips.ts
    participant C as TripBrowser (client)

    P->>T: getTrips(filters)
    T->>A: fetch(GET /trips?…, {revalidate:300, tags:["trips"]})
    A->>B: HTTP request (env API_URL)
    alt backend reachable
        B-->>A: JSON trips[]
        A-->>T: Trip[]
    else network failure / 5xx (ApiError)
        A--xT: throw
        T->>M: filterTrips(MOCK_TRIPS) fallback (warn once)
        M-->>T: Trip[]
    end
    T-->>P: trips[]
    P->>C: <TripBrowser trips={trips} />
    Note over C: client-side only: useDebounce(250ms)<br/>+ filterTrips() in useMemo + URL sync<br/>(no refetch)
    C->>P: TripCard grid → /trips/[slug]
```

---

## 5. Data flow — booking path

```mermaid
sequenceDiagram
    participant P as /booking/[tripId] (RSC)
    participant F as BookingFlow (client)
    participant K as lib/booking.ts
    participant A as lib/api.ts
    participant B as FastAPI POST /bookings

    P->>P: resolve trip by id or slug (getTrips/getTrip)
    P->>F: trip, initialDate (?date), initialPax (?pax)
    F->>F: 3 steps: Dates → Details → Review<br/>validation (email/phone regex, terms)
    F->>K: createBooking(input)
    K->>A: apiFetch POST /bookings
    A->>B: {tripId, departureDate, participants, contact}
    alt success
        B-->>K: {reference}
        K-->>F: confirmation screen
    else 409 sold out / 422 invalid
        B-->>K: error
        K-->>F: throw Error (user-facing message)
    else network failure (status 0)
        A--xK: throw
        K-->>F: simulated reference "BT-XXXXXX" (offline:true)
    end
```

---

## 6. Component tree per page

```mermaid
flowchart TD
    subgraph ROOT["Root"]
        RL2["layout.tsx"] --> TPL2["template.tsx (transition)"]
        TPL2 --> PG["page.tsx (route group)"]
    end

    subgraph SHELLN["SiteShell (×3 route groups)"]
        NAV["Navbar<br/>sticky · hide on scroll · mobile drawer · ThemeToggle"]
        MAIN["<main id='content'>"]
        FOOT["Footer<br/>links from siteConfig.footer"]
    end

    PG --> SHELLN
    MAIN --> PAGECONTENT

    subgraph PAGECONTENT["Page content examples"]
        HOME2["Home: Hero · RegionCard · TripCard · reviews"]
        LIST2["/trips: TripBrowser → sidebar filters + TripCard grid"]
        DETAIL2["/trips/[slug]: TripGallery · ItineraryTimeline<br/>ReviewSection · BookingCta · related TripCard"]
        BOOK2["/booking/[tripId]: StepIndicator · TripSummary · BookingFlow"]
    end

    LIST2 -.->|"useClient islands"| CB["TripBrowser · BookingFlow · BookingCta<br/>ReviewSection · Navbar · ThemeToggle<br/>ContactForm · Modal · FadeIn/Stagger/Parallax"]
    DETAIL2 -.-> CB
    BOOK2 -.-> CB
```

---

## 7. Rendering & caching strategy

```mermaid
flowchart LR
    subgraph RENDER["Rendering"]
        RSC["Server Components (RSC)<br/>all pages"]
        CC["Client Components<br/>('use client' islands)"]
        SSG["generateStaticParams<br/>/destinations/[region], /trips/[slug]"]
        ISR["ISR revalidate"]
    end

    subgraph ISRT["revalidate values"]
        R300["300s — / , /trips (listings)"]
        R3600["3600s — detail, booking, destinations, OG"]
        R86400["86400s — sitemap"]
    end

    subgraph TAGS["Cache tags"]
        TG["trips · trip:{slug} · reviews"]
    end

    RSC --> ISR
    SSG --> ISR
    ISR --> R300
    ISR --> R3600
    ISR --> R86400
    ISR --> TG
    RSC -->|"props"| CC
```

---

## 8. Cross-cutting concerns

```mermaid
flowchart TD
    subgraph STATE["State — no Redux/Zustand/SWR/React-Query, no context providers"]
        LOCAL["local useState in client components"]
        THEME["only shared state: theme<br/>useSyncExternalStore + localStorage<br/>+ data-theme attr + no-flash <head> script"]
    end

    subgraph STYLE["Styling — Tailwind v4 (CSS-first, no tailwind.config)"]
        GCSS["globals.css<br/>@import tailwindcss · [data-theme] tokens<br/>@theme inline → bg-canvas, text-cta…"]
        CN["cn() = clsx + tailwind-merge<br/>Prettier sorts classes"]
        NOTE["no dark: variants — tokens switch"]
    end

    subgraph ANIMX["Animation — Framer Motion 13"]
        MC["MotionConfig reducedMotion='user'"]
        PT["template.tsx page transitions"]
        PRIM["FadeIn · Stagger · Parallax · AnimatePresence"]
    end

    subgraph SEOSEO["SEO / Security"]
        JL["lib/seo.ts JSON-LD<br/>WebSite · TravelAgency · TouristTrip · Review · Breadcrumb"]
        META["generateMetadata · sitemap · robots<br/>/booking noindex · dynamic OG images"]
        HEAD["next.config.ts headers<br/>nosniff · X-Frame-Options DENY · Referrer-Policy"]
    end

    subgraph AUTHX["Auth / DB / Middleware"]
        NONE["❌ none in frontend<br/>(backend JWT not wired)<br/>❌ no middleware.ts · ❌ no DB"]
    end
```

---

## 9. Project tree (abridged)

```
bafanatours/
├── src/
│   ├── app/
│   │   ├── layout.tsx · template.tsx · not-found.tsx
│   │   ├── sitemap.ts · robots.ts · opengraph-image.tsx
│   │   ├── api/health/route.ts
│   │   ├── (marketing)/   page · about · contact · destinations/[region]
│   │   ├── (trips)/       trips · trips/[slug] (+opengraph-image)
│   │   └── (booking)/     booking/[tripId]
│   ├── components/
│   │   ├── ui/  animations/  layout/  trips/  booking/
│   ├── config/    site.ts · regions.ts
│   ├── hooks/     useTheme · useMounted · useDebounce
│   ├── lib/       api · trips · booking · seo · utils · mock/trips
│   ├── styles/    globals.css (Tailwind v4 tokens)
│   └── types/     trip.ts · user.ts · booking.ts
├── docs/ARCHITECTURE.md   ← this file
├── bafanatours full content.md   ← archived site copy (content source)
├── next.config.ts · tsconfig.json · postcss.config.mjs · eslint.config.mjs
└── .github/workflows/ci.yml  (frontend only: lint→typecheck→build)
```

---

## 10. Key takeaways

| Topic                           | Answer                                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------------------- |
| Stack                           | Next.js 16 App Router + React 19 + TS strict + Tailwind v4 + Framer Motion 13            |
| Only 6 runtime deps             | next, react, react-dom, framer-motion, clsx, tailwind-merge                              |
| Data                            | RSC → `lib/trips` (server-only) → `apiFetch` → FastAPI; **mock fallback** on any failure |
| Client interactivity            | Islands: TripBrowser (filters), BookingFlow (wizard), BookingCta, forms, Modal           |
| State                           | Local `useState` only; theme via `useSyncExternalStore`                                  |
| No auth / no DB / no middleware | Backend owns them; frontend carries no auth types                                        |
| Missing in checkout             | `backend/`, `nginx/`, Docker files, `PROJECT_PLAN.md` (referenced by README/CI)          |
| Content source                  | `bafanatours full content.md` — archived original site copy, feeds mock trips            |
