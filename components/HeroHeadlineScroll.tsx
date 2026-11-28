"use client";

import React, { useEffect, useRef } from "react";
import { ANIMATION_CONFIG } from "@/lib/animation";

export function HeroHeadlineScroll({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Disable completely if user prefers reduced motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    el.style.transformOrigin = "top left";
    el.style.willChange = "transform, opacity";
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const scrollY = window.scrollY || window.pageYOffset;
      const maxDistance = ANIMATION_CONFIG.heroScrollDistance;
      const progress = Math.min(1, Math.max(0, scrollY / maxDistance));

      const isMobile = window.innerWidth < 768;
      const targetMinScale = isMobile ? 0.96 : ANIMATION_CONFIG.heroMinScale;
      const scale = 1 - progress * (1 - targetMinScale);
      const opacity = 1 - progress * (1 - ANIMATION_CONFIG.heroMinOpacity);

      el.style.transform = `translate3d(0, 0, 0) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(4);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={ref} id={id} className={className}>
      {children}
    </div>
  );
}
