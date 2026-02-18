// Gridelve - Core Layout System

// Core Layout Components
export {
  LayoutGrid,
  LayoutSubgrid,
  LayoutGridCondensed,
  type LayoutGridProps,
  type LayoutSubgridProps
} from './core/LayoutGrid';

export {
  GridRule,
  ContentMarginLine,
  CheckeredMargin,
  backgroundImageCheckered,
  backgroundImageCheckeredCss,
  backgroundImageHatched,
  cssDotGrid,
  gridColorSelector
} from './core/GridLines';

export { BasicPageRow, type BasicPageRowProps } from './core/BasicPageRow';
export { CartesianGrid, type CartesianGridProps } from './core/CartesianGrid';

// Utilities
export { generateFluidPxScale, generateFluidFontSize } from './core/fluid-utils';
export { MEDIA_QUERIES, type Breakpoint } from './core/breakpoints';
export { ANIMATIONS } from './core/animations';

// Theme
export {
  GridelveThemeProvider,
  useGridelveTheme,
  type GridelveThemeProviderProps
} from './theme/ThemeProvider';
export {
  type GridelveTheme,
  defaultDarkTheme,
  defaultLightTheme
} from './theme/types';

// Styles
export { GlobalStyle } from './styles/GlobalStyle';
export { paperTextureCssVars, paperTextureStyles } from './styles/textures';
