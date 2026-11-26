/**
 * Care: the parameters a filler gives, the symbols they draw (in the fixed order wash, bleach, dry, iron,
 * professional care, as ASTM D5489 sets them out), the one-line instruction each one says, and the mill's rule table
 * of care that would ruin a fibre. The table is the mill's policy, written from what each fibre does (wool felts in
 * heat and agitation, silk loses its sheen to alkali and heat, elastane loses its stretch to chlorine and heat); it is
 * not a standard and not legal advice.
 */
import { FIBRES, PARTS, type FibreId, type Part } from "./fibres.ts";

export const WASH = ["30", "40", "60", "95", "hand", "no"] as const;
export const CYCLE = ["normal", "gentle", "very-gentle"] as const;
export const BLEACH = ["any", "non-chlorine", "no"] as const;
export const TUMBLE = ["normal", "low", "no"] as const;
export const NATURAL = ["line", "flat", "drip"] as const;
export const IRON = ["high", "medium", "low", "no"] as const;
export const DRYCLEAN = ["P", "F", "no"] as const;

export type Care = {
  wash: (typeof WASH)[number];
  cycle: (typeof CYCLE)[number];
  bleach: (typeof BLEACH)[number];
  tumble: (typeof TUMBLE)[number];
  natural: (typeof NATURAL)[number];
  iron: (typeof IRON)[number];
  dryclean: (typeof DRYCLEAN)[number];
  wetclean: boolean;
};

/** One symbol: what it is, and what it draws (symbols.tsx reads these). */
export type Symbol =
  | { kind: "wash"; temp: 30 | 40 | 60 | 95; bars: 0 | 1 | 2 }
  | { kind: "hand" }
  | { kind: "no-wash" }
  | { kind: "bleach"; allow: "any" | "non-chlorine" | "no" }
  | { kind: "tumble"; heat: "normal" | "low" | "no" }
  | { kind: "natural"; how: "line" | "flat" | "drip" }
  | { kind: "iron"; heat: "high" | "medium" | "low" | "no" }
  | { kind: "dryclean"; solvent: "P" | "F" | "no" }
  | { kind: "wetclean" };

export const symbolId = (s: Symbol): string => {
  switch (s.kind) {
    case "wash": return `wash-${s.temp}${s.bars ? `-${s.bars}bar` : ""}`;
    case "bleach": return `bleach-${s.allow}`;
    case "tumble": return `tumble-${s.heat}`;
    case "natural": return `dry-${s.how}`;
    case "iron": return `iron-${s.heat}`;
    case "dryclean": return `dryclean-${s.solvent}`;
    default: return s.kind;
  }
};

const BARS = { normal: 0, gentle: 1, "very-gentle": 2 } as const;

/** The symbols, in order: wash, bleach, dry (tumble, then natural), iron, professional. */
export function symbolsFor(c: Care): Symbol[] {
  const out: Symbol[] = [];
  if (c.wash === "hand") out.push({ kind: "hand" });
  else if (c.wash === "no") out.push({ kind: "no-wash" });
  else out.push({ kind: "wash", temp: Number(c.wash) as 30 | 40 | 60 | 95, bars: BARS[c.cycle] });
  out.push({ kind: "bleach", allow: c.bleach });
  out.push({ kind: "tumble", heat: c.tumble });
  out.push({ kind: "natural", how: c.natural });
  out.push({ kind: "iron", heat: c.iron });
  out.push({ kind: "dryclean", solvent: c.dryclean });
  if (c.wetclean) out.push({ kind: "wetclean" });
  return out;
}

/** Every distinct symbol the parameters can draw (for the PNGs the email uses, and the exhaustive test). */
export function everySymbol(): Symbol[] {
  const out: Symbol[] = [{ kind: "hand" }, { kind: "no-wash" }, { kind: "wetclean" }];
  for (const temp of [30, 40, 60, 95] as const) for (const bars of [0, 1, 2] as const) out.push({ kind: "wash", temp, bars });
  for (const allow of BLEACH) out.push({ kind: "bleach", allow });
  for (const heat of TUMBLE) out.push({ kind: "tumble", heat });
  for (const how of NATURAL) out.push({ kind: "natural", how });
  for (const heat of IRON) out.push({ kind: "iron", heat });
  for (const solvent of DRYCLEAN) out.push({ kind: "dryclean", solvent });
  return out;
}

/** Every combination of the care parameters (11,664 of them). */
export function* everyCare(): Generator<Care> {
  for (const wash of WASH) for (const cycle of CYCLE) for (const bleach of BLEACH) for (const tumble of TUMBLE)
    for (const natural of NATURAL) for (const iron of IRON) for (const dryclean of DRYCLEAN) for (const wetclean of [false, true])
      yield { wash, cycle, bleach, tumble, natural, iron, dryclean, wetclean };
}

const CYCLE_WORDS = { normal: "a normal cycle", gentle: "a gentle cycle", "very-gentle": "a very gentle cycle" } as const;

/** What each symbol says, in one plain line (the email, the page, the spec). */
export function instruction(s: Symbol): string {
  switch (s.kind) {
    case "wash": return `Machine wash at ${s.temp} °C on ${CYCLE_WORDS[(["normal", "gentle", "very-gentle"] as const)[s.bars]]}`;
    case "hand": return "Wash by hand, in water no warmer than 40 °C";
    case "no-wash": return "Don't wash";
    case "bleach": return s.allow === "any" ? "Any bleach when needed" : s.allow === "non-chlorine" ? "Only non-chlorine bleach, when needed" : "Don't bleach";
    case "tumble": return s.heat === "normal" ? "Tumble dry, normal heat" : s.heat === "low" ? "Tumble dry on low heat" : "Don't tumble dry";
    case "natural": return s.how === "line" ? "Hang on a line to dry" : s.how === "flat" ? "Dry flat, eased back into shape" : "Hang to drip dry, without wringing";
    case "iron": return s.heat === "no" ? "Don't iron" : `Iron on ${s.heat === "high" ? "high (200 °C)" : s.heat === "medium" ? "medium (150 °C)" : "low (110 °C)"}`;
    case "dryclean": return s.solvent === "no" ? "Don't dry clean" : s.solvent === "P" ? "Dry clean, any solvent but trichloroethylene" : "Dry clean in petroleum solvent only";
    case "wetclean": return "Professional wet cleaning is fine";
  }
}

// ---------------------------------------------------------------------------------------------------------------
// The mill's rule table

export type Component = { part: Part; fibres: { fibre: FibreId | "bamboo"; percent: number; organic?: boolean }[] };

const ORDER = { "30": 30, "40": 40, "60": 60, "95": 95, hand: 0, no: 0 } as const;
const IRON_RANK = { no: 0, low: 1, medium: 2, high: 3 } as const;

/** A problem with the care given, in words a person can act on; or null. */
export function careProblems(components: readonly Component[], c: Care): string[] {
  const problems: string[] = [];
  const share = (group: string) => {
    let best = { percent: 0, part: "main" as Part, fibre: "" };
    for (const comp of components) {
      for (const f of comp.fibres) {
        if (f.fibre === "bamboo") continue;
        if (FIBRES[f.fibre].group === group && f.percent > best.percent) best = { percent: f.percent, part: comp.part, fibre: f.fibre };
      }
    }
    return best;
  };
  const where = (b: { percent: number; part: Part; fibre: string }) => `${PARTS[b.part].en} is ${b.percent}% ${FIBRES[b.fibre as FibreId].plain}`;
  const temp = ORDER[c.wash];

  const animal = share("animal");
  if (animal.percent >= 50) {
    if (temp > 30) problems.push(`${where(animal)}: a ${c.wash} °C wash felts it and shrinks it. Wash at 30 °C on a gentle cycle, or by hand.`);
    else if (temp === 30 && c.cycle === "normal") problems.push(`${where(animal)}: a normal machine cycle felts it. Use a gentle or very gentle cycle, or wash by hand.`);
    if (c.tumble !== "no") problems.push(`${where(animal)}: tumble drying felts it. Dry it flat (tumble: "no", natural: "flat").`);
    if (c.bleach !== "no") problems.push(`${where(animal)}: bleach dissolves animal fibre. Set bleach to "no".`);
    if (IRON_RANK[c.iron] > 2) problems.push(`${where(animal)}: a high iron scorches it. Iron on medium at most, with a damp cloth.`);
  }
  const silk = share("silk");
  if (silk.percent >= 50) {
    if (temp > 30 || (temp === 30 && c.cycle !== "very-gentle")) problems.push(`${where(silk)}: machine washing above a very gentle 30 °C cycle dulls and weakens it. Wash by hand, or at 30 °C on a very gentle cycle.`);
    if (c.tumble !== "no") problems.push(`${where(silk)}: tumble drying weakens it. Set tumble to "no".`);
    if (c.bleach !== "no") problems.push(`${where(silk)}: bleach destroys silk. Set bleach to "no".`);
    if (IRON_RANK[c.iron] > 1) problems.push(`${where(silk)}: it scorches above a low iron. Iron on low, on the reverse.`);
  }
  const elastane = share("elastane");
  if (elastane.percent > 0) {
    if (c.bleach === "any") problems.push(`${where(elastane)}: chlorine bleach destroys elastane's stretch. Allow non-chlorine bleach only, or none.`);
    if (temp > 40) problems.push(`${where(elastane)}: above 40 °C elastane loses its stretch. Wash at 40 °C or cooler.`);
    if (c.tumble === "normal") problems.push(`${where(elastane)}: high dryer heat kills elastane. Tumble on low, or not at all.`);
    if (c.iron === "high") problems.push(`${where(elastane)}: a high iron melts elastane. Iron on low or medium.`);
  }
  const polyamide = share("polyamide");
  if (polyamide.percent >= 50 && IRON_RANK[c.iron] > 1) problems.push(`${where(polyamide)}: it glazes and melts above a low iron. Iron on low.`);
  const polyester = share("polyester");
  if (polyester.percent >= 50 && IRON_RANK[c.iron] > 2) problems.push(`${where(polyester)}: it glazes under a high iron. Iron on medium or low.`);
  const acrylic = share("acrylic");
  if (acrylic.percent >= 50) {
    if (IRON_RANK[c.iron] > 1) problems.push(`${where(acrylic)}: it melts above a low iron. Iron on low.`);
    if (c.tumble === "normal") problems.push(`${where(acrylic)}: high dryer heat stretches it out. Tumble on low.`);
  }
  const cellulosic = share("cellulosic");
  if (cellulosic.percent >= 50) {
    if (temp > 40) problems.push(`${where(cellulosic)}: it shrinks and weakens above 40 °C. Wash at 40 °C or cooler.`);
    if (c.tumble === "normal") problems.push(`${where(cellulosic)}: it shrinks in a hot dryer. Tumble on low, or dry it on a line.`);
  }
  if (c.wash === "no" && c.dryclean === "no" && !c.wetclean)
    problems.push(`Give at least one way to clean it: washing, dry cleaning and wet cleaning are all "no". The US Care Labeling Rule (16 CFR 423) asks for a safe cleaning method; the mill won't label a garment that can't be cleaned.`);
  return problems;
}
