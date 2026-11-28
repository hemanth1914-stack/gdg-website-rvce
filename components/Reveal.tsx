"use client";

import React, { useEffect, useRef } from "react";
import { ANIMATION_CONFIG, type RevealVariant } from "@/lib/animation";

export interface RevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number; // in ms
  once?: boolean; // default true so revealed cards stay fully visible
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

interface ObservedMeta {
  once: boolean;
  initialized: boolean;
}

const observedElements = new WeakMap<Element, ObservedMeta>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }

  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          const meta = observedElements.get(el);
          if (!meta) continue;

          if (!meta.initialized) {
            meta.initialized = true;
            // On first observation, if element is outside viewport, arm it without animating
            if (!entry.isIntersecting) {
              el.dataset.revealReady = "false";
              el.dataset.visible = "false";
              requestAnimationFrame(() => {
                if (el.isConnected) {
                  delete el.dataset.revealReady;
                }
              });
              continue;
            }
            // Already inside viewport: ensure visible immediately
            el.dataset.visible = "true";
            if (meta.once) {
              sharedObserver?.unobserve(el);
              observedElements.delete(el);
            }
            continue;
          }

          if (entry.isIntersecting) {
            el.dataset.visible = "true";
            if (meta.once) {
              sharedObserver?.unobserve(el);
              observedElements.delete(el);
            }
          } else if (
            !meta.once &&
            (entry.boundingClientRect.top >= window.innerHeight ||
              entry.boundingClientRect.bottom <= 0)
          ) {
            el.dataset.visible = "false";
          }
        }
      },
      {
        threshold: ANIMATION_CONFIG.threshold,
        rootMargin: ANIMATION_CONFIG.rootMargin,
      }
    );
  }

  return sharedObserver;
}

export function Reveal({
  children,
  variant = "zoom-in",
  delay = 0,
  once = false,
  className = "",
  as: Component = "div",
  style: userStyle = {},
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      "matchMedia" in window &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.dataset.visible = "true";
      return;
    }

    const observer = getSharedObserver();
    if (!observer) {
      el.dataset.visible = "true";
      return;
    }

    observedElements.set(el, { once, initialized: false });
    observer.observe(el);

    return () => {
      observer.unobserve(el);
      observedElements.delete(el);
    };
  }, [once]);

  const inlineStyle = {
    ...userStyle,
    "--reveal-delay": `${delay}ms`,
  } as React.CSSProperties;

  return (
    <Component
      ref={ref}
      data-variant={variant}
      data-visible="true"
      style={inlineStyle}
      className={`reveal-item ${className}`}
    >
      {children}
    </Component>
  );
}
