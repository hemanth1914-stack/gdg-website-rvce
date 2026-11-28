"use client";

import React, { useEffect, useRef } from "react";

/**
 * ============================================================
 * TUNING CONFIGURATION FOR HERO DOT FIELD
 * Polar concentric rings expanding edge-to-edge across the screen
 * with rich contrast in both light and dark modes, center filling,
 * tight text-content bounding culling, and smooth scroll fade.
 * ============================================================
 */
export const FADE_BOTTOM_PX = 120; // Soft bottom edge fade-out (px)

export const HERO_DOT_CONFIG = {
  RING_START: 24, // Inner radius (starts near center so channel is populated)
  RING_END: 620, // Base ring end (dynamically scaled up to cover screen width)
  PEAK_NEAR: 120, // Inner boundary of highest opacity band
  PEAK_FAR: 540, // Outer boundary of highest opacity band
  ARC_SPACING: 58, // Arc length spacing between dashes on desktop (px)
  ARC_SPACING_MOBILE: 100, // Arc length spacing on mobile (<768px)
  DASH_LENGTH: 4.5, // Base dash length in px (crisp & defined)
  DASH_WIDTH: 2.2, // Dash line thickness in px (solid color visibility)
  MAX_ALPHA_LIGHT: 0.85, // Vibrant, high-contrast opacity in light mode
  MAX_ALPHA_DARK: 0.58, // Glowing pastel opacity in dark mode
  MAX_CENTER_OFFSET: 90, // Maximum drift of ring centre towards pointer (px)
  POINTER_EASE: 0.06, // Smooth lerp factor for pointer & ring centre following
  MAX_DOTS: 800, // Maximum dots cap on wide screens
  MAX_DOTS_MOBILE: 180, // Maximum dots cap on mobile
  SCROLL_FADE_RATIO: 0.75, // Fades completely to 0 over 75% of hero height
} as const;

interface PolarDot {
  radius: number;
  angle: number;
  currentX: number;
  currentY: number;
  rotation: number;
}

type RGB = [number, number, number];

interface ThemeColors {
  red: RGB;
  yellow: RGB;
  green: RGB;
  blue: RGB;
  purple: RGB;
}

// Deterministic pseudo-random generator (LCG)
function createSeededRandom(seed = 123456789) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// Parse hex or rgb string to [r, g, b]
function parseColorToRgb(str: string, fallback: RGB): RGB {
  if (!str) return fallback;
  const s = str.trim();
  if (s.startsWith("#")) {
    let hex = s.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length === 6) {
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ];
    }
  }
  const match = s.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (match) {
    return [parseInt(match[1], 10), parseInt(match[2], 10), parseInt(match[3], 10)];
  }
  return fallback;
}

// Helper to blend two RGB colors
function lerpColor(c1: RGB, c2: RGB, t: number): RGB {
  return [
    Math.round(c1[0] + (c2[0] - c1[0]) * t),
    Math.round(c1[1] + (c2[1] - c1[1]) * t),
    Math.round(c1[2] + (c2[2] - c1[2]) * t),
  ];
}

// Read colors from document computed style
function getThemeColors(): ThemeColors {
  if (typeof window === "undefined") {
    return {
      red: [234, 67, 53],
      yellow: [249, 171, 0],
      green: [30, 142, 62],
      blue: [26, 115, 232],
      purple: [147, 52, 230],
    };
  }

  const root = document.documentElement;
  const isDark = root.classList.contains("dark");
  const computed = getComputedStyle(root);

  if (isDark) {
    // Dark mode pastel tones that glow on dark backgrounds
    const red = parseColorToRgb(computed.getPropertyValue("--red"), [242, 139, 130]);
    const yellow = parseColorToRgb(computed.getPropertyValue("--yellow"), [253, 214, 99]);
    const green = parseColorToRgb(computed.getPropertyValue("--green"), [129, 201, 149]);
    const blue = parseColorToRgb(computed.getPropertyValue("--blue"), [138, 180, 248]);
    const purple = lerpColor(blue, red, 0.45);
    return { red, yellow, green, blue, purple };
  }

  // Light mode: vibrant Google brand colors tuned for high contrast on light/cream backgrounds
  // Red: Google Red #EA4335 [234, 67, 53]
  // Yellow: Luminous Google Gold #F9AB00 [249, 171, 0] (Google's vibrant golden-yellow)
  // Green: Google Forest Green #1E8E3E [30, 142, 62]
  // Blue: Google Blue #1A73E8 [26, 115, 232]
  // Purple: Rich Google Purple #9334E6 [147, 52, 230]
  const red = parseColorToRgb(computed.getPropertyValue("--red"), [234, 67, 53]);
  const yellow: RGB = [249, 171, 0]; // Luminous golden-yellow for light backgrounds
  const green = parseColorToRgb(computed.getPropertyValue("--green"), [30, 142, 62]);
  const blue = parseColorToRgb(computed.getPropertyValue("--blue"), [26, 115, 232]);
  const purple: RGB = [147, 52, 230];
  return { red, yellow, green, blue, purple };
}

// Map angle around center [0, 1] through Red -> Yellow -> Green -> Blue -> Purple -> Red
function getColorForAngle(angleNorm: number, colors: ThemeColors): RGB {
  let t = angleNorm % 1;
  if (t < 0) t += 1;

  if (t < 0.25) {
    return lerpColor(colors.red, colors.yellow, t / 0.25);
  } else if (t < 0.5) {
    return lerpColor(colors.yellow, colors.green, (t - 0.25) / 0.25);
  } else if (t < 0.75) {
    return lerpColor(colors.green, colors.blue, (t - 0.5) / 0.25);
  } else if (t < 0.88) {
    return lerpColor(colors.blue, colors.purple, (t - 0.75) / 0.13);
  } else {
    return lerpColor(colors.purple, colors.red, (t - 0.88) / 0.12);
  }
}

export function HeroDotField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const heroSection = canvas.closest("section");
    if (!heroSection) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dynamicRingEnd: number = HERO_DOT_CONFIG.RING_END;
    let dots: PolarDot[] = [];
    let rafId: number | null = null;
    let isIntersecting = true;
    let isTabVisible = document.visibilityState === "visible";
    let isHovering = false;
    let themeColors = getThemeColors();
    let isDark = document.documentElement.classList.contains("dark");

    // Center coordinates and drift state
    const ringCenter = {
      baseX: 0,
      baseY: 0,
      currentX: 0,
      currentY: 0,
      targetOffsetX: 0,
      targetOffsetY: 0,
      offsetX: 0,
      offsetY: 0,
    };

    // Actual pointer coordinates (in hero coordinates)
    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
    };

    // Headline block bounds relative to heroSection (measures actual text elements)
    const textBounds = {
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
    };

    function updateTextBounds() {
      const textBlock = document.getElementById("hero-headline-block");
      if (!textBlock || !heroSection) return;
      const heroRect = heroSection.getBoundingClientRect();

      // Measure actual text content rather than the full 6-column grid container
      const heading = textBlock.querySelector("h1");
      const ctas = textBlock.querySelector("div.flex");
      const subline = textBlock.querySelector("p:nth-of-type(2)");

      // Use Range to measure the exact rendered text glyph boundaries rather than block container width
      let sublineRect: DOMRect | null = null;
      if (subline) {
        const range = document.createRange();
        range.selectNodeContents(subline);
        sublineRect = range.getBoundingClientRect();
      }

      let headingRect: DOMRect | null = null;
      if (heading) {
        const range = document.createRange();
        range.selectNodeContents(heading);
        headingRect = range.getBoundingClientRect();
      }

      const rects = [
        headingRect,
        ctas?.getBoundingClientRect(),
        sublineRect,
      ].filter(Boolean) as DOMRect[];

      if (rects.length > 0) {
        const left = Math.min(...rects.map((r) => r.left));
        const top = Math.min(...rects.map((r) => r.top));
        const right = Math.max(...rects.map((r) => r.right));
        const bottom = Math.max(...rects.map((r) => r.bottom));

        textBounds.left = left - heroRect.left;
        textBounds.top = top - heroRect.top;
        textBounds.right = right - heroRect.left;
        textBounds.bottom = bottom - heroRect.top;
      } else {
        const textRect = textBlock.getBoundingClientRect();
        textBounds.left = textRect.left - heroRect.left;
        textBounds.top = textRect.top - heroRect.top;
        textBounds.right = textRect.right - heroRect.left;
        textBounds.bottom = textRect.bottom - heroRect.top;
      }
    }

    function initDots() {
      const isMobile = width < 768;
      const arcSpacing = isMobile
        ? HERO_DOT_CONFIG.ARC_SPACING_MOBILE
        : HERO_DOT_CONFIG.ARC_SPACING;
      const maxDots = isMobile
        ? HERO_DOT_CONFIG.MAX_DOTS_MOBILE
        : HERO_DOT_CONFIG.MAX_DOTS;

      // Expand ring boundary dynamically to reach extreme left, right, and corners
      const screenCornerDist = Math.hypot(width * 0.5, height * 0.5) + 60;
      dynamicRingEnd = Math.max(HERO_DOT_CONFIG.RING_END, screenCornerDist);

      const rng = createSeededRandom(429496729);
      dots = [];

      let r = HERO_DOT_CONFIG.RING_START;
      let spacing = 38;

      // Concentric rings starting at 24px and growing outward
      while (r <= dynamicRingEnd && dots.length < maxDots) {
        const circumference = 2 * Math.PI * r;
        const count = Math.round(circumference / arcSpacing);

        for (let j = 0; j < count; j++) {
          if (dots.length >= maxDots) break;

          const baseAngle = (j / count) * 2 * Math.PI;
          // Deterministic small seeded jitter
          const jitterR = (rng() - 0.5) * 6; // ±3px radial jitter
          const jitterAngle = ((rng() - 0.5) * (arcSpacing / r)) * 0.35; // organic angular jitter

          const rad = Math.max(HERO_DOT_CONFIG.RING_START, r + jitterR);
          const ang = baseAngle + jitterAngle;

          dots.push({
            radius: rad,
            angle: ang,
            currentX: 0,
            currentY: 0,
            rotation: 0,
          });
        }

        r += spacing;
        spacing += 5;
      }
    }

    function resize() {
      if (!canvas || !heroSection) return;
      const rect = heroSection.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Ring centre starts at the middle of the full-width hero section
      ringCenter.baseX = width * 0.5;
      ringCenter.baseY = height * 0.5;
      ringCenter.currentX = ringCenter.baseX;
      ringCenter.currentY = ringCenter.baseY;

      initDots();
      updateTextBounds();
    }

    // Pointer events on the hero section (covers full screen width)
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const heroRect = heroSection.getBoundingClientRect();
      const px = e.clientX - heroRect.left;
      const py = e.clientY - heroRect.top;
      pointer.targetX = px;
      pointer.targetY = py;

      // Limit center offset to MAX_CENTER_OFFSET (90px)
      const maxOffset = HERO_DOT_CONFIG.MAX_CENTER_OFFSET;
      ringCenter.targetOffsetX = Math.max(
        -maxOffset,
        Math.min(maxOffset, px - ringCenter.baseX)
      );
      ringCenter.targetOffsetY = Math.max(
        -maxOffset,
        Math.min(maxOffset, py - ringCenter.baseY)
      );

      isHovering = true;
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      onPointerMove(e);
    };

    const onPointerLeave = () => {
      isHovering = false;
      pointer.targetX = -9999;
      pointer.targetY = -9999;
    };

    heroSection.addEventListener("pointermove", onPointerMove, { passive: true });
    heroSection.addEventListener("pointerenter", onPointerEnter, { passive: true });
    heroSection.addEventListener("pointerleave", onPointerLeave, { passive: true });

    // Watch theme changes on <html>
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
      themeColors = getThemeColors();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // Check prefers-reduced-motion
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function renderFrame(time: number, isStatic = false) {
      if (!ctx || width <= 0 || height <= 0) return;

      // Smooth scroll-driven fade: as user scrolls down, hero field fades away smoothly
      const scrollY =
        typeof window !== "undefined"
          ? window.scrollY || window.pageYOffset || 0
          : 0;
      const fadeDistance = Math.max(250, height * HERO_DOT_CONFIG.SCROLL_FADE_RATIO);
      const scrollProgress = Math.min(1, Math.max(0, scrollY / fadeDistance));
      // Smooth cubic ease curve for fading away as scroll progresses
      const scrollAlphaFactor =
        1 - scrollProgress * scrollProgress * (3 - 2 * scrollProgress);

      // If scrolled past the fade threshold, clear canvas and skip heavy rendering
      if (scrollAlphaFactor <= 0.005) {
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, width, height);
        ctx.restore();
        return;
      }

      // When pointer is outside or on touch, center drifts along a gentle 30px Lissajous curve
      if (!isHovering && !isStatic) {
        ringCenter.targetOffsetX =
          Math.sin(time * 0.0008) * 15 + Math.cos(time * 0.0004) * 6;
        ringCenter.targetOffsetY =
          Math.cos(time * 0.0006) * 15 + Math.sin(time * 0.0003) * 6;
      }

      // Ease ring center offset towards target
      if (!isStatic) {
        ringCenter.offsetX +=
          (ringCenter.targetOffsetX - ringCenter.offsetX) *
          HERO_DOT_CONFIG.POINTER_EASE;
        ringCenter.offsetY +=
          (ringCenter.targetOffsetY - ringCenter.offsetY) *
          HERO_DOT_CONFIG.POINTER_EASE;
        ringCenter.currentX = ringCenter.baseX + ringCenter.offsetX;
        ringCenter.currentY = ringCenter.baseY + ringCenter.offsetY;

        // Smooth pointer lerp
        pointer.x += (pointer.targetX - pointer.x) * HERO_DOT_CONFIG.POINTER_EASE;
        pointer.y += (pointer.targetY - pointer.y) * HERO_DOT_CONFIG.POINTER_EASE;
      } else {
        ringCenter.currentX = ringCenter.baseX;
        ringCenter.currentY = ringCenter.baseY;
        pointer.x = -9999;
        pointer.y = -9999;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const curCenterX = ringCenter.currentX;
      const curCenterY = ringCenter.currentY;
      const px = pointer.x;
      const py = pointer.y;

      const maxAlpha = isDark
        ? HERO_DOT_CONFIG.MAX_ALPHA_DARK
        : HERO_DOT_CONFIG.MAX_ALPHA_LIGHT;
      const ringStart = HERO_DOT_CONFIG.RING_START;
      const peakNear = HERO_DOT_CONFIG.PEAK_NEAR;
      const peakFar = HERO_DOT_CONFIG.PEAK_FAR;
      const maxSteer = (20 * Math.PI) / 180; // Up to 20 degrees steering toward pointer

      ctx.lineWidth = HERO_DOT_CONFIG.DASH_WIDTH;
      ctx.lineCap = "round";

      let drawnCount = 0;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];

        // Base unpushed coordinates on canvas
        const baseX = curCenterX + dot.radius * Math.cos(dot.angle);
        const baseY = curCenterY + dot.radius * Math.sin(dot.angle);

        // Repel within 90px of actual pointer (subtle push up to 14px)
        let targetX = baseX;
        let targetY = baseY;
        const dxp = baseX - px;
        const dyp = baseY - py;
        const distToPointer = Math.hypot(dxp, dyp);

        if (isHovering && distToPointer < 90 && distToPointer > 0) {
          const push = Math.pow(1 - distToPointer / 90, 2) * 14;
          targetX = baseX + (dxp / distToPointer) * push;
          targetY = baseY + (dyp / distToPointer) * push;
        }

        // Spring back smoothly
        if (!isStatic) {
          dot.currentX += (targetX - dot.currentX) * 0.16;
          dot.currentY += (targetY - dot.currentY) * 0.16;
        } else {
          dot.currentX = targetX;
          dot.currentY = targetY;
        }

        const curX = dot.currentX;
        const curY = dot.currentY;

        // Skip anything completely outside hero canvas bounds
        if (curX < -12 || curX > width + 12 || curY < -12 || curY > height + 12) {
          continue;
        }

        // Skip any dash that falls directly on the actual text elements plus 10px padding
        if (
          curX >= textBounds.left - 10 &&
          curX <= textBounds.right + 10 &&
          curY >= textBounds.top - 10 &&
          curY <= textBounds.bottom + 10
        ) {
          continue;
        }

        // Distance from current ring center
        const distFromCenter = Math.hypot(curX - curCenterX, curY - curCenterY);

        // Skip dashes under ringStart (24px), and outside dynamicRingEnd
        if (distFromCenter < ringStart || distFromCenter > dynamicRingEnd) {
          continue;
        }

        // Opacity distribution: center channel is active, peaks in 120-540px band
        let radialFactor = 0;
        if (distFromCenter < peakNear) {
          // Smooth ramp from 0.65 at ringStart up to 1.0 at peakNear so center is lively
          const t = Math.max(0, (distFromCenter - ringStart) / (peakNear - ringStart));
          radialFactor = 0.65 + 0.35 * (t * t * (3 - 2 * t));
        } else if (distFromCenter <= peakFar) {
          // Peak band
          radialFactor = 1.0;
        } else {
          // Smooth gradual fade toward the screen edges
          const t = Math.max(
            0,
            (dynamicRingEnd - distFromCenter) / (dynamicRingEnd - peakFar)
          );
          // Retain a solid presence (~0.35 floor) at the extreme left and right
          radialFactor = Math.max(0.35, t * t * (3 - 2 * t));
        }

        let alpha = maxAlpha * radialFactor * scrollAlphaFactor;

        // Soft bottom edge fade so dots smoothly melt into the next section
        if (FADE_BOTTOM_PX > 0 && curY > height - FADE_BOTTOM_PX) {
          const bottomFactor = Math.max(0, (height - curY) / FADE_BOTTOM_PX);
          alpha *= bottomFactor * bottomFactor * (3 - 2 * bottomFactor);
        }

        // Skip faint dashes to save draw calls
        if (alpha < 0.02) continue;

        // Radial angle pointing outward from ring centre
        const radialAngle = Math.atan2(curY - curCenterY, curX - curCenterX);

        // Steering rotation (up to 20 degrees) easing toward pointer
        if (isHovering && !isStatic && distToPointer < 360) {
          const pointerAngle = Math.atan2(py - curY, px - curX);
          let diff = pointerAngle - radialAngle;
          while (diff < -Math.PI) diff += 2 * Math.PI;
          while (diff > Math.PI) diff -= 2 * Math.PI;

          const steerInfluence = Math.max(0, 1 - distToPointer / 360);
          const targetSteer =
            Math.max(-maxSteer, Math.min(maxSteer, diff)) * steerInfluence;
          dot.rotation += (targetSteer - dot.rotation) * 0.12;
        } else if (!isStatic) {
          dot.rotation += (0 - dot.rotation) * 0.1;
        } else {
          dot.rotation = 0;
        }

        const finalAngle = radialAngle + dot.rotation;

        // Colour by angle around the centre through Google brand colours
        const normAngle = (radialAngle + Math.PI) / (2 * Math.PI);
        const [r, g, b] = getColorForAngle(normAngle, themeColors);

        // Dash length: 3.8 to 4.8px, slightly smaller farther from peak band
        const dashLength = HERO_DOT_CONFIG.DASH_LENGTH * (0.85 + 0.15 * radialFactor);
        const halfLen = dashLength * 0.5;

        ctx.save();
        ctx.translate(curX, curY);
        ctx.rotate(finalAngle);

        ctx.beginPath();
        ctx.moveTo(-halfLen, 0);
        ctx.lineTo(halfLen, 0);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.stroke();

        ctx.restore();
        drawnCount++;
      }

      if (typeof window !== "undefined") {
        (window as unknown as { __heroDashesDrawn?: number }).__heroDashesDrawn =
          drawnCount;
        if (canvas) {
          canvas.dataset.dashesDrawn = String(drawnCount);
        }
      }

      ctx.restore();
    }

    function loop(timestamp: number) {
      if (!isIntersecting || !isTabVisible) {
        rafId = null;
        return;
      }

      renderFrame(timestamp);
      rafId = requestAnimationFrame(loop);
    }

    function startLoop() {
      if (reducedMotionQuery.matches) {
        renderFrame(0, true);
      }
      if (rafId === null && isIntersecting && isTabVisible) {
        rafId = requestAnimationFrame(loop);
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    // Passive scroll handler to keep frame loop alert during fast scrolling
    const onScroll = () => {
      if (isIntersecting && isTabVisible && !reducedMotionQuery.matches) {
        if (rafId === null) {
          rafId = requestAnimationFrame(loop);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotionQuery.matches) {
        renderFrame(0, true);
      }
    });
    resizeObserver.observe(heroSection);

    // IntersectionObserver to STOP animation loop when hero leaves viewport
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isIntersecting = entry.isIntersecting;
          if (isIntersecting) {
            updateTextBounds();
            startLoop();
          } else {
            stopLoop();
          }
        }
      },
      { threshold: 0 }
    );
    intersectionObserver.observe(heroSection);

    // Tab visibility handling
    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      if (isTabVisible && isIntersecting) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Handle prefers-reduced-motion toggle dynamically
    const onMotionPreferenceChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        stopLoop();
        renderFrame(0, true);
      } else {
        startLoop();
      }
    };
    reducedMotionQuery.addEventListener("change", onMotionPreferenceChange);

    // Initial setup
    resize();
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionQuery.removeEventListener("change", onMotionPreferenceChange);
      heroSection.removeEventListener("pointermove", onPointerMove);
      heroSection.removeEventListener("pointerenter", onPointerEnter);
      heroSection.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
