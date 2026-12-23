"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotionContext } from "@/components/animations";

/** False until the first page has mounted; stays false on the server. */
let hasMounted = false;

/**
 * Root template → every navigation gets a Framer Motion page transition.
 * Templates re-mount per route, which gives AnimatePresence-free transitions
 * that work across route groups. The first page skips it: starting at opacity 0
 * would hide the server-rendered HTML until hydration and delay LCP.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotionContext();
  const [animateIn] = useState(() => hasMounted);

  useEffect(() => {
    hasMounted = true;
  }, []);

  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div
      initial={animateIn ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
