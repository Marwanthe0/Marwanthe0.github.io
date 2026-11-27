"use client";

import * as React from "react";

/**
 * Returns a stable boolean that is `false` on the server and flips to
 * `true` after the first client-side paint. Use this to avoid hydration
 * mismatch when rendering theme-dependent or browser-only content.
 */
export function useMounted() {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return mounted;
}
