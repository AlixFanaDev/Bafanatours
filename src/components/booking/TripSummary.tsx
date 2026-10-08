import { cn } from "@/lib/utils";

interface TripSummaryProps {
  tripTitle: string;
  departureLabel?: string;
  participants: number;
  className?: string;
}

/** Sticky trip summary shown next to the booking steps. */
export function TripSummary({
  tripTitle,
  departureLabel,
  participants,
  className,
}: TripSummaryProps) {
  const lines: { label: string; value: string; muted?: boolean }[] = [
    { label: "Travelers", value: String(participants) },
    { label: "Agency & local support", value: "included", muted: true },
    { label: "Meals & entries", value: "see trip page", muted: true },
  ];

  return (
    <div className={cn("rounded-2xl border border-border bg-surface p-5", className)}>
      <p className="text-xs tracking-[0.14em] text-subtle uppercase">Your trip</p>
      <p className="mt-2 font-display text-base leading-snug font-semibold">
        {tripTitle}
      </p>
      {departureLabel && <p className="mt-1 text-sm text-muted">{departureLabel}</p>}

      <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        {lines.map((line) => (
          <div key={line.label} className="flex items-baseline justify-between gap-3">
            <dt className={cn(line.muted ? "text-subtle" : "text-muted")}>
              {line.label}
            </dt>
            <dd
              className={cn(
                "shrink-0",
                line.muted ? "text-subtle" : "font-medium text-text",
              )}
            >
              {line.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
