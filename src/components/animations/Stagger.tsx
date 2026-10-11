"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionContext } from "./ReducedMotionContext";

export interface StaggerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Seconds between each child. */
  stagger?: number;
  /**
   * How much of the container must be visible before it animates.
   * Defaults to `"some"` (any pixel): a numeric threshold can never be
   * reached when the container is taller than `1/threshold × viewport`
   * — e.g. a tall trip-results grid — which would leave children stuck
   * at `opacity: 0` permanently.
   */
  amount?: number | "some" | "all";
}

const containerVariants: Variants = {
  hidden: {},
  visible: (delay: number = 0) => ({
    transition: { staggerChildren: 0.09, delayChildren: delay },
  }),
};

/**
 * Parent wrapper for staggered children — pair with `<StaggerItem>`.
 * Usage:
 * ```tsx
 * <Stagger>
 *   {items.map(item => <StaggerItem key={item.id}>…</StaggerItem>)}
 * </Stagger>
 * ```
 */
export function Stagger({
  children,
  className,
  delay = 0,
  amount = "some",
}: StaggerProps) {
  const reduceMotion = useReducedMotionContext();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      custom={delay}
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotionContext();

  const variants: Variants = {
    hidden: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 },
    visible: reduceMotion
      ? { opacity: 1 }
      : {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        },
  };

  return (
    <motion.div className={className} variants={variants} data-reveal="">
      {children}
    </motion.div>
  );
}
