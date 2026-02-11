import React from 'react';
import { motion } from 'motion/react';
import styled, { css } from 'styled-components';

import { ANIMATIONS } from './animations';
import { CartesianGrid } from './CartesianGrid';
import { CheckeredMargin } from './GridLines';
import { LayoutGridCondensed, LayoutSubgrid } from './LayoutGrid';

const Wrapper = styled(LayoutSubgrid)<{
  $topBorder?: boolean;
}>`
  overflow-x: clip;

  ${({ $topBorder }) =>
    $topBorder &&
    css`
      border-top: 1px solid var(--grid-major);
    `}
`;

const Inner = styled(motion.div)<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  max-width: var(--ge-max-width-page);
  width: 100%;
  padding: var(--ge-row-padding-y) var(--ge-row-padding-x);
  min-width: 0;
  position: relative;
  justify-self: center;

  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      max-width: none;
      padding: 0;
      grid-column: 1 / -1;
    `}

  ${({ $fullWidth }) =>
    !$fullWidth &&
    css`
      @media (max-width: 800px) {
        padding: 60px 0;
        grid-column: 2 / -2;
      }

      @media (max-width: 600px) {
        padding: 40px 0;
      }
    `}
`;

const StyledLayoutGridCondensed = styled(LayoutGridCondensed)`
  position: relative;
`;

export interface BasicPageRowProps {
  cartesianGrid?: boolean;
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
  topBorder?: boolean;
}

/**
 * A standard page row/section with optional technical styling.
 * Includes checkered margins and optional CartesianGrid background.
 */
export const BasicPageRow: React.ComponentType<BasicPageRowProps> = React.memo(
  ({
    children,
    fullWidth = false,
    topBorder = false,
    className,
    cartesianGrid = false
  }) => {
    return (
      <Wrapper $topBorder={topBorder}>
        <CheckeredMargin />
        <StyledLayoutGridCondensed className={className}>
          {cartesianGrid && <CartesianGrid fadeDirection="in" />}
          <Inner {...ANIMATIONS.SimpleFadeIn} $fullWidth={fullWidth}>
            {children}
          </Inner>
        </StyledLayoutGridCondensed>
        <CheckeredMargin data-right />
      </Wrapper>
    );
  }
);
