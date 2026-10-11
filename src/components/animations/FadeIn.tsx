"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionContext } from "./ReducedMotionContext";

export interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Travel distance in px (0 = pure fade). */
  y?: number;
  duration?: number;
  once?: boolean;
  /** How much of the element must be visible before it animates. Defaults to
   *  `"some"` (any pixel) — a numeric threshold can never be reached when the
   *  element is taller than `1/threshold × viewport`, leaving it invisible. */
  amount?: number | "some" | "all";
}

/**
 * Scroll-triggered reveal (`whileInView`). Falls back to a static render when
 * the user prefers reduced motion — the root `MotionConfig` mirrors this, the
 * local check keeps the component correct on its own.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  y = 24,
  duration = 0.6,
  once = true,
  amount = "some",
}: FadeInProps) {
  const reduceMotion = useReducedMotionContext();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      data-reveal=""
    >
      {children}
    </motion.div>
  );
}
