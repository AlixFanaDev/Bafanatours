"use client";

import { motion } from "framer-motion";
import { CheckIcon } from "@/components/ui";
import { cn } from "@/lib/utils";
import { useReducedMotionContext } from "@/components/animations";

export interface Step {
  id: string;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  current: number;
  className?: string;
}

/** Animated multi-step progress indicator (labels collapse on mobile). */
export function StepIndicator({ steps, current, className }: StepIndicatorProps) {
  const reduceMotion = useReducedMotionContext();

  return (
    <div className={cn("w-full", className)}>
      {/* progress rail */}
      <div className="relative h-1 rounded-full bg-surface-2" aria-hidden="true">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-accent to-gold"
          initial={false}
          animate={{ width: `${((current + 1) / steps.length) * 100}%` }}
          transition={
            reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
          }
        />
      </div>

      <ol className="mt-3 flex items-start justify-between gap-2">
        {steps.map((step, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={step.id}
              aria-current={active ? "step" : undefined}
              className="flex min-w-0 flex-1 flex-col items-start gap-1.5"
            >
              <span
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full border text-[11px] font-semibold transition-colors",
                  active
                    ? "border-transparent bg-cta text-cta-fg"
                    : done
                      ? "border-transparent bg-success text-white"
                      : "border-border text-subtle",
                )}
                aria-hidden="true"
              >
                {done ? <CheckIcon className="size-3.5" strokeWidth={2} /> : index + 1}
              </span>
              <span
                className={cn(
                  "truncate text-xs font-medium",
                  active ? "text-text" : done ? "text-muted" : "text-subtle",
                )}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>

      <span className="sr-only">
        Step {current + 1} of {steps.length}: {steps[current]?.label}
      </span>
    </div>
  );
}
