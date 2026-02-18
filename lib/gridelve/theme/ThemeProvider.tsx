import React, { createContext, useContext, type PropsWithChildren } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

import { defaultDarkTheme, type GridelveTheme } from './types';

const GridelveContext = createContext<GridelveTheme>(defaultDarkTheme);

export interface GridelveThemeProviderProps {
  theme?: GridelveTheme;
}

/**
 * Provides the Grid Engine theme to all child components.
 * Wraps styled-components ThemeProvider for compatibility.
 */
export function GridelveThemeProvider({
  children,
  theme = defaultDarkTheme
}: PropsWithChildren<GridelveThemeProviderProps>) {
  return (
    <GridelveContext.Provider value={theme}>
      <StyledThemeProvider theme={theme}>
        {children}
      </StyledThemeProvider>
    </GridelveContext.Provider>
  );
}

/**
 * Hook to access the current Grid Engine theme.
 */
export function useGridelveTheme(): GridelveTheme {
  return useContext(GridelveContext);
}
