/**
 * Fibres, markets and the words a label must use in each. The filler picks a fibre id; the templates write the name
 * the market's rules give it. This is the mill's reading of the rules, not legal advice:
 *
 * - EU and UK: the fibre names of Regulation (EU) 1007/2011, Annex I (retained in UK law), in each member state's
 *   language. "Polyamide or nylon" is one entry there; Selvedge writes "polyamide".
 * - US: the generic names of the Textile Fiber Products Identification Act rules (16 CFR 303.7): "spandex", "nylon",
 *   "rayon". Bamboo is not a fibre: rayon made from bamboo is "rayon made from bamboo" (FTC; Kohl's and Walmart paid
 *   $2.5M and $3M in civil penalties in 2022 for selling rayon as "bamboo").
 * - Canada: English and French generic names, both on the label (Textile Labelling and Advertising Regulations).
 *
 * Where two markets would print different words in the same language (US "spandex", UK "elastane"), the label
 * carries a line for each. Where the words are the same, one line serves both.
 */

export const LANGS = ["en", "fr", "de", "it", "es"] as const;
export type Lang = (typeof LANGS)[number];

/** The naming system a market's words come from. */
export type Names = "eu" | "us" | "ca";

export const MARKETS = {
  US: { label: "United States", names: "us", langs: ["en"] },
  CA: { label: "Canada", names: "ca", langs: ["en", "fr"] },
  UK: { label: "United Kingdom", names: "eu", langs: ["en"] },
  DE: { label: "Germany", names: "eu", langs: ["de"] },
  FR: { label: "France", names: "eu", langs: ["fr"] },
  IT: { label: "Italy", names: "eu", langs: ["it"] },
  ES: { label: "Spain", names: "eu", langs: ["es"] },
} as const satisfies Record<string, { label: string; names: Names; langs: readonly Lang[] }>;
export type Market = keyof typeof MARKETS;
export const MARKET_IDS = Object.keys(MARKETS) as Market[];

type Word = Record<Lang, string>;

export type Fibre = {
  /** How a person would say it in an email ("merino wool" is a description; the label says "wool"). */
  plain: string;
  eu: Word;
  us: string;
  ca: { en: string; fr: string };
  /** The rule table's group (care.ts). */
  group: "animal" | "silk" | "plant" | "cellulosic" | "polyester" | "polyamide" | "elastane" | "acrylic";
  /** The undyed colour of the fibre, for the ribbon. */
  colour: string;
  /** Can a share of it be certified organic? */
  organic: boolean;
  /** What it does in a blend, for the email's plain words. */
  role: string;
  repair: string;
  end: string;
};

const same = (w: string): Word => ({ en: w, fr: w, de: w[0]!.toUpperCase() + w.slice(1), it: w, es: w });

export const FIBRES = {
  wool: {
    plain: "wool", eu: { en: "wool", fr: "laine", de: "Wolle", it: "lana", es: "lana" }, us: "wool", ca: { en: "wool", fr: "laine" },
    group: "animal", colour: "#e6dcc6", organic: true, role: "for warmth that breathes",
    repair: "Darn small holes early with a matching wool yarn; pills lift off with a comb.",
    end: "Wool is wanted for recycling: give it to a textile collection, not the bin.",
  },
  cashmere: {
    plain: "cashmere", eu: { en: "cashmere", fr: "cachemire", de: "Kaschmir", it: "cashmere", es: "cachemira" }, us: "cashmere", ca: { en: "cashmere", fr: "cachemire" },
    group: "animal", colour: "#d9c9ad", organic: false, role: "for softness",
    repair: "Pills are normal in the first wears: lift them with a cashmere comb.",
    end: "Cashmere is recycled into new yarn: give it to a textile collection.",
  },
  alpaca: {
    plain: "alpaca", eu: { en: "alpaca", fr: "alpaga", de: "Alpaka", it: "alpaca", es: "alpaca" }, us: "alpaca", ca: { en: "alpaca", fr: "alpaga" },
    group: "animal", colour: "#cdbb9c", organic: false, role: "for loft and warmth",
    repair: "Darn small holes early; brush the surface to lift the fibres back up.",
    end: "Give it to a textile collection: animal fibres are recycled into new yarn.",
  },
  silk: {
    plain: "silk", eu: { en: "silk", fr: "soie", de: "Seide", it: "seta", es: "seda" }, us: "silk", ca: { en: "silk", fr: "soie" },
    group: "silk", colour: "#f1e8d2", organic: true, role: "for its drape and sheen",
    repair: "A pulled thread can be eased back from the wrong side with a fine needle; don't cut it.",
    end: "Silk can be re-dyed or remade: take it to a tailor or a textile collection.",
  },
  cotton: {
    plain: "cotton", eu: { en: "cotton", fr: "coton", de: "Baumwolle", it: "cotone", es: "algodón" }, us: "cotton", ca: { en: "cotton", fr: "coton" },
    group: "plant", colour: "#f4f1ea", organic: true, role: "for comfort next to skin",
    repair: "Patch or darn worn knees and elbows; cotton takes a repair well.",
    end: "Pure cotton is recycled into new fibre: give it to a textile collection.",
  },
  linen: {
    plain: "linen", eu: { en: "linen", fr: "lin", de: "Leinen", it: "lino", es: "lino" }, us: "linen", ca: { en: "linen", fr: "lin" },
    group: "plant", colour: "#d8ccb1", organic: true, role: "to stay cool",
    repair: "Linen creases where it's worn; that's the cloth, not damage. Mend tears along the weave.",
    end: "Linen is a single plant fibre and recycles well: give it to a textile collection.",
  },
  viscose: {
    plain: "viscose", eu: { en: "viscose", fr: "viscose", de: "Viskose", it: "viscosa", es: "viscosa" }, us: "rayon", ca: { en: "rayon", fr: "rayonne" },
    group: "cellulosic", colour: "#efe4d6", organic: false, role: "for drape",
    repair: "Viscose is weaker wet: mend it dry, and don't wring it.",
    end: "Give it to a textile collection; blends are sorted by fibre there.",
  },
  modal: {
    plain: "modal", eu: same("modal"), us: "modal", ca: { en: "modal", fr: "modal" },
    group: "cellulosic", colour: "#eee6dc", organic: false, role: "for softness",
    repair: "Mend snags from the inside with a fine needle.",
    end: "Give it to a textile collection; blends are sorted by fibre there.",
  },
  lyocell: {
    plain: "lyocell", eu: { en: "lyocell", fr: "lyocell", de: "Lyocell", it: "liocell", es: "lyocell" }, us: "lyocell", ca: { en: "lyocell", fr: "lyocell" },
    group: "cellulosic", colour: "#ebe3d5", organic: false, role: "for a smooth, cool hand",
    repair: "Mend snags from the inside with a fine needle.",
    end: "Give it to a textile collection; blends are sorted by fibre there.",
  },
  polyester: {
    plain: "polyester", eu: { en: "polyester", fr: "polyester", de: "Polyester", it: "poliestere", es: "poliéster" }, us: "polyester", ca: { en: "polyester", fr: "polyester" },
    group: "polyester", colour: "#b9bfc2", organic: false, role: "for strength and quick drying",
    repair: "Small tears in a shell are patched with a repair tape on the inside.",
    end: "Give it back to the brand or a textile collection; polyester can be remade into new polyester.",
  },
  polyamide: {
    plain: "nylon", eu: { en: "polyamide", fr: "polyamide", de: "Polyamid", it: "poliammide", es: "poliamida" }, us: "nylon", ca: { en: "nylon", fr: "nylon" },
    group: "polyamide", colour: "#aab4bb", organic: false, role: "for strength where it wears",
    repair: "Patch small tears with a repair tape on the inside.",
    end: "Give it to a textile collection; blends are sorted by fibre there.",
  },
  elastane: {
    plain: "elastane", eu: { en: "elastane", fr: "élasthanne", de: "Elasthan", it: "elastan", es: "elastano" }, us: "spandex", ca: { en: "spandex", fr: "élasthanne" },
    group: "elastane", colour: "#d7b9b5", organic: false, role: "for stretch",
    repair: "Stretch goes with heat: keep it out of a hot dryer and off a hot iron.",
    end: "Give it to a textile collection; blends are sorted by fibre there.",
  },
  acrylic: {
    plain: "acrylic", eu: { en: "acrylic", fr: "acrylique", de: "Polyacryl", it: "acrilico", es: "acrílico" }, us: "acrylic", ca: { en: "acrylic", fr: "acrylique" },
    group: "acrylic", colour: "#cfc7c0", organic: false, role: "for bulk without weight",
    repair: "Pills lift off with a fabric shaver.",
    end: "Give it to a textile collection; blends are sorted by fibre there.",
  },
} as const satisfies Record<string, Fibre>;

/**
 * What can be picked. "bamboo" is in the list on purpose: it's the word people reach for, and the templates refuse it
 * with the fix (rules.ts) instead of a bare "not one of".
 */
export const FIBRE_IDS = [...(Object.keys(FIBRES) as (keyof typeof FIBRES)[]), "bamboo"] as const;
export type FibreId = keyof typeof FIBRES;

export const PARTS = {
  main: { en: "Main fabric", fr: "Tissu principal", de: "Oberstoff", it: "Tessuto principale", es: "Tejido principal" },
  lining: { en: "Lining", fr: "Doublure", de: "Futter", it: "Fodera", es: "Forro" },
  rib: { en: "Rib", fr: "Bord-côte", de: "Bündchen", it: "Costina", es: "Puños" },
  trim: { en: "Trim", fr: "Garniture", de: "Besatz", it: "Finitura", es: "Adorno" },
  pocket: { en: "Pocketing", fr: "Poches", de: "Taschenfutter", it: "Tasche", es: "Bolsillos" },
  fill: { en: "Filling", fr: "Garnissage", de: "Füllung", it: "Imbottitura", es: "Relleno" },
} as const satisfies Record<string, Word>;
export type Part = keyof typeof PARTS;
export const PART_IDS = Object.keys(PARTS) as Part[];

export const COUNTRIES = {
  portugal: { en: "Portugal", fr: "au Portugal", de: "Portugal", it: "Portogallo", es: "Portugal" },
  italy: { en: "Italy", fr: "en Italie", de: "Italien", it: "Italia", es: "Italia" },
  turkiye: { en: "Türkiye", fr: "en Turquie", de: "der Türkei", it: "Turchia", es: "Turquía" },
  lithuania: { en: "Lithuania", fr: "en Lituanie", de: "Litauen", it: "Lituania", es: "Lituania" },
  romania: { en: "Romania", fr: "en Roumanie", de: "Rumänien", it: "Romania", es: "Rumanía" },
  uk: { en: "the United Kingdom", fr: "au Royaume-Uni", de: "dem Vereinigten Königreich", it: "Regno Unito", es: "Reino Unido" },
  india: { en: "India", fr: "en Inde", de: "Indien", it: "India", es: "India" },
  peru: { en: "Peru", fr: "au Pérou", de: "Peru", it: "Perù", es: "Perú" },
  japan: { en: "Japan", fr: "au Japon", de: "Japan", it: "Giappone", es: "Japón" },
  vietnam: { en: "Vietnam", fr: "au Viêt Nam", de: "Vietnam", it: "Vietnam", es: "Vietnam" },
  china: { en: "China", fr: "en Chine", de: "China", it: "Cina", es: "China" },
} as const satisfies Record<string, Word>;
export type Country = keyof typeof COUNTRIES;
export const COUNTRY_IDS = Object.keys(COUNTRIES) as Country[];

const MADE_IN: Record<Lang, (c: Word) => string> = {
  en: (c) => `Made in ${c.en}`,
  fr: (c) => `Fabriqué ${c.fr}`,
  de: (c) => `Hergestellt in ${c.de}`,
  it: (c) => `Prodotto in ${c.it}`,
  es: (c) => `Fabricado en ${c.es}`,
};
export const madeIn = (lang: Lang, country: Country) => MADE_IN[lang](COUNTRIES[country]);

/** A fibre's name for a naming system, in a language. */
export function fibreName(id: FibreId, names: Names, lang: Lang): string {
  const f: Fibre = FIBRES[id];
  if (names === "us") return f.us;
  if (names === "ca") return lang === "fr" ? f.ca.fr : f.ca.en;
  return f.eu[lang];
}

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "2Y", "3Y", "4Y", "6Y", "8Y", "10Y", "W28", "W30", "W32", "W34", "W36", "36", "38", "40", "42", "44"] as const;
export type Size = (typeof SIZES)[number];

export const CONSTRUCTIONS = ["plain", "twill", "satin", "jersey", "rib"] as const;
export type Construction = (typeof CONSTRUCTIONS)[number];

export const CONSTRUCTION_WORDS: Record<Construction, string> = {
  plain: "a plain weave",
  twill: "a twill weave",
  satin: "a satin weave",
  jersey: "a jersey knit",
  rib: "a rib knit",
};
