import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { RatingStars } from "@/components/trips/RatingStars";
import { regionLabel } from "@/config/regions";
import { pluralize } from "@/lib/utils";
import type { TripListItem } from "@/types/trip";

/**
 * Trip card used on the landing page, listing grid and destination pages.
 * The whole card is one link target.
 */
export function TripCard({
  trip,
  priority = false,
}: {
  trip: TripListItem;
  priority?: boolean;
}) {
  const cover = trip.images[0];
  const imageAlt = cover?.alt ?? trip.title;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-border-strong">
      <Link
        href={`/trips/${trip.slug}`}
        className="flex h-full flex-col focus-visible:outline-none"
      >
        <div className="relative aspect-4/3 overflow-hidden bg-surface-2">
          {cover && (
            <Image
              src={cover.url}
              alt={imageAlt}
              fill
              priority={priority}
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

          <div className="absolute top-3 left-3 flex gap-2">
            <Badge
              tone="neutral"
              size="sm"
              className="border-white/20 bg-black/45 text-white backdrop-blur-sm"
            >
              {regionLabel(trip.region)}
            </Badge>
            <Badge tone="gold" size="sm" className="border-transparent">
              {pluralize(trip.durationDays, "day")}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg leading-snug font-semibold text-balance transition-colors group-hover:text-accent-ink">
              {trip.title}
            </h3>
            <RatingStars
              rating={trip.rating}
              reviewCount={trip.reviewCount}
              className="mt-0.5 shrink-0"
            />
          </div>

          <p className="line-clamp-2 text-sm leading-relaxed text-muted">
            {trip.summary}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
            <span className="text-xs text-subtle">
              {trip.difficulty === "easy"
                ? "Easy pace"
                : trip.difficulty === "moderate"
                  ? "Moderate"
                  : "Challenging"}{" "}
              · max {trip.maxGroupSize}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
