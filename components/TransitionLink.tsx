"use client";

import React from "react";
import Link, { type LinkProps } from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { setViewTransitionResolver } from "./ViewTransitionsTracker";

export interface TransitionLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>,
    LinkProps {
  children?: React.ReactNode;
  isSharedTransition?: boolean;
}

export function TransitionLink({
  href,
  onClick,
  onPointerEnter,
  onFocus,
  isSharedTransition,
  children,
  target,
  ...rest
}: TransitionLinkProps) {
  const router = useRouter();
  const currentPathname = usePathname();

  const hrefString =
    typeof href === "string" ? href : href.pathname || href.href || "";

  // Proactively prefetch the route on hover/focus so navigation is instant on click
  const handlePointerEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (onPointerEnter) onPointerEnter(e);
    if (
      hrefString &&
      !hrefString.startsWith("#") &&
      !hrefString.startsWith("http")
    ) {
      try {
        router.prefetch(hrefString);
      } catch {
        // Ignore prefetch errors
      }
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLAnchorElement>) => {
    if (onFocus) onFocus(e);
    if (
      hrefString &&
      !hrefString.startsWith("#") &&
      !hrefString.startsWith("http")
    ) {
      try {
        router.prefetch(hrefString);
      } catch {
        // Ignore prefetch errors
      }
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }

    // Do not interfere if custom onClick called preventDefault
    if (e.defaultPrevented) return;

    // Do not interfere with modified clicks (Ctrl, Cmd, Shift, Alt) or non-left clicks
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    // Do not interfere with target="_blank"
    if (target && target !== "_self") {
      return;
    }

    // Ignore external links
    if (
      hrefString.startsWith("http://") ||
      hrefString.startsWith("https://") ||
      hrefString.startsWith("mailto:") ||
      hrefString.startsWith("tel:")
    ) {
      return;
    }

    // Ignore in-page hash anchor links
    if (hrefString.startsWith("#")) {
      return;
    }

    // Check if target is identical to current location
    try {
      const targetUrl = new URL(hrefString, window.location.origin);
      if (
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search
      ) {
        if (targetUrl.hash) return;
        // Same page: smoothly scroll to top without full reload
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    } catch {
      // If URL parsing fails, proceed with default Link behaviour
      return;
    }

    // Feature detect document.startViewTransition and respect prefers-reduced-motion
    const docWithVT = document as unknown as {
      startViewTransition?: (callback: () => Promise<void> | void) => {
        ready?: Promise<void>;
        finished?: Promise<void>;
        updateCallbackDone?: Promise<void>;
      };
    };

    const startViewTransition = docWithVT.startViewTransition;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      !startViewTransition ||
      typeof startViewTransition !== "function" ||
      prefersReducedMotion
    ) {
      // Normal Next.js client-side navigation
      return;
    }

    // Intercept with View Transitions API
    e.preventDefault();

    // Determine if this is a shared banner transition (e.g. into or out of event detail)
    const isShared =
      Boolean(isSharedTransition) ||
      hrefString.includes("/events/") ||
      currentPathname.includes("/events/");

    if (isShared) {
      document.documentElement.setAttribute("data-vt-shared", "true");
    }
    document.documentElement.setAttribute("data-vt-active", "true");

    let resolvePromise: () => void;
    const routeRenderPromise = new Promise<void>((resolve) => {
      resolvePromise = resolve;
    });

    setViewTransitionResolver(() => {
      resolvePromise();
    });

    try {
      const transition = startViewTransition.call(document, async () => {
        router.push(hrefString);
        window.scrollTo(0, 0);
        // Wait until useLayoutEffect detects the DOM mutation, or fast 400ms cutoff
        await Promise.race([
          routeRenderPromise,
          new Promise((r) => setTimeout(r, 400)),
        ]);
      });

      // Handle all rejection states to completely prevent unhandled runtime errors
      transition.ready?.catch(() => {});
      transition.updateCallbackDone?.catch(() => {});
      transition.finished
        ?.catch(() => {
          // Gracefully ignore aborted transitions (e.g. quick clicks)
        })
        .finally(() => {
          document.documentElement.removeAttribute("data-vt-shared");
          document.documentElement.removeAttribute("data-vt-active");
        });
    } catch {
      // Fallback if startViewTransition throws synchronously
      document.documentElement.removeAttribute("data-vt-shared");
      document.documentElement.removeAttribute("data-vt-active");
      router.push(hrefString);
      window.scrollTo(0, 0);
    }
  };

  return (
    <Link
      href={href}
      target={target}
      onClick={handleClick}
      onPointerEnter={handlePointerEnter}
      onFocus={handleFocus}
      {...rest}
    >
      {children}
    </Link>
  );
}
