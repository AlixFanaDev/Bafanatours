"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Theme } from "@/config/site";

const STORAGE_KEY = "theme";
const DARK: Theme = "dark";

let cached: Theme | null = null;
const listeners = new Set<() => void>();

function readDomTheme(): Theme {
  if (typeof document === "undefined") return DARK;
  return (document.documentElement.dataset.theme as Theme) ?? DARK;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Persist + apply the theme to <html data-theme>. */
export function setTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* storage disabled — theme still applies for this session */
  }
  cached = theme;
  listeners.forEach((listener) => listener());
}

export function toggleTheme() {
  setTheme(readDomTheme() === "dark" ? "light" : "dark");
}

/** SSR-safe theme state, synchronised across every consumer. */
export function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    () => cached ?? readDomTheme(),
    () => DARK,
  );

  const toggle = useCallback(() => toggleTheme(), []);

  return { theme, setTheme, toggle };
}
