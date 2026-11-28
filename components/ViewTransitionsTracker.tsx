"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    __vt_resolver?: (() => void) | null;
  }
}

export function setViewTransitionResolver(resolver: () => void) {
  if (typeof window !== "undefined") {
    window.__vt_resolver = resolver;
  }
}

export function resolveViewTransition() {
  if (typeof window !== "undefined" && window.__vt_resolver) {
    const fn = window.__vt_resolver;
    window.__vt_resolver = null;
    fn();
  }
}

/**
 * Tracks route changes in Next.js App Router and synchronously resolves the pending
 * startViewTransition DOM update promise the instant the new route's DOM is mutated.
 */
export function ViewTransitionsTracker() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useLayoutEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      resolveViewTransition();
    }
  }, [pathname]);

  return null;
}
