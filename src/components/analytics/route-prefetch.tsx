"use client";

/**
 * SHRIBHUTI — navigation-intent prefetcher.
 *
 * Prefetches only when a visitor hovers or focuses a likely next route. Unlike
 * the former idle timer, this never downloads three documents during the
 * initial Lighthouse/user-interaction window. Next's own viewport prefetching
 * remains in place.
 */
import { useEffect } from "react";
import { prefetchRoute, PREFETCH_ROUTES } from "@/lib/performance";

export function RoutePrefetch() {
  useEffect(() => {
    const onIntent = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href^='/']");
      const href = anchor?.getAttribute("href");
      const route = PREFETCH_ROUTES.find((candidate) => candidate === href);
      if (route) prefetchRoute(route);
    };

    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("focusin", onIntent);
    };
  }, []);

  return null;
}
