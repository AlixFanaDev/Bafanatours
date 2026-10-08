"use client";

import { useEffect } from "react";

/**
 * Flags `<html data-hydrated>` once React has hydrated on the client. The
 * inline reveal-fallback script in the root layout checks this flag: if it is
 * still missing a few seconds after load, the JS bundle never arrived (blocked,
 * failed, or hydration crashed) and the script reveals every scroll-in element
 * that the animation library would otherwise have revealed. Renders no DOM.
 */
export function HydrationMarker() {
  useEffect(() => {
    document.documentElement.setAttribute("data-hydrated", "");
  }, []);

  return null;
}
