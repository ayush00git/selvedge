/**
 * From the values a filler gave to the garment the templates draw: every rule that needs more than one field, checked
 * here, once, for all four templates. Each refusal is thrown in plain words that name the field and say the fix; a
 * template's render calls garment() first, so its error reaches `check` as `template/render … render threw: <words>`.
 */
import { BRANDS, type Brand } from "./brands.ts";
import { careProblems, symbolsFor, type Care, type Symbol } from "./care.ts";
import { contrast, isHex, nearestPassing, ratio } from "./colour.ts";
import { FIBRES, PARTS, type Construction, type Country, type FibreId, type Market, type Part, type Size } from "./fibres.ts";
import type { BrandId } from "./fonts.ts";
import { plan, type Plan } from "./label.ts";
import { ordered, type Comp } from "./text.ts";

/** Where each garment's care page lives (the QR code opens it). One constant: change it here. */
export const CARE_BASE = "https://ayush00git.github.io/selvedge/care";
/** Where the email's symbol images are served from: the PNGs committed in assets/symbols/. */
export const ASSET_BASE = "https://raw.githubusercontent.com/ayush00git/selvedge/HEAD/assets";
export const CARE_HOST = new URL(CARE_BASE).host;

export type GarmentValues = {
  brand: BrandId;
  styleName: string;
  styleNumber: string;
  season: string;
  construction: Construction;
  components: { part: Part; fibres: { fibre: FibreId | "bamboo"; percent: number; organic?: boolean; fromBamboo?: boolean }[] }[];
  organicCertificate?: { standard: "GOTS" | "OCS"; licence: string };
  care: Omit<Care, "cycle" | "wetclean"> & { cycle?: Care["cycle"]; wetclean?: boolean };
  origin?: Country;
  rn?: string;
  ca?: string;
  markets: Market[];
  sizes: Size[];
  accent?: string;
};

export type Garment = {
  v: GarmentValues;
  brand: Brand;
  accent: string;
  comps: Comp[];
  care: Care;
  symbols: Symbol[];
  plan: Plan;
  careUrl: string;
  /** The garment's fibres over all components, by mass share of the main fabric first (for the ribbon). */
  ribbon: { fibre: FibreId; percent: number }[];
};

const oneOf = <T,>(list: readonly T[]) => new Set(list).size === list.length;

export function garment(v: GarmentValues): Garment {
  const brand = BRANDS[v.brand];
  const problems: string[] = [];

  // Components: each part once; each fibre once per part; shares total exactly 100.
  if (!oneOf(v.components.map((c) => c.part))) problems.push(`components: each component once (${v.components.map((c) => c.part).join(", ")}). Put a part's fibres in one component.`);
  if (v.components[0]?.part !== "main") problems.push(`components[0] is "${v.components[0]?.part}": the main fabric comes first, as the label lists it.`);
  v.components.forEach((c, i) => {
    const total = c.fibres.reduce((s, f) => s + f.percent, 0);
    if (total !== 100) problems.push(`components[${i}] (${PARTS[c.part].en.toLowerCase()}) adds up to ${total}%, not 100%: ${c.fibres.map((f) => `${f.percent}% ${f.fibre}`).join(" + ")}. Fix the shares so they total exactly 100.`);
    if (!oneOf(c.fibres.map((f) => f.fibre))) problems.push(`components[${i}] lists a fibre twice: give each fibre once, with its whole share.`);
    c.fibres.forEach((f, j) => {
      const at = `components[${i}].fibres[${j}]`;
      if (f.fibre === "bamboo") {
        problems.push(
          `${at} is "bamboo": bamboo isn't a fibre name. Bamboo-based cloth is almost always viscose (rayon) made from bamboo pulp, and the FTC fined Kohl's $2.5M and Walmart $3M in 2022 for labelling it "bamboo". Set fibre to "viscose" and fromBamboo to true: the label then says "rayon made from bamboo" in the US and "viscose" in the EU and UK.`,
        );
        return;
      }
      const fibre = FIBRES[f.fibre];
      if (f.fromBamboo && fibre.group !== "cellulosic") problems.push(`${at}: fromBamboo is only for viscose, modal or lyocell regenerated from bamboo pulp, not ${fibre.plain}.`);
      if (f.organic && !fibre.organic) problems.push(`${at}: ${fibre.plain} can't be certified organic. Set organic to false.`);
      if (f.organic && !v.organicCertificate) problems.push(`${at} is organic ${fibre.plain}, but there's no organicCertificate: give the GOTS or OCS certificate number, or set organic to false.`);
    });
  });
  if (v.organicCertificate && !v.components.some((c) => c.fibres.some((f) => f.organic))) problems.push(`organicCertificate is given but no fibre is organic: mark the certified fibres organic, or remove the certificate.`);

  // Markets and their dealer rules.
  if (!oneOf(v.markets)) problems.push(`markets lists a market twice (${v.markets.join(", ")}).`);
  if (!oneOf(v.sizes)) problems.push(`sizes lists a size twice (${v.sizes.join(", ")}).`);
  if (v.markets.includes("US")) {
    if (!v.origin) problems.push(`origin is missing: a label for the US must say where the garment was made. Give the country of origin.`);
    if (!v.rn) problems.push(`rn is missing: a label for the US needs the dealer's RN number (RN and 5 or 6 digits, like RN 141250), or the company's name.`);
  }
  if (v.markets.includes("CA") && !v.ca) problems.push(`ca is missing: a label for Canada needs the dealer's CA identification number (CA and 5 digits, like CA 40218).`);

  // Care.
  const care: Care = { cycle: "normal", wetclean: false, ...v.care } as Care;
  const comps: Comp[] = v.components.map((c) => ({
    part: c.part,
    fibres: c.fibres.filter((f) => f.fibre !== "bamboo").map((f) => ({ fibre: f.fibre as FibreId, percent: f.percent, organic: !!f.organic, fromBamboo: !!f.fromBamboo })),
  }));
  problems.push(...careProblems(v.components, care).map((p) => `care: ${p}`));

  // The accent is drawn as text on the label: it needs 4.5:1 there.
  const accent = (v.accent ?? brand.accent).toLowerCase();
  if (v.accent !== undefined) {
    if (!isHex(v.accent)) problems.push(`accent "${v.accent}" isn't a colour as #rrggbb.`);
    else {
      const r = contrast(accent, brand.label.ground);
      if (r < 4.5)
        problems.push(`accent ${accent} is ${ratio(r)} on ${brand.name}'s label ground (${brand.label.ground}); the brand name printed in it needs 4.5:1. The nearest shade that passes is ${nearestPassing(accent, brand.label.ground)}.`);
    }
  }

  if (problems.length) throw new Error(problems.length === 1 ? problems[0] : `${problems.length} problems: ${problems.map((p, i) => `(${i + 1}) ${p}`).join(" ")}`);

  const dealer = [v.rn, v.ca].filter((x): x is string => !!x);
  const laid = plan(comps, v.markets, v.origin, dealer);
  const main = comps[0]!;
  return {
    v,
    brand,
    accent,
    comps,
    care,
    symbols: symbolsFor(care),
    plan: laid,
    careUrl: `${CARE_BASE}/${v.brand}/${v.styleNumber.toLowerCase()}`,
    ribbon: ordered(main.fibres).map((f) => ({ fibre: f.fibre, percent: f.percent })),
  };
}

/** The composition in plain words, for the buyer ("Mostly merino wool (80%), with nylon (20%) for strength"). */
export function plainComposition(g: Garment): string[] {
  return g.comps.map((c) => {
    const fs = ordered(c.fibres);
    const word = (f: (typeof fs)[number]) => `${f.organic ? "organic " : ""}${f.fromBamboo ? "viscose made from bamboo" : FIBRES[f.fibre].plain}`;
    const head = fs.length === 1 ? `All ${word(fs[0]!)}` : `${fs[0]!.percent >= 50 ? "Mostly" : "Largely"} ${word(fs[0]!)} (${fs[0]!.percent}%)`;
    const rest = fs.slice(1).map((f) => `${word(f)} (${f.percent}%) ${FIBRES[f.fibre].role}`);
    const sentence = `${head}${rest.length ? `, with ${rest.join(" and ")}` : ""}.`;
    return g.comps.length > 1 ? `${PARTS[c.part].en}: ${sentence[0]!.toLowerCase()}${sentence.slice(1)}` : sentence;
  });
}
