import { createGlobalStyle } from 'styled-components';

/**
 * Global styles for the Grid Engine.
 * Includes CSS reset, layer definitions, and base styles.
 * 
 * Consumers MUST define the CSS variables in :root before using.
 */
export const GlobalStyle = createGlobalStyle`
  @layer reset, base, grid, utility;

  @layer reset {
    *,
    *::before,
    *::after {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html, body, div, span, h1, h2, h3, h4, h5, h6, p, 
    a, img, ul, ol, li, table, tr, th, td, article, 
    aside, footer, header, main, nav, section {
      margin: 0;
      padding: 0;
      border: 0;
      font-size: 100%;
      font: inherit;
      vertical-align: baseline;
    }

    article, aside, footer, header, main, nav, section {
      display: block;
    }

    ol, ul {
      list-style: none;
    }

    table {
      border-collapse: collapse;
      border-spacing: 0;
    }
  }

  @layer base {
    html {
      scroll-behavior: smooth;
    }

    html, body {
      background-color: var(--bg-primary);
      color: var(--fg-primary, #e4e6ec);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    * {
      box-sizing: border-box;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    *:focus-visible {
      outline: 2px solid var(--highlight-color);
      outline-offset: 2px;
    }

    *::selection {
      background: var(--highlight-color-20);
    }

    p {
      margin-bottom: 1em;
    }

    p:last-child {
      margin-bottom: 0;
    }
  }

  @layer grid {
    :root {
      /* 
       * Gridelve Engine Defaults 
       * These are the "Invisible Defaults" that make the engine work out-of-the-box.
       * Override these in your app's global CSS to customize the look.
       */

      /* Grid Dimensions & Spacing */
      --max-width-grid: 1840px;
      --max-width-grid-condensed: 1536px;
      --max-width-page: 1240px;
      --row-padding-y: 80px;
      --row-padding-x: 40px;
      --grid-width-limit: 96%;
      --grid-condensed-limit: calc(100% - 24px);
      
      /* Grid Colors */
      --grid-major: var(--border);
      --grid-minor: color-mix(in srgb, var(--destructive), transparent 50%);
      
      /* Backgrounds */
      --bg-primary: var(--background);
      --bg-secondary: var(--card);
      
      /* Highlight Colors */
      --highlight-color: var(--primary-authority);
      --highlight-color-05: color-mix(var(--highlight-color) 5%, transparent);
      --highlight-color-20: color-mix(var(--highlight-color) 20%, transparent);

      /* Typography Slots */
      --font-sans: 'Inter', ui-sans-serif, system-ui, sans-serif;
      --font-serif: 'Playfair Display', ui-serif, Georgia, serif;
      --font-mono: 'JetBrains Mono', ui-monospace, monospace;

      /* Technical Elements */
      --cartesian-size: 32px;
      --paper-opacity: 0.15;
      --paper-blend: overlay;
    }
  }

  @layer utility {
    .sr-only {
      position: absolute;
      left: -10000px;
      top: auto;
      width: 1px;
      height: 1px;
      overflow: hidden;
    }
  }
`;
