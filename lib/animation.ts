/**
 * Central animation configuration for GDG RVCE website.
 * Adjust duration, easing, zoom scales, fade distances, and stagger delays here in one place.
 */
export const ANIMATION_CONFIG = {
  // Durations (in milliseconds) - calm, deliberate zoom-in
  durationDesktop: 520,
  durationMobile: 340,
  staggerDelay: 50, // Smooth cascade without feeling slow

  // Gentle, calm ease-out curve (smooth deceleration, zero bounce)
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",

  // Zoom-in: starts slightly smaller and scales up to 1
  zoomInScaleDesktop: 0.92,
  zoomInScaleMobile: 0.96,

  // Zoom-out: starts slightly larger and settles down to 1
  zoomOutScaleDesktop: 1.06,
  zoomOutScaleMobile: 1.03,

  // Fade-up: starts shifted downward and settles to 0
  fadeUpDistanceDesktop: 16,
  fadeUpDistanceMobile: 12,

  // IntersectionObserver parameters:
  // slight margin so cards zoom in smoothly as they enter from top or bottom
  threshold: 0.02,
  rootMargin: "20px 0px 20px 0px",

  // Hero scroll dampening
  heroScrollDistance: 420,
  heroMinScale: 0.92,
  heroMinOpacity: 0.65,
} as const;

export type RevealVariant = "zoom-in" | "zoom-out" | "fade-up";
