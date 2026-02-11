/**
 * Minimal theme interface for the Grid Engine.
 * Consumers extend this for their own branding.
 */
export interface GridelveTheme {
  name: 'light' | 'dark' | string;

  gridColor: {
    major: string;
    minor: string;
  };

  highlightColor: string;
  highlightColor05: string;
  highlightColor20: string;

  backgroundColor: string;
}

/**
 * Default dark theme values.
 * These map to the CSS variables defined in GlobalStyle.
 */
export const defaultDarkTheme: GridelveTheme = {
  name: 'dark',
  gridColor: {
    major: 'var(--ge-grid-major)',
    minor: 'var(--ge-grid-minor)'
  },
  highlightColor: 'var(--ge-highlight-color)',
  highlightColor05: 'var(--ge-highlight-color-05)',
  highlightColor20: 'var(--ge-highlight-color-20)',
  backgroundColor: 'var(--ge-bg-primary)'
};

/**
 * Default light theme values.
 */
export const defaultLightTheme: GridelveTheme = {
  name: 'light',
  gridColor: {
    major: 'var(--ge-grid-major)',
    minor: 'var(--ge-grid-minor)'
  },
  highlightColor: 'var(--ge-highlight-color)',
  highlightColor05: 'var(--ge-highlight-color-05)',
  highlightColor20: 'var(--ge-highlight-color-20)',
  backgroundColor: 'var(--ge-bg-primary)'
};
