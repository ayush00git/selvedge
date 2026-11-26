/**
 * One theme for the mill, extended per brand: the brand's paper and ink, its faces and its accent become tokens, so
 * the brand's own copy (the email's slot) can only use the brand's colours and type, by name.
 */
import { defineTheme, extendTheme } from "@hyper-elements/react";
import { BRANDS } from "./brands.ts";
import { BRAND_FONTS, type BrandId } from "./fonts.ts";

const base = defineTheme({
  colors: {
    background: "#f6f2ea",
    foreground: "#1c1a17",
    primary: "#1c1a17",
    primaryForeground: "#f6f2ea",
    muted: "#5d574f",
    border: "#d9d1c1",
    label: "#ece5d6",
    labelInk: "#1c1a17",
    accent: "#8f2b1d",
  },
  fonts: { body: "Georgia, serif", heading: "Georgia, serif", display: "Georgia, serif" },
  fontSizes: { body: 16, small: 14, lead: 19, h2: 22, h1: 30 },
  lineHeights: { body: 1.6, heading: 1.2 },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 },
  radii: { none: 0, button: 2 },
  elements: {
    Heading: { by: { level: { 1: { fontSize: 30, lineHeight: 1.15, mobile: { fontSize: 25 } }, 2: { fontSize: 22, lineHeight: 1.25 } } } },
    Button: { borderRadius: 2, padding: [13, 24], fontWeight: 600 },
  },
});

const FALLBACK = { serif: "Georgia, 'Times New Roman', serif", sans: "'Helvetica Neue', Arial, sans-serif" } as const;
const SANS = new Set<BrandId>(["ullvik", "pipit", "corrie"]);

export function brandTheme(id: BrandId) {
  const b = BRANDS[id];
  const f = BRAND_FONTS[id];
  const fallback = SANS.has(id) ? FALLBACK.sans : FALLBACK.serif;
  return extendTheme(base, {
    colors: {
      background: b.paper.ground,
      foreground: b.paper.ink,
      primary: b.paper.ink,
      primaryForeground: b.paper.ground,
      muted: b.paper.muted,
      border: b.paper.rule,
      label: b.label.ground,
      labelInk: b.label.ink,
      accent: b.accent,
    },
    fonts: {
      body: `'${f.text[0]!.family}', ${fallback}`,
      heading: `'${f.text[0]!.family}', ${fallback}`,
      display: `'${f.display.family}', ${FALLBACK.serif}`,
    },
  });
}
