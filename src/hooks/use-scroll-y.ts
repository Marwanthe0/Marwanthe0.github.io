"use client";

import * as React from "react";

/**
 * Tracks window scroll position (Y offset).
 * Returns 0 on the server and during first hydration.
 */
export function useScrollY() {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return scrollY;
}
