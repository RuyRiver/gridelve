/**
 * Viewport breakpoints for responsive design.
 * Used by fluid-utils for calculating responsive scales.
 */
export const MEDIA_QUERIES = {
  MOBILE: 450,
  SMALL: 600,
  MEDIUM: 800,
  LARGE: 1000,
  EXTRA_LARGE: 1250
} as const;

export type Breakpoint = keyof typeof MEDIA_QUERIES;
