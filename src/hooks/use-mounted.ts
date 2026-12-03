"use client";

import * as React from "react";

const emptySubscribe = () => () => {};

/**
 * Returns a stable boolean that is `false` during SSR/hydration and `true`
 * on the client without triggering a cascading render in an effect.
 */
export function useMounted() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}
