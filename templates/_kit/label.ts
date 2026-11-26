/**
 * The sewn label's geometry, in millimetres, and the plan of what goes on each face. One label stock: a centre-fold
 * printed satin label, 30 × 160 mm flat, folded to 30 × 80 mm, its two open ends (6 mm) sewn into the seam. Text is
 * the mill's label face at 6 pt (2.12 mm), never smaller: what doesn't fit goes on a booklet label instead.
 *
 * Front: the brand, the size, the fibre ribbon, then composition. Back: composition carried over, origin, the dealer
 * numbers, the care symbols in two rows, the QR code to the care page.
 */
import { MARKETS, type Country, type Market } from "./fibres.ts";
import { blocks, wrap, type Block, type Comp } from "./text.ts";

export const PT = 0.3528; // mm per point

export const LABEL = {
  width: 30,
  height: 80,
  seam: 6,
  side: 2,
  top: 3,
  /** Text measure: the width less both side margins, less 4% for kerning and the renderers' rounding. */
  measure: (30 - 2 * 2) * 0.96,
  text: 6 * PT,
  lead: 1.2,
  /** The gap between language blocks. */
  blockGap: 1.1,
  brand: 7,
  size: 4.6,
  ribbon: 4.4,
  symbol: 5,
  symbolGap: 1.6,
  qr: 13,
  gap: 1.6,
} as const;

export const lineHeight = LABEL.text * LABEL.lead;
const bottom = LABEL.height - LABEL.seam - 1.6;

/** The height free for text on each face. */
export const FRONT_TEXT = bottom - LABEL.top - LABEL.brand - LABEL.gap - LABEL.size - LABEL.gap - LABEL.ribbon - LABEL.gap;
export const BACK_TEXT = bottom - LABEL.top - (2 * LABEL.symbol + LABEL.symbolGap) - LABEL.gap - LABEL.qr - LABEL.gap;

export type Laid = { block: Block; lines: string[] };
export type Plan = { front: Laid[]; back: Laid[]; dealer: string[]; used: number; capacity: number };

const height = (laid: Laid[]) => laid.reduce((h, l, i) => h + l.lines.length * lineHeight + (i ? LABEL.blockGap : 0), 0);

/**
 * Lays the label's words out over its two faces, a whole block at a time: composition blocks on the front while they
 * fit, the rest on the back with the dealer numbers. Throws, with the booklet as the fix, when they don't fit.
 */
export function plan(comps: readonly Comp[], markets: readonly Market[], origin: Country | undefined, dealer: string[]): Plan {
  const all = blocks(comps, markets, origin).map((block) => ({ block, lines: block.lines.flatMap((l) => wrap(l, LABEL.text, LABEL.measure)) }));
  const dealerLines = dealer.length ? wrap(dealer.join("   "), LABEL.text, LABEL.measure) : [];
  const front: Laid[] = [];
  const back: Laid[] = [];
  for (const laid of all) {
    if (!back.length && height([...front, laid]) <= FRONT_TEXT) front.push(laid);
    else back.push(laid);
  }
  const backUsed = height(back) + (dealerLines.length ? (back.length ? LABEL.blockGap : 0) + dealerLines.length * lineHeight : 0);
  const lines = all.reduce((n, l) => n + l.lines.length, 0) + dealerLines.length;
  const capacity = Math.floor(FRONT_TEXT / lineHeight) + Math.floor(BACK_TEXT / lineHeight);
  if (backUsed > BACK_TEXT) {
    const langs = [...new Set(markets.flatMap((m) => [...MARKETS[m].langs]))];
    throw new Error(
      `The label's words don't fit a 30 × 80 mm label at 6 pt: ${markets.join(", ")} need ${all.length} blocks in ${langs.length} language${langs.length === 1 ? "" : "s"}, ${lines} lines, and the two faces hold about ${capacity}. Use a booklet label for this garment (ask the mill), or sell it in fewer markets from this label. The mill never sets label text below 6 pt.`,
    );
  }
  return { front, back, dealer: dealerLines, used: lines, capacity };
}
