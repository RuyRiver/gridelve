import { useRef } from 'react';
import styled, { css } from 'styled-components';

const UnitGrid = styled.div`
  grid-column: 1 / -1;
  position: absolute;
  inset: 0;
  mask-image: linear-gradient(
      to right,
      transparent,
      transparent calc(100% - 1px),
      white calc(100% - 1px),
      white
    ),
    linear-gradient(
      to bottom,
      transparent,
      transparent calc(100% - 1px),
      white calc(100% - 1px),
      white
    );
  mask-size: var(--ge-cartesian-size) var(--ge-cartesian-size);
  mask-position: bottom center;
`;

const RadialGradient = styled.div<{ $fadeDirection: 'in' | 'out' }>`
  position: absolute;
  inset: 0;

  ${({ $fadeDirection }) =>
    $fadeDirection === 'out'
      ? css`
          background-image: radial-gradient(
            circle at 50% 50%,
            var(--highlight-color-05),
            var(--highlight-color-20) 50%
          );
        `
      : css`
          background-image: radial-gradient(
            circle at 50% 50%,
            var(--highlight-color-05) 50%,
            var(--highlight-color-20)
          );
        `}
`;

const UnitGridMask = styled.div`
  position: absolute;
  inset: 0;
  mask-image: ${() => {
    const length = 100;
    const stops = Array.from({ length }, (_, i) => i / (length - 1)).map(
      p => `rgba(255 255 255 / ${p}) ${p * 85 + 10}%`
    );
    return `linear-gradient(to bottom, ${stops.join(', ')}, transparent)`;
  }};
  mask-composite: intersect;
`;

export interface CartesianGridProps {
  className?: string;
  fadeDirection?: 'in' | 'out';
}

/**
 * A technical coordinate grid background.
 * Creates a "blueprint" aesthetic with a subtle radial highlight.
 */
export function CartesianGrid({
  fadeDirection = 'in',
  className
}: CartesianGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <UnitGrid ref={gridRef} className={className}>
      <UnitGridMask>
        <RadialGradient $fadeDirection={fadeDirection} />
      </UnitGridMask>
    </UnitGrid>
  );
}
