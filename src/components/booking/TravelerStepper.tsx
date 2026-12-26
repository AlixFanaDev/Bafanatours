"use client";

import { useId } from "react";
import { pluralize } from "@/lib/utils";

interface TravelerStepperProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  className?: string;
}

const buttonClass =
  "grid size-9 place-items-center rounded-lg text-lg text-muted transition-colors hover:bg-surface-3 hover:text-text aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

/**
 * Minus / plus control for the number of travelers. The buttons use
 * `aria-disabled` at the limits because `disabled` would drop keyboard focus.
 */
export function TravelerStepper({
  value,
  max,
  onChange,
  className,
}: TravelerStepperProps) {
  const labelId = useId();

  return (
    <div role="group" aria-labelledby={labelId} className={className}>
      <span id={labelId} className="text-sm font-medium">
        Travelers
      </span>
      <div className="mt-1.5 flex items-center justify-between rounded-xl border border-field-border bg-surface-2 px-3">
        <button
          type="button"
          onClick={() => onChange(Math.max(1, value - 1))}
          aria-disabled={value <= 1}
          aria-label="Remove one traveler"
          className={buttonClass}
        >
          −
        </button>
        <span className="text-sm font-medium" aria-live="polite">
          {value} {pluralize(value, "traveler")}
        </span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-disabled={value >= max}
          aria-label="Add one traveler"
          className={buttonClass}
        >
          +
        </button>
      </div>
    </div>
  );
}
