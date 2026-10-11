"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

interface ReducedMotionContextValue {
  reduceMotion: boolean;
}

const ReducedMotionContext = createContext<ReducedMotionContextValue | null>(null);

/**
 * Provider that reads `prefers-reduced-motion` once and distributes via context.
 * Wraps the app at the root (in `layout.tsx` inside `MotionConfig`).
 */
export function ReducedMotionProvider({ children }: { children: ReactNode }) {
  // useReducedMotion handles the media query subscription internally.
  // It returns `undefined` during SSR and the actual boolean on client.
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <ReducedMotionContext.Provider value={{ reduceMotion }}>
      {children}
    </ReducedMotionContext.Provider>
  );
}

/**
 * Hook to access the reduced-motion preference from context.
 * Falls back to `false` if used outside the provider (e.g., in tests).
 */
export function useReducedMotionContext(): boolean {
  const context = useContext(ReducedMotionContext);
  return context?.reduceMotion ?? false;
}