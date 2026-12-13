/**
 * Design tokens for JavaScript: the same values as `design-tokens.css`, for
 * GSAP and Motion, which need numbers instead of custom properties.
 *
 * Keep this file and `design-tokens.css` in step. Nothing else owns motion.
 */

/** [x1, y1, x2, y2] — a cubic-bezier curve. */
export type Bezier = [number, number, number, number];

export const motion = {
  /** Seconds, for GSAP and Motion. */
  duration: {
    instant: 0,
    fast: 0.14,
    base: 0.2,
    slow: 0.42,
    reveal: 0.7,
  },
  ease: {
    standard: [0.2, 0.6, 0.2, 1] as Bezier,
    soft: [0.21, 0.47, 0.32, 1] as Bezier,
    swift: [0.77, 0, 0.175, 1] as Bezier,
    spring: [0.34, 1.56, 0.61, 1.41] as Bezier,
  },
  /** Named GSAP eases that match the curves above. */
  gsap: {
    soft: "power2.out",
    swift: "expo.inOut",
  },
  /** Stagger between siblings, in seconds. */
  stagger: 0.08,
  /** Reveal travel, in pixels. Small on purpose. */
  distance: 14,
} as const;

export const radius = {
  xs: 3,
  sm: 4,
  md: 6,
} as const;

/** Layout numbers in pixels, for scripted measurements. */
export const layout = {
  pageMax: 1184,
  pageMaxWide: 1408,
  navHeight: 52,
  navTop: 20,
  navMax: 896,
} as const;
