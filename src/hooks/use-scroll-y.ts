"use client";

import * as React from "react";

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

/**
 * Tracks window scroll position (Y offset) without hydration mismatch.
 */
export function useScrollY() {
  return React.useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY,
    () => 0
  );
}
