"use client";

import React from "react";
import styled, { css } from "styled-components";
import { motion } from "motion/react";

import StyledComponentsRegistry from "@/lib/gridelve/StyledComponentsRegistry";
import {
  LayoutGrid,
  LayoutSubgrid,
  LayoutGridCondensed,
  BasicPageRow,
  GridRule,
  ContentMarginLine,
  CheckeredMargin,
  CartesianGrid,
  GridelveThemeProvider,
  GlobalStyle,
  generateFluidPxScale,
  generateFluidFontSize,
  ANIMATIONS,
  paperTextureCssVars,
  paperTextureStyles,
} from "@/lib/gridelve";

import "./gridelve-tokens.css";

/* ─── Shared Styled Helpers ─── */

const SectionLabel = styled.span`
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--highlight-color);
  margin-bottom: 8px;
`;

const SectionTitle = styled.h2`
  font-family: var(--font-serif);
  font-size: ${generateFluidFontSize(28, 48)};
  color: var(--fg-primary);
  margin-bottom: 16px;
  line-height: 1.15;
`;

const SectionDescription = styled.p`
  font-family: var(--font-sans);
  font-size: ${generateFluidFontSize(14, 16)};
  color: var(--fg-primary);
  opacity: 0.7;
  max-width: 640px;
  line-height: 1.6;
`;

const DemoBox = styled.div`
  outline: 1px solid var(--grid-major);
  padding: ${generateFluidPxScale(16, 32)};
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--fg-primary);
  text-align: center;
  position: relative;
  background: var(--bg-secondary);
`;

const CodeSnippet = styled.code`
  font-family: var(--font-mono);
  font-size: 12px;
  background: var(--bg-secondary);
  padding: 2px 6px;
  outline: 1px solid var(--grid-minor);
  color: var(--highlight-color);
`;

const ColumnLabel = styled.div`
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--fg-primary);
  opacity: 0.4;
  text-align: center;
  padding: 4px 0;
`;

/* ─── Paper Texture Overlay ─── */

const PaperOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-image: ${paperTextureCssVars.img};
  background-repeat: repeat;
  background-size: ${paperTextureCssVars.size};
  mix-blend-mode: ${paperTextureCssVars.mixBlendMode};
  opacity: ${paperTextureCssVars.opacity};
  pointer-events: none;
  z-index: 1;
`;

/* ─── Animation Card ─── */

const AnimCard = styled(motion.div)`
  outline: 1px solid var(--grid-major);
  padding: ${generateFluidPxScale(24, 40)};
  text-align: center;
  background: var(--bg-secondary);
  position: relative;
`;

/* ─── Fluid Demo ─── */

const FluidText = styled.p`
  font-family: var(--font-sans);
  font-size: ${generateFluidFontSize(16, 40)};
  color: var(--fg-primary);
  line-height: 1.3;
`;

const FluidSpacingBox = styled.div`
  background: var(--highlight-color-05);
  border: 1px dashed var(--highlight-color);
  padding: ${generateFluidPxScale(8, 48)};
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-primary);
  text-align: center;
`;

/* ─── Textured Card ─── */

const TexturedCard = styled.div`
  position: relative;
  background: var(--bg-secondary);
  outline: 1px solid var(--grid-major);
  padding: ${generateFluidPxScale(24, 48)};
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: ${paperTextureCssVars.img};
    background-repeat: repeat;
    background-size: ${paperTextureCssVars.size};
    mix-blend-mode: ${paperTextureCssVars.mixBlendMode};
    opacity: ${paperTextureCssVars.opacity};
    pointer-events: none;
  }
`;

const TextureOverlay = styled.div`
  position: absolute;
  inset: 0;
  ${paperTextureStyles}
`;

/* ─── Full-Width Hero Wrapper ─── */

const HeroContent = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: ${generateFluidPxScale(60, 120)} ${generateFluidPxScale(16, 40)};
  position: relative;
  z-index: 2;
  grid-column: 2 / -2;
`;

const HeroTitle = styled.h1`
  font-family: var(--font-serif);
  font-size: ${generateFluidFontSize(40, 80)};
  color: var(--fg-primary);
  line-height: 1.05;
  margin-bottom: 16px;
`;

const HeroSubtitle = styled.p`
  font-family: var(--font-mono);
  font-size: ${generateFluidFontSize(12, 16)};
  color: var(--fg-primary);
  opacity: 0.5;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

/* ─── LayoutGridCondensed comparison ─── */

const ComparisonBlock = styled.div<{ $variant: "full" | "condensed" }>`
  outline: 1px dashed var(--grid-major);
  padding: ${generateFluidPxScale(16, 24)};
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--fg-primary);
  text-align: center;
  background: ${({ $variant }) =>
    $variant === "condensed" ? "var(--highlight-color-05)" : "transparent"};
`;

/* ════════════════════════════════════════════════════════ */
/* ─── Page Component ─── */
/* ════════════════════════════════════════════════════════ */

export default function GridelvePage() {
  return (
    <StyledComponentsRegistry>
      <GridelveThemeProvider>
        <GlobalStyle />
        <LayoutGrid columns={12}>
          {/* ═══ 1. HERO — LayoutGrid + data-pile layering ═══ */}
          <LayoutSubgrid style={{ height: "100dvh" }}>
            {/* Background layer */}
            <LayoutSubgrid data-pile style={{ position: "relative" }}>
              <CartesianGrid fadeDirection="in" />
            </LayoutSubgrid>
            {/* Foreground layer */}
            <LayoutSubgrid data-pile>
              <HeroContent {...ANIMATIONS.FadeInUp}>
                <SectionLabel>Gridelve — 12-Column Grid Engine</SectionLabel>
                <HeroTitle>
                  Every Component.
                  <br />
                  Every Utility.
                </HeroTitle>
                <HeroSubtitle>
                  A complete showcase of the Gridelve system
                </HeroSubtitle>
              </HeroContent>
            </LayoutSubgrid>
          </LayoutSubgrid>

          {/* ═══ 2. GRID ANATOMY — GridRule, ContentMarginLine, CheckeredMargin ═══ */}
          <BasicPageRow topBorder>
            <SectionLabel>Grid Anatomy</SectionLabel>
            <SectionTitle>
              GridRule · ContentMarginLine · CheckeredMargin
            </SectionTitle>
            <SectionDescription>
              Visual elements that create the &quot;blueprint&quot; aesthetic.
              GridRule draws vertical lines at specific columns,
              ContentMarginLine borders the content zone, and <b>CheckeredMargin</b> adds the technical ruler pattern.
            </SectionDescription>
          </BasicPageRow>

          {/* Interactive column visualization */}
          <LayoutSubgrid>
            <CheckeredMargin />
            <LayoutGridCondensed>
              <LayoutSubgrid data-content-grid>
                {Array.from({ length: 12 }, (_, i) => (
                  <ColumnLabel
                    key={i}
                    style={{ gridColumn: `${i + 1} / span 1` }}
                  >
                    {i + 1}
                  </ColumnLabel>
                ))}
              </LayoutSubgrid>
              <LayoutSubgrid data-content-grid style={{ paddingBottom: "2.5rem" }}>
                <GridRule $column={4} />
                <GridRule $column={8} />
                <DemoBox style={{ gridColumn: "1 / span 4" }}>Cols 1–4</DemoBox>
                <DemoBox style={{ gridColumn: "5 / span 4" }}>Cols 5–8</DemoBox>
                <DemoBox style={{ gridColumn: "9 / span 4" }}>Cols 9–12</DemoBox>
              </LayoutSubgrid>
            </LayoutGridCondensed>
            <CheckeredMargin data-right />
          </LayoutSubgrid>

          {/* ContentMarginLine demo */}
          <LayoutSubgrid style={{ minHeight: "80px" }}>
            <ContentMarginLine data-top />
            <LayoutGridCondensed style={{ padding: "5rem 0" }}>
              <DemoBox style={{ gridColumn: "2 / -2" }}>
                ContentMarginLine bounds the content zone — left solid line ·
                right solid line
              </DemoBox>
            </LayoutGridCondensed>
            <ContentMarginLine data-right data-bottom />
          </LayoutSubgrid>

          {/* CheckeredMargin demo */}
          <LayoutSubgrid style={{ minHeight: "80px" }}>
            <CheckeredMargin data-top />
            <LayoutGridCondensed style={{ padding: "5rem 0" }}>
              <DemoBox style={{ gridColumn: "2 / -2" }}>
                ⬅️ Adding <b>CheckeredMargin</b> adds the technical ruler pattern to the side columns. ▶️
              </DemoBox>
            </LayoutGridCondensed>
            <CheckeredMargin data-right data-bottom />
          </LayoutSubgrid>

          {/* ═══ 3. BASICPAGEROW VARIANTS ═══ */}
          <BasicPageRow topBorder>
            <SectionLabel>BasicPageRow</SectionLabel>
            <SectionTitle>Pre-built Section Template</SectionTitle>
            <SectionDescription>
              Composes LayoutSubgrid, <b>CheckeredMargin</b>, LayoutGridCondensed, and optional <b>CartesianGrid</b> into a single drop-in component.
            </SectionDescription>
          </BasicPageRow>

          {/* Standard */}
          <BasicPageRow>
            <DemoBox>
              <CodeSnippet>{"<BasicPageRow>"}</CodeSnippet>
              <p
                style={{
                  marginTop: 8,
                  opacity: 0.6,
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                }}
              >
                Standard — checkered margins, centered content, no extras
              </p>
            </DemoBox>
          </BasicPageRow>

          {/* topBorder */}
          <BasicPageRow topBorder>
            <DemoBox>
              <CodeSnippet>{"<BasicPageRow topBorder>"}</CodeSnippet>
              <p
                style={{
                  marginTop: 8,
                  opacity: 0.6,
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                }}
              >
                topBorder — adds a 1px solid line at the top
              </p>
            </DemoBox>
          </BasicPageRow>

          {/* cartesianGrid */}
          <BasicPageRow topBorder cartesianGrid>
            <DemoBox>
              <CodeSnippet>
                {"<BasicPageRow topBorder cartesianGrid>"}
              </CodeSnippet>
              <p
                style={{
                  marginTop: 8,
                  opacity: 0.6,
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                }}
              >
                cartesianGrid — coordinate background pattern behind content
              </p>
            </DemoBox>
          </BasicPageRow>

          {/* fullWidth */}
          <BasicPageRow topBorder fullWidth>
            <DemoBox style={{ width: "100%" }}>
              <CodeSnippet>{"<BasicPageRow topBorder fullWidth>"}</CodeSnippet>
              <p
                style={{
                  marginTop: 8,
                  opacity: 0.6,
                  fontFamily: "var(--font-sans)",
                  fontSize: 13,
                }}
              >
                fullWidth — content spans the full grid width, no max-width
                constraint
              </p>
            </DemoBox>
          </BasicPageRow>

          {/* ═══ 4. CARTESIAN GRID — fadeDirection comparison ═══ */}
          <BasicPageRow topBorder>
            <SectionLabel>CartesianGrid</SectionLabel>
            <SectionTitle>Coordinate Background</SectionTitle>
            <SectionDescription>
              The CartesianGrid component creates a subtle graph-paper
              background with a radial gradient highlight. Compare fadeDirection
              variants:
            </SectionDescription>
          </BasicPageRow>

          <LayoutSubgrid>
            <CheckeredMargin />
            <LayoutGridCondensed>
              <LayoutSubgrid data-content-grid style={{ paddingBottom: "5rem" }}>
                <div
                  style={{
                    gridColumn: "1 / span 6",
                    position: "relative",
                    minHeight: "300px",
                    outline: "1px solid var(--grid-major)",
                  }}
                >
                  <CartesianGrid fadeDirection="in" />
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      padding: 24,
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      color: "var(--fg-primary)",
                    }}
                  >
                    fadeDirection=&quot;in&quot;
                    <br />
                    <span style={{ opacity: 0.5 }}>
                      Fades from center outward
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    gridColumn: "7 / span 6",
                    position: "relative",
                    minHeight: "300px",
                    outline: "1px solid var(--grid-major)",
                  }}
                >
                  <CartesianGrid fadeDirection="out" />
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      padding: 24,
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      color: "var(--fg-primary)",
                    }}
                  >
                    fadeDirection=&quot;out&quot;
                    <br />
                    <span style={{ opacity: 0.5 }}>
                      Fades from edges inward
                    </span>
                  </div>
                </div>
              </LayoutSubgrid>
            </LayoutGridCondensed>
            <CheckeredMargin data-right />
          </LayoutSubgrid>

          {/* ═══ 5. LAYOUT GRID CONDENSED ═══ */}
          <BasicPageRow topBorder>
            <SectionLabel>LayoutGridCondensed</SectionLabel>
            <SectionTitle>Narrower Content Zone</SectionTitle>
            <SectionDescription>
              LayoutGridCondensed constrains content to 1536px instead of
              1840px. Compare the 2 widths:
            </SectionDescription>
          </BasicPageRow>

          <LayoutSubgrid>
            <CheckeredMargin />
            <LayoutGridCondensed>
              <ComparisonBlock $variant="full" style={{ gridColumn: "2 / -2" }}>
                1. LayoutGrid — max 1840px (this text sits inside
                LayoutGridCondensed at 1536px)
              </ComparisonBlock>
            </LayoutGridCondensed>
            <CheckeredMargin data-right />
          </LayoutSubgrid>

          <LayoutSubgrid>
            <CheckeredMargin />
            <LayoutGridCondensed style={{ padding: "2.5rem" }}>
              <ComparisonBlock
                $variant="condensed"
                style={{
                  gridColumn: "2 / -2",
                  maxWidth: "1240px",
                  justifySelf: "center",
                  width: "100%",
                }}
              >
                2. Content with max-width-page (1240px) — the innermost constraint
              </ComparisonBlock>
            </LayoutGridCondensed>
            <CheckeredMargin data-right />
          </LayoutSubgrid>

          {/* ═══ 6. FLUID UTILS ═══ */}
          <BasicPageRow topBorder cartesianGrid>
            <SectionLabel>Fluid Utils</SectionLabel>
            <SectionTitle>Responsive Scaling</SectionTitle>
            <SectionDescription>
              generateFluidFontSize and generateFluidPxScale use Utopia
              calculations to create smooth CSS clamp() values. Resize the
              browser to see them scale:
            </SectionDescription>
          </BasicPageRow>



          <BasicPageRow>
            <FluidText style={{ fontFamily: "var(--font-mono)" }}>
              This text uses{" "}
              <CodeSnippet>generateFluidFontSize(16, 40)</CodeSnippet>
            </FluidText>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                width: "100%",
                marginTop: 24,
              }}
            >
              <FluidSpacingBox>
                Padding: <CodeSnippet>generateFluidPxScale(8, 48)</CodeSnippet>{" "}
                — resize browser ↔
              </FluidSpacingBox>
              <FluidSpacingBox
                style={{ padding: generateFluidPxScale(16, 64) }}
              >
                Padding: <CodeSnippet>generateFluidPxScale(16, 64)</CodeSnippet>
              </FluidSpacingBox>
              <FluidSpacingBox
                style={{ padding: generateFluidPxScale(24, 80) }}
              >
                Padding: <CodeSnippet>generateFluidPxScale(24, 80)</CodeSnippet>
              </FluidSpacingBox>
            </div>
          </BasicPageRow>

          {/* ═══ 7. PAPER TEXTURE ═══ */}
          <BasicPageRow topBorder>
            <SectionLabel>Paper Texture</SectionLabel>
            <SectionTitle>SVG Noise Overlay</SectionTitle>
            <SectionDescription>
              A subtle grainy overlay for a tactile, printed-paper feel. Two API
              methods: paperTextureCssVars (pseudo-element) and
              paperTextureStyles (utility string).
            </SectionDescription>
          </BasicPageRow>

          <LayoutSubgrid>
            <CheckeredMargin />
            <LayoutGridCondensed>
              <LayoutSubgrid data-content-grid style={{ paddingBottom: "5rem" }}>
                {/* Method 1: pseudo-element */}
                <TexturedCard style={{ gridColumn: "1 / span 6" }}>
                  <SectionLabel style={{ position: "relative", zIndex: 2 }}>
                    Method 1: ::before pseudo-element
                  </SectionLabel>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 14,
                      color: "var(--fg-primary)",
                      position: "relative",
                      zIndex: 2,
                      lineHeight: 1.6,
                    }}
                  >
                    Uses <CodeSnippet>paperTextureCssVars</CodeSnippet> on a
                    ::before pseudo-element for maximum control.
                  </p>
                </TexturedCard>

                {/* Method 2: overlay div */}
                <div
                  style={{
                    gridColumn: "7 / span 6",
                    position: "relative",
                    background: "var(--bg-secondary)",
                    outline: "1px solid var(--grid-major)",
                    padding: "24px",
                    minHeight: "200px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <TextureOverlay />
                  <SectionLabel style={{ position: "relative", zIndex: 2 }}>
                    Method 2: paperTextureStyles string
                  </SectionLabel>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: 14,
                      color: "var(--fg-primary)",
                      position: "relative",
                      zIndex: 2,
                      lineHeight: 1.6,
                    }}
                  >
                    Uses the pre-composed{" "}
                    <CodeSnippet>paperTextureStyles</CodeSnippet> on a separate
                    overlay div.
                  </p>
                </div>
              </LayoutSubgrid>
            </LayoutGridCondensed>
            <CheckeredMargin data-right />
          </LayoutSubgrid>

          {/* ═══ 8. ANIMATION PRESETS ═══ */}
          <BasicPageRow topBorder cartesianGrid>
            <SectionLabel>Animation Presets</SectionLabel>
            <SectionTitle>Framer Motion Defaults</SectionTitle>
            <SectionDescription>
              Three built-in animation presets using Framer Motion&apos;s
              whileInView. Scroll down to trigger them:
            </SectionDescription>
          </BasicPageRow>

          <LayoutSubgrid>
            <CheckeredMargin />
            <LayoutGridCondensed>
              <LayoutSubgrid data-content-grid style={{ padding: "5rem 0" }}>
                <AnimCard
                  {...ANIMATIONS.SimpleFadeIn}
                  style={{ gridColumn: "1 / span 4" }}
                >
                  <SectionLabel>SimpleFadeIn</SectionLabel>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: "var(--fg-primary)",
                      opacity: 0.6,
                      marginTop: 8,
                    }}
                  >
                    opacity: 0→1, y: 20→0
                    <br />
                    duration: 0.5s
                  </p>
                </AnimCard>

                <AnimCard
                  {...ANIMATIONS.FadeInUp}
                  style={{ gridColumn: "5 / span 4" }}
                >
                  <SectionLabel>FadeInUp</SectionLabel>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: "var(--fg-primary)",
                      opacity: 0.6,
                      marginTop: 8,
                    }}
                  >
                    opacity: 0→1, y: 40→0
                    <br />
                    duration: 0.6s, cubic-bezier
                  </p>
                </AnimCard>

                <AnimCard
                  {...ANIMATIONS.ScaleIn}
                  style={{ gridColumn: "9 / span 4" }}
                >
                  <SectionLabel>ScaleIn</SectionLabel>
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: "var(--fg-primary)",
                      opacity: 0.6,
                      marginTop: 8,
                    }}
                  >
                    opacity: 0→1, scale: 0.95→1
                    <br />
                    duration: 0.4s
                  </p>
                </AnimCard>
              </LayoutSubgrid>
            </LayoutGridCondensed>
            <CheckeredMargin data-right />
          </LayoutSubgrid>

          {/* ═══ Footer spacer ═══ */}
          <BasicPageRow topBorder>
            <div style={{ textAlign: "center" }}>
              <SectionLabel>End of Showcase</SectionLabel>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 12,
                  color: "var(--fg-primary)",
                  opacity: 0.4,
                  marginTop: 8,
                }}
              >
                github.com/ruyriver/gridelve
              </p>
            </div>
          </BasicPageRow>
        </LayoutGrid>
      </GridelveThemeProvider>
    </StyledComponentsRegistry>
  );
}
