"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * Returns `true` on the client and `false` during server rendering without
 * triggering cascading `setState` effects.
 */
export function useIsHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

/**
 * Subscribes to a CSS media query safely across SSR and React 19 hydration.
 */
export function useMediaQuery<T = boolean>(
  query: string,
  serverFallback: T
): boolean | T {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () =>
      typeof window !== "undefined"
        ? window.matchMedia(query).matches
        : serverFallback,
    () => serverFallback
  );
}
