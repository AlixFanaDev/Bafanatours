import { FadeIn } from "@/components/animations";
import { Badge } from "@/components/ui";
import type { Trip } from "@/types/trip";

/** Day-by-day itinerary with a connecting timeline rail. */
export function ItineraryTimeline({ itinerary }: { itinerary: Trip["itinerary"] }) {
  return (
    <FadeIn>
      <ol className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
        {itinerary.map((day) => (
          <li key={day.day} className="relative">
            {/* rail node */}
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[calc(1.5rem+7px)] grid size-3.5 place-items-center rounded-full border-2 border-accent-ink bg-canvas sm:-left-[calc(2rem+7px)]"
            >
              <span className="size-1.5 rounded-full bg-accent-ink" />
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="gold" size="sm">
                Day {day.day}
              </Badge>
              <h3 className="font-display text-base font-semibold sm:text-lg">
                {day.title}
              </h3>
            </div>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {day.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-subtle">
              <span>
                <span aria-hidden="true">🍽 </span>
                {day.meals.length > 0 ? day.meals.join(", ") : "meals not included"}
              </span>
              <span>
                <span aria-hidden="true">🛏 </span>
                {day.overnight}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </FadeIn>
  );
}
