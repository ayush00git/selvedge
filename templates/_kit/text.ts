/**
 * The words on a label: composition per component (largest share first), country of origin and the dealer numbers,
 * in every language the label's markets need, with lines where two markets' words differ. Then broken into lines
 * by the label face's own advance widths (metrics.ts), so the templates know before drawing whether a label holds
 * them all. Each line is drawn as its own block, so the drawing breaks exactly where this measure did.
 */
import { FIBRES, MARKETS, PARTS, fibreName, madeIn, type Country, type FibreId, type Lang, type Market, type Names, type Part } from "./fibres.ts";
import { ADVANCE } from "./metrics.ts";

export type Fibreshare = { fibre: FibreId; percent: number; organic: boolean; fromBamboo: boolean };
export type Comp = { part: Part; fibres: Fibreshare[] };

/** Feminine fibre nouns, for "biologica" / "orgánica". */
const FEMININE = new Set(["lana", "seta", "seda", "viscosa"]);

function name(f: Fibreshare, names: Names, lang: Lang): string {
  let n = fibreName(f.fibre, names, lang);
  if (f.fromBamboo && lang === "en" && names !== "eu") n = `${n} made from bamboo`;
  if (!f.organic) return n;
  switch (lang) {
    case "en": return `organic ${n}`;
    case "fr": return `${n} biologique`;
    case "de": return `Bio-${n}`;
    case "it": return `${n} ${FEMININE.has(n) ? "biologica" : "biologico"}`;
    case "es": return `${n} ${FEMININE.has(n) ? "orgánica" : "orgánico"}`;
  }
}

/** Largest share first; a tie keeps the mill's fibre order. */
export const ordered = (fibres: readonly Fibreshare[]) => {
  const rank = Object.keys(FIBRES);
  return [...fibres].sort((a, b) => b.percent - a.percent || rank.indexOf(a.fibre) - rank.indexOf(b.fibre));
};

export function composition(comps: readonly Comp[], names: Names, lang: Lang): string[] {
  return comps.map((c) => {
    const list = ordered(c.fibres).map((f) => `${f.percent}%\u00a0${name(f, names, lang).replace(/ /g, "\u00a0")}`).join(", ");
    return comps.length === 1 ? list : `${PARTS[c.part][lang]} ${list}`;
  });
}

export type Block = { key: string; markets: Market[]; lang: Lang; lines: string[] };

/**
 * One block per language and naming system the markets need, in a fixed order (English first). Two markets whose
 * words come out the same share a block.
 */
export function blocks(comps: readonly Comp[], markets: readonly Market[], origin: Country | undefined): Block[] {
  const wanted: { lang: Lang; names: Names; market: Market }[] = [];
  for (const m of markets) for (const lang of MARKETS[m].langs) wanted.push({ lang, names: MARKETS[m].names, market: m });
  const order: Lang[] = ["en", "fr", "de", "it", "es"];
  wanted.sort((a, b) => order.indexOf(a.lang) - order.indexOf(b.lang));
  const out: Block[] = [];
  for (const w of wanted) {
    const lines = [...composition(comps, w.names, w.lang), ...(origin ? [madeIn(w.lang, origin)] : [])];
    const same = out.find((b) => b.lang === w.lang && b.lines.join("|") === lines.join("|"));
    if (same) same.markets.push(w.market);
    else out.push({ key: `${w.lang}-${w.market}`, markets: [w.market], lang: w.lang, lines });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// Measuring

/** A string's width in mm at a size in mm, in the label face. */
export function width(text: string, sizeMm: number, weight: 400 | 600 = 400): number {
  const table = ADVANCE[weight]!;
  let w = 0;
  for (const ch of text) {
    const a = table[ch];
    if (a === undefined) throw new Error(`The label face has no "${ch}" (U+${ch.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}): write it without that character`);
    w += a;
  }
  return (w / 1000) * sizeMm;
}

/** Breaks text into lines at spaces that fit `measure` mm. A word longer than the measure is refused. */
export function wrap(text: string, sizeMm: number, measure: number, weight: 400 | 600 = 400): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (width(word, sizeMm, weight) > measure) throw new Error(`"${word}" is wider than the label (${measure} mm at ${(sizeMm / 0.3528).toFixed(1)} pt)`);
    const next = line ? `${line} ${word}` : word;
    if (width(next, sizeMm, weight) <= measure) line = next;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}
