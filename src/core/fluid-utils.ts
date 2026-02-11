import { calculateSpaceScale, calculateTypeScale } from 'utopia-core';

import { MEDIA_QUERIES } from './breakpoints';

/**
 * Generates a fluid pixel scale for spacing that smoothly
 * transitions between min and max values across viewport sizes.
 */
export function generateFluidPxScale(min: number, max: number): string {
  const scale = calculateSpaceScale({
    minWidth: MEDIA_QUERIES.MOBILE,
    maxWidth: MEDIA_QUERIES.EXTRA_LARGE,
    minSize: min,
    maxSize: max
  });

  return scale.sizes[0].clampPx;
}

/**
 * Generates a fluid font size that smoothly transitions
 * between min and max values across viewport sizes.
 */
export function generateFluidFontSize(
  min: number,
  max: number,
  opts?: { maxWidth?: number; minWidth?: number }
): string {
  const scale = calculateTypeScale({
    minWidth: opts?.minWidth || MEDIA_QUERIES.MOBILE,
    maxWidth: opts?.maxWidth || MEDIA_QUERIES.EXTRA_LARGE,
    minFontSize: min,
    maxFontSize: max,
    minTypeScale: 1,
    maxTypeScale: 1
  });

  return scale.find(step => step.step === 0)!.clamp;
}
