"use client";

import { motion } from "framer-motion";
import { useReducedMotionContext } from "@/components/animations";

/**
 * Root template → every navigation gets a Framer Motion page transition.
 * Templates re-mount per route, which gives AnimatePresence-free transitions
 * that work across route groups.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotionContext();

  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
