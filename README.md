# BafanaTours — Morocco trips & booking platform

A full-stack platform for discovering and booking small-group experiences in
Morocco: Sahara desert tours, Atlas treks, Chefchaouen escapes and coastal
trips — designed and led by local organizers.

**Monorepo layout**

```
bafanatours/
├── src/                  # Next.js 16 (App Router) frontend
├── backend/              # FastAPI + SQLAlchemy + Alembic API
├── nginx/                # reverse proxy config (docker compose stack)
├── .github/workflows/    # CI: lint · type-check · build · ruff · pytest
├── Dockerfile            # frontend image
├── docker-compose.yml    # db · redis · minio · backend · frontend · nginx
├── PROJECT_PLAN.md       # product/technical plan (source of requirements)
└── BUILD_PROMPT.md       # original build brief
```

## Tech stack

| Layer    | Tech                                                                                               |
| -------- | -------------------------------------------------------------------------------------------------- |
| Frontend | Next.js 16 (App Router), TypeScript (strict), Tailwind CSS v4, Framer Motion 13                    |
| Backend  | FastAPI, Pydantic v2, PyJWT, stdlib PBKDF2 password hashing                                        |
| Database | PostgreSQL 16 via SQLAlchemy 2 + Alembic (SQLite works for local smoke tests)                      |
| Cache    | Redis (trip list queries, TTL `CACHE_TTL_SECONDS`)                                                 |
| Media    | MinIO / S3-compatible (`POST /api/v1/media/uploads`)                                               |
| Auth     | JWT — short-lived access + long-lived refresh tokens, role guards                                  |
| Styling  | Dark-first design system (`#0F0F12` base, terracotta/sand accents, gold CTAs) + light theme toggle |
| Deploy   | Docker Compose → VPS behind nginx; CI on GitHub Actions                                            |

## Quick start

### 1. Frontend only (mock data, no backend needed)

```bash
npm install
npm run dev          # http://localhost:3000
```

Pages are statically generated and fall back to the seeded fixture dataset
(`src/lib/mock/trips.ts`) whenever the API is unreachable — so the site, CI
and `next build` always work.

### 2. Backend only

```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt

# default: DATA_MODE=mock → seeded fixtures, zero infrastructure
uvicorn app.main:app --reload     # http://localhost:8000 · docs at /docs

pytest                            # 46 tests, mock mode
ruff check .
```

Point the frontend at it via `.env.local` (see `.env.example`):

```
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### 3. Full stack (Docker Compose)

```bash
docker compose up --build
# site → http://localhost:8080   ·   API docs → http://localhost:8000/docs
# MinIO console → http://localhost:9001
```

Compose runs the backend in `DATA_MODE=db`: it waits for PostgreSQL, applies
Alembic migrations on boot (`alembic upgrade head`), then serves. Redis
caches trip queries; MinIO stores media uploads.

## Environment variables

Copy `.env.example` (frontend + backend keys documented there). Highlights:

| Variable              | Default                        | Purpose                                                                            |
| --------------------- | ------------------------------ | ---------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000/api/v1` | Public API base (baked into client; compose sets `/api/v1`)                        |
| `API_URL`             | —                              | Server-only API base for Server Components (compose: `http://backend:8000/api/v1`) |
| `DATA_MODE`           | `mock`                         | `mock` = seeded fixtures, `db` = PostgreSQL                                        |
| `DATABASE_URL`        | local Postgres                 | SQLAlchemy URL (also used by Alembic)                                              |
| `REDIS_URL`           | local Redis                    | cache; empty string disables caching                                               |
| `JWT_SECRET`          | dev value                      | **change in production** (≥ 32 bytes)                                              |
| `CORS_ORIGINS`        | `["http://localhost:3000", …]` | JSON array of allowed origins                                                      |

## API (`/api/v1`)

| Method & path                                                            | Notes                                                                                                                                            |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET  /trips`                                                            | filters `search`, `region`, `duration` (`short\|week\|long`), `sort` (`featured\|rating\|duration`), pagination `page`/`page_size`; Redis-cached |
| `GET  /trips/{slug}`                                                     | full detail (slug **or** id), 404                                                                                                                |
| `GET  /trips/{slug}/availability?date&participants`                      | always 200 for known trips — `available: false` when sold out, or a past date with no departure                                                  |
| `POST /trips` · `PUT /trips/{slug}` · `DELETE /trips/{slug}`             | admin role required (401/403 otherwise)                                                                                                          |
| `GET/POST /trips/{ref}/reviews`                                          | `ref` = trip id or slug; guests may post with `authorName`                                                                                       |
| `POST /bookings`                                                         | guest-friendly; any date is bookable — **409** when a departure lacks seats (decrements `spotsLeft`), **422** for a custom date in the past      |
| `GET /bookings` · `GET /bookings/{ref}`                                  | auth — travelers see their own, staff see all                                                                                                    |
| `POST /auth/register` · `/auth/login` · `/auth/refresh` · `GET /auth/me` | JWT pair, role in token                                                                                                                          |
| `POST /media/uploads`                                                    | admin — multipart upload to MinIO/S3, returns public URL                                                                                         |
| `GET /health`                                                            | `{ status, version, dataMode }` (compose healthcheck)                                                                                            |

Schemas use **camelCase field names** mirroring `src/types/*` 1:1, so the
frontend needs no renaming layer.

## Frontend structure

```
src/
├── app/
│   ├── (marketing)/     # landing, about, contact, destinations/[region]
│   ├── (trips)/         # trips listing + [slug] detail (JSON-LD, OG images)
│   ├── (booking)/       # booking/[tripId] — 3-step booking flow
│   └── api/             # health route
├── components/
│   ├── ui/              # Button, Card, Badge, Input, Modal, Skeleton…
│   ├── animations/      # FadeIn, Stagger, Parallax (prefers-reduced-motion)
│   ├── layout/          # Navbar, Footer, SiteShell
│   ├── trips/           # TripBrowser, TripCard, TripGallery, BookingCta…
│   └── booking/         # BookingFlow, StepIndicator, TripSummary
├── lib/                 # api/trips/booking fetchers, fixtures, utils, SEO
├── hooks/               # useTheme, useMounted, useDebounce
├── config/              # site config, region definitions
└── styles/globals.css   # design tokens — CSS vars flipped by html[data-theme]
```

**Design system notes**

- Semantic tokens (`--bg`, `--text`, `--cta`, …) are CSS variables set on
  `html[data-theme]` (dark default) — components never need `dark:` variants.
- Inter + Space Grotesk via `next/font`; a self-hosted Space Grotesk woff2 is
  bundled for zero-fetch `next/og` image generation.
- Animations honor `prefers-reduced-motion` globally via
  `<MotionConfig reducedMotion="user">`.
- Listing/detail pages use ISR (`revalidate` 300 s / 3600 s) + `next/image`.

## Testing & CI

- **Frontend**: `npm run lint` (ESLint, zero warnings) · `npm run typecheck`
  (tsc strict) · `npm run build` — all three run in CI.
- **Backend**: `ruff check .` · `pytest` (46 tests: listing/filters/sorting,
  404s, availability, booking capacity 409s, auth flow, trip CRUD guards).
- A db-mode smoke test (migrate on SQLite → auth → CRUD → booking → reviews)
  is how the PostgreSQL code path is validated without Docker.

## Roadmap (per `PROJECT_PLAN.md`)

- Blog/guide section with MDX + per-slug SEO
- Image variants pipeline (WebP/AVIF) on upload
