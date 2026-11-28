"use client";

import React, { useEffect, useRef } from "react";

/**
 * Global configuration constants:
 * - ENABLE_TILT: Set to false to disable the 3D tilt effect across the entire site in one place.
 * - TILT_DIRECTION: 1 or -1 to flip tilt direction in one place if it feels backwards.
 */
export const ENABLE_TILT = true;
export const TILT_DIRECTION = 1;

// Lightweight shared scroll tracker so cards passing under a stationary pointer
// during active scrolling don't trigger shadow/layer transitions and cause jank.
let lastScrollTime = 0;
let scrollListenerAttached = false;

function ensureScrollTracker() {
  if (typeof window === "undefined" || scrollListenerAttached) return;
  scrollListenerAttached = true;
  window.addEventListener(
    "scroll",
    () => {
      lastScrollTime = performance.now();
    },
    { passive: true }
  );
}

export interface TiltCardProps {
  children: React.ReactNode;
  maxTilt?: number; // degrees (default: 8; 5 for large cards)
  scale?: number; // scale on hover (default: 1.02)
  glare?: boolean; // soft radial glare highlight (default: true)
  accent?: "blue" | "red" | "yellow" | "green";
  className?: string;
  disabled?: boolean; // pause tilt (e.g. when card is expanded with 'More')
  as?: React.ElementType;
  style?: React.CSSProperties;
}

const ACCENT_GLARE_LIGHT = {
  blue: "rgba(66, 133, 244, 0.12)",
  red: "rgba(234, 67, 53, 0.12)",
  yellow: "rgba(251, 188, 4, 0.14)",
  green: "rgba(52, 168, 83, 0.12)",
};

const ACCENT_GLARE_DARK = {
  blue: "rgba(138, 180, 248, 0.16)",
  red: "rgba(242, 139, 130, 0.16)",
  yellow: "rgba(253, 214, 99, 0.16)",
  green: "rgba(129, 201, 149, 0.16)",
};

export function TiltCard({
  children,
  maxTilt = 8,
  scale = 1.02,
  glare = true,
  accent = "blue",
  className = "",
  disabled = false,
  as: Component = "div",
  style = {},
}: TiltCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafId = useRef<number | null>(null);
  const isHoveredRef = useRef(false);

  // If disabled while hovered (e.g. user clicked 'More'), smoothly reset to flat
  useEffect(() => {
    if (disabled && cardRef.current) {
      isHoveredRef.current = false;
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
      const el = cardRef.current;
      el.style.setProperty("--tilt-transition", "300ms ease");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--s", "1");
      el.style.setProperty("--glare-opacity", "0");
      el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
      el.classList.remove("is-tilting");
      el.style.removeProperty("will-change");
    }
  }, [disabled]);

  // Clean up RAF on unmount and ensure shared scroll tracker is active
  useEffect(() => {
    ensureScrollTracker();
    return () => {
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  if (!ENABLE_TILT) {
    return (
      <Component className={className} style={style}>
        {children}
      </Component>
    );
  }

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    // Ignore touch interactions and skip activation during active scroll
    if (e.pointerType === "touch") return;
    if (disabled || !cardRef.current) return;
    if (performance.now() - lastScrollTime < 180) return;

    isHoveredRef.current = true;
    rectRef.current = cardRef.current.getBoundingClientRect();

    const el = cardRef.current;
    el.style.setProperty("--tilt-transition", "120ms ease-out");
    el.style.setProperty("--s", `${scale}`);
    el.style.setProperty("will-change", "transform");
    if (glare) {
      el.style.setProperty("--glare-opacity", "1");
    }
    el.classList.add("is-tilting");
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    if (disabled || !cardRef.current) return;
    if (performance.now() - lastScrollTime < 180) return;

    if (!isHoveredRef.current || !rectRef.current) {
      isHoveredRef.current = true;
      rectRef.current = cardRef.current.getBoundingClientRect();
      cardRef.current.classList.add("is-tilting");
      cardRef.current.style.setProperty("--tilt-transition", "120ms ease-out");
      cardRef.current.style.setProperty("--s", `${scale}`);
      cardRef.current.style.setProperty("will-change", "transform");
      if (glare) {
        cardRef.current.style.setProperty("--glare-opacity", "1");
      }
    }

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
    }

    rafId.current = requestAnimationFrame(() => {
      const rect = rectRef.current;
      const el = cardRef.current;
      if (!rect || !el || !isHoveredRef.current) return;

      // Calculate normalized offset from card center in range [-1, 1]
      const halfW = rect.width / 2;
      const halfH = rect.height / 2;
      const dx = Math.min(1, Math.max(-1, (clientX - (rect.left + halfW)) / halfW));
      const dy = Math.min(1, Math.max(-1, (clientY - (rect.top + halfH)) / halfH));

      // 3D rotation: pressing down leans towards pointer in 3D
      const rx = -dy * maxTilt * TILT_DIRECTION;
      const ry = dx * maxTilt * TILT_DIRECTION;

      // Glare center in percentage
      const mx = ((clientX - rect.left) / rect.width) * 100;
      const my = ((clientY - rect.top) / rect.height) * 100;

      el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      el.style.setProperty("--mx", `${mx.toFixed(1)}%`);
      el.style.setProperty("--my", `${my.toFixed(1)}%`);
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${scale})`;
    });
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    isHoveredRef.current = false;

    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }

    const el = cardRef.current;
    if (!el) return;

    // Reset smoothly to flat on pointerleave with a soft 500ms ease curve
    el.style.setProperty(
      "--tilt-transition",
      "500ms cubic-bezier(0.22, 1, 0.36, 1)"
    );
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--s", "1");
    el.style.setProperty("--glare-opacity", "0");
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    el.classList.remove("is-tilting");

    // Clear will-change after reset animation finishes to save GPU memory
    setTimeout(() => {
      if (!isHoveredRef.current && el) {
        el.style.removeProperty("will-change");
      }
    }, 500);
  };

  const glareLight = ACCENT_GLARE_LIGHT[accent];
  const glareDark = ACCENT_GLARE_DARK[accent];

  return (
    <Component
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt-card relative ${className}`}
      style={
        {
          ...style,
          "--glare-color-light": glareLight,
          "--glare-color-dark": glareDark,
        } as React.CSSProperties
      }
    >
      {/* Glare overlay: soft radial gradient centered at cursor */}
      {glare && (
        <div
          className="tilt-glare pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-2xl"
          aria-hidden="true"
        />
      )}
      {children}
    </Component>
  );
}
