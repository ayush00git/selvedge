/**
 * The care symbols, drawn from the parameters in the style of ASTM D5489 (the US guide to care symbols): a washtub
 * with dots for its temperature and bars under it for a gentler cycle, a triangle for bleach (two lines inside for
 * non-chlorine only, filled and crossed for none), a square with a circle for the tumble dryer (a dot for low heat,
 * filled and crossed for none), a square with a line for natural drying, an iron with dots for its heat, and a circle
 * with P, F or W for professional care. Each is a few strokes in a 100 × 100 box, so it draws the same at 4 mm on a
 * label and at 48 px in an email's PNG. Not the ISO 3758 / GINETEX symbols, which are registered trademarks.
 *
 * shapes() returns data, so test/symbols.test.ts can check every one stays inside its box.
 */
import { Circle, Path, Svg } from "@hyper-elements/react";
import type { Symbol } from "./care.ts";

export type Shape =
  | { type: "path"; d: string; fill?: boolean }
  | { type: "dot"; cx: number; cy: number; r: number };

export const STROKE = 6;

const TUB = "M9 34 L21 78 L79 78 L91 34";
const WAVE = "M9 34 Q19 25 29 34 Q39 43 50 34 Q61 25 71 34 Q81 43 91 34";
const TUB_SHORT = "M9 28 L20 68 L80 68 L91 28";
const WAVE_SHORT = "M9 28 Q19 19 29 28 Q39 37 50 28 Q61 19 71 28 Q81 37 91 28";
const CROSS = "M10 14 L90 94 M90 14 L10 94";
const BOX = "M10 10 L90 10 L90 90 L10 90 Z";
const TRIANGLE = "M50 12 L93 88 L7 88 Z";
const IRON_BODY = "M9 80 L91 80 L86 52 Q84 42 72 42 L36 42 Q29 42 25 50 Z";
const IRON_HANDLE = "M36 42 L33 26 L74 26 Q80 26 80 32 L80 42";

/** n dots in rows of at most three, centred on (cx, cy). */
function dots(n: number, cx: number, cy: number, r = 4.6, gap = 13): Shape[] {
  const rows: number[] = n <= 3 ? [n] : [Math.ceil(n / 2), Math.floor(n / 2)];
  const out: Shape[] = [];
  rows.forEach((count, row) => {
    const y = cy + (row - (rows.length - 1) / 2) * gap;
    for (let i = 0; i < count; i++) out.push({ type: "dot", cx: cx + (i - (count - 1) / 2) * gap, cy: y, r });
  });
  return out;
}

const TEMP_DOTS = { 30: 1, 40: 2, 60: 4, 95: 6 } as const;
const LETTER = {
  P: "M40 70 L40 30 L54 30 Q66 30 66 41 Q66 52 54 52 L40 52",
  F: "M40 70 L40 30 L64 30 M40 49 L58 49",
  W: "M29 32 L38.5 68 L50 42 L61.5 68 L71 32",
} as const;

export function shapes(s: Symbol): Shape[] {
  switch (s.kind) {
    case "wash": {
      const short = s.bars > 0;
      const out: Shape[] = [{ type: "path", d: short ? TUB_SHORT : TUB }, { type: "path", d: short ? WAVE_SHORT : WAVE }];
      out.push(...dots(TEMP_DOTS[s.temp], 50, short ? 50 : 57, 4.4, 12));
      if (s.bars >= 1) out.push({ type: "path", d: "M16 80 L84 80" });
      if (s.bars >= 2) out.push({ type: "path", d: "M16 92 L84 92" });
      return out;
    }
    case "hand":
      return [
        { type: "path", d: TUB },
        { type: "path", d: WAVE },
        { type: "path", d: "M37 68 L37 52 Q37 47 41.5 47 Q46 47 46 52 L46 60 M46 56 L46 46 Q46 41 50.5 41 Q55 41 55 46 L55 60 M55 56 L55 49 Q55 44 59.5 44 Q64 44 64 49 L64 64 Q64 72 56 73 L45 73 Q37 73 37 68" },
      ];
    case "no-wash":
      return [{ type: "path", d: TUB }, { type: "path", d: WAVE }, { type: "path", d: CROSS }];
    case "bleach":
      if (s.allow === "any") return [{ type: "path", d: TRIANGLE }];
      if (s.allow === "non-chlorine") return [{ type: "path", d: TRIANGLE }, { type: "path", d: "M36 82 L56 47 M50 82 L66 54" }];
      return [{ type: "path", d: TRIANGLE, fill: true }, { type: "path", d: CROSS }];
    case "tumble":
      if (s.heat === "no") return [{ type: "path", d: BOX }, { type: "dot", cx: 50, cy: 50, r: 28 }, { type: "path", d: "M6 6 L94 94 M94 6 L6 94" }];
      return [{ type: "path", d: BOX }, { type: "path", d: "M50 22 A28 28 0 1 1 49.99 22 Z" }, ...(s.heat === "low" ? dots(1, 50, 50) : [])];
    case "natural":
      if (s.how === "line") return [{ type: "path", d: BOX }, { type: "path", d: "M24 22 Q50 46 76 22" }];
      if (s.how === "flat") return [{ type: "path", d: BOX }, { type: "path", d: "M24 50 L76 50" }];
      return [{ type: "path", d: BOX }, { type: "path", d: "M34 24 L34 76 M50 24 L50 76 M66 24 L66 76" }];
    case "iron": {
      const out: Shape[] = [{ type: "path", d: IRON_BODY }, { type: "path", d: IRON_HANDLE }];
      if (s.heat === "no") return [...out, { type: "path", d: "M10 18 L90 92 M90 18 L10 92" }];
      return [...out, ...dots({ low: 1, medium: 2, high: 3 }[s.heat], 55, 62, 4.4, 12)];
    }
    case "dryclean":
      if (s.solvent === "no") return [{ type: "path", d: "M50 12 A38 38 0 1 1 49.99 12 Z" }, { type: "path", d: CROSS }];
      return [{ type: "path", d: "M50 12 A38 38 0 1 1 49.99 12 Z" }, { type: "path", d: LETTER[s.solvent] }];
    case "wetclean":
      return [{ type: "path", d: "M50 12 A38 38 0 1 1 49.99 12 Z" }, { type: "path", d: LETTER.W }];
  }
}

/** One symbol, `size` wide and high, in `ink`. */
export function CareSymbol({ symbol, size, ink }: { symbol: Symbol; size: number; ink: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {shapes(symbol).map((s, i) =>
        s.type === "dot" ? (
          <Circle key={i} cx={s.cx} cy={s.cy} r={s.r} style={{ fill: ink }} />
        ) : (
          <Path key={i} d={s.d} style={{ fill: s.fill ? ink : "transparent", stroke: ink, strokeWidth: STROKE }} />
        ),
      )}
    </Svg>
  );
}
