/**
 * Paper texture CSS variables for subtle background grain.
 * These can be applied to any element for a tactile "paper" feel.
 */
export const paperTextureCssVars = {
  img: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
  size: '200px 200px',
  mixBlendMode: 'var(--ge-paper-blend)',
  opacity: 'var(--ge-paper-opacity)'
};

/**
 * CSS string for applying paper texture to an element.
 */
export const paperTextureStyles = `
  background-image: ${paperTextureCssVars.img};
  background-repeat: repeat;
  background-size: ${paperTextureCssVars.size};
  mix-blend-mode: ${paperTextureCssVars.mixBlendMode};
  opacity: ${paperTextureCssVars.opacity};
  pointer-events: none;
`;
