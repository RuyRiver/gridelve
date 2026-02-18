import styled, { css } from 'styled-components';

import type { GridelveTheme } from '../theme/types';

/**
 * Returns the appropriate grid color based on shade.
 */
export function gridColorSelector(theme: GridelveTheme, shade: 'major' | 'minor'): string {
  return shade === 'major' ? theme.gridColor.major : theme.gridColor.minor;
}

/**
 * Vertical border line at the edge of the content zone.
 */
export const ContentMarginLine = styled.div<{
  'data-bottom'?: boolean;
  'data-minor'?: boolean;
  'data-right'?: boolean;
  'data-top'?: boolean;
}>`
  --border-color: var(--grid-major);

  grid-column: 1;
  border-right: 1px solid var(--border-color);
  align-self: stretch;

  &[data-right] {
    border-right: none;
    border-left: 1px solid var(--border-color);
    grid-column: -2 / span 1;
  }

  &[data-minor] {
    --border-color: var(--grid-minor);
  }

  &[data-top] {
    border-top: 1px solid var(--grid-minor);
  }

  &[data-bottom] {
    border-bottom: 1px solid var(--grid-minor);
  }
`;

/**
 * A 1px vertical line placed at a specific column.
 */
export const GridRule = styled.div<{
  $column?: number;
}>`
  align-self: stretch;
  justify-self: flex-end;
  width: 1px;
  background-color: var(--grid-minor);
  grid-column: ${({ $column }) => $column || 1} !important;
  transform: translateX(50%);
  grid-row: 1 / -1;
`;

/**
 * Generates a checkered pattern background image.
 */
export function backgroundImageCheckered(color: string = 'var(--grid-minor)'): string {
  const fill = encodeURIComponent(color);
  const size = 4;
  const rect1 = `<rect width="${size * 0.5}" height="${size * 0.5}" fill="${fill}" />`;
  const rect2 = `<rect x="${size * 0.5}" y="${size * 0.5}" width="${size * 0.5}" height="${size * 0.5}" fill="${fill}"/>`;
  return `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${rect1}${rect2}</svg>')`;
}

/**
 * CSS helper for applying checkered background.
 */
export const backgroundImageCheckeredCss = css`
  background-image: ${backgroundImageCheckered()};
`;

/**
 * Margin area with a checkered pattern.
 */
export const CheckeredMargin = styled.div`
  position: relative;
  grid-column: 1 / span 1;
  border-right: 1px solid var(--grid-major);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-color: var(--grid-minor);
    -webkit-mask-image: ${backgroundImageCheckered('black')};
    mask-image: ${backgroundImageCheckered('black')};
    -webkit-mask-repeat: repeat;
    mask-repeat: repeat;
  }

  &[data-right] {
    border-left: 1px solid var(--grid-major);
    border-right: unset;
    grid-column: -2 / span 1;
  }

  &[data-border-top='major'] {
    border-top: 1px solid var(--grid-major);
  }

  &[data-border-top='minor'] {
    border-top: 1px solid var(--grid-minor);
  }
`;

/**
 * Generates a hatched background pattern.
 */
export function backgroundImageHatched(): string {
  return `repeating-linear-gradient(
    45deg,
    transparent 0px,
    transparent calc(var(--hatch-size, 6px) - 1px),
    var(--hatch-color, var(--bg-secondary)) calc(var(--hatch-size, 6px) - 1px),
    var(--hatch-color, var(--bg-secondary)) var(--hatch-size, 6px)
  )`;
}

/**
 * CSS helper for dot grid pattern.
 */
export const cssDotGrid = css`
  background-image: radial-gradient(
    var(--grid-minor),
    var(--grid-minor) 1px,
    transparent 1px,
    transparent
  );
  background-size: 6px 6px;
`;
