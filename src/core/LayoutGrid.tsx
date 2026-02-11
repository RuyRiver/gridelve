import styled from 'styled-components';

export interface LayoutGridProps {
  /**
   * Defines the total number of columns for the grid.
   * @default 12
   */
  columns?: number;
}

/**
 * The "Engine" of the layout.
 * Creates a 3-track grid: [Left Margin] [Content Zone] [Right Margin].
 * The Content Zone is divided into `columns` equal tracks.
 *
 * @example
 * ```tsx
 * <LayoutGrid columns={12}>
 *   <LayoutSubgrid>
 *     <MyComponent />
 *   </LayoutSubgrid>
 * </LayoutGrid>
 * ```
 */
export const LayoutGrid = styled.div<LayoutGridProps>`
  --columns: ${({ columns }) => columns || 12};
  --content-width: min(var(--ge-grid-width-limit), var(--ge-max-width-grid));
  --content: repeat(var(--columns), calc(var(--content-width) / var(--columns)));

  display: grid;
  grid-template-columns: 1fr var(--content) 1fr;
  gap: 0;

  :where(& > *) {
    grid-column: 2 / -2;
  }
`;

export interface LayoutSubgridProps {
  /**
   * If true, stacks on the same grid row as siblings (for layering).
   */
  'data-pile'?: boolean;
  
  /**
   * If true, uses individual columns instead of subgrid.
   */
  'data-content-grid'?: boolean;
}

/**
 * Inherits the exact grid lines from the nearest LayoutGrid ancestor.
 *
 * @warning MUST be a direct child of LayoutGrid or another LayoutSubgrid.
 *          Wrapping in a non-grid container will break subgrid inheritance.
 */
export const LayoutSubgrid = styled.div<LayoutSubgridProps>`
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;

  &[data-pile] {
    grid-row: 1 / -1;
  }

  &[data-content-grid] {
    grid-column: 2 / -2;
    grid-template-columns: repeat(var(--columns), 1fr);

    & > * {
      grid-column: 1 / -1;
    }
  }

  [data-content-grid]:where(& > *) {
    grid-column: 1 / -1;
  }

  :where(& > *) {
    grid-column: 2 / -2;
  }
`;

/**
 * A narrower variant of LayoutGrid for condensed content areas.
 */
export const LayoutGridCondensed = styled(LayoutGrid)`
  --content-width: min(var(--ge-grid-condensed-limit), var(--ge-max-width-grid-condensed));
  grid-column: 2 / -2;
`;
