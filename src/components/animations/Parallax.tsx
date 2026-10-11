"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotionContext } from "./ReducedMotionContext";

export interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Max offset in px across the full scroll range. */
  amount?: number;
}

/**
 * Vertical parallax wrapper driven by the element's own scroll position.
 * Disabled entirely when the user prefers reduced motion.
 */
export function Parallax({ children, className, amount = 60 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionContext();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);

  return (
    <motion.div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={reduceMotion ? undefined : { y }}
    >
      {children}
    </motion.div>
  );
}
