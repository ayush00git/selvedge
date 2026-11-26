/**
 * Selvedge label specification: generated from the selvedge repository (templates/label-spec.tsx and the kit it imports) by
 * scripts/gallery.ts, as one file for the Hyper Elements gallery. The template is T; the default export draws its
 * example in its a4 format. Don't edit: change the template and run npm run gallery.
 */
import { Circle, Column, defineTheme, Document, extendTheme, Heading, PageFooter, PageHeader, PageNumber, Path, prop, Rect, Row, Svg, Table, TableCell, TableRow, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";

export const meta = {
  title: "Selvedge label specification",
  description: "The mill's A4 spec for a garment's labels: the label at 1:1 beside rulers, every line per market, every symbol, and the size run imposed four to a sheet with collation codes.",
  root: "Document"
};

// templates/_kit/units.ts
/** Rounds a length to hundredths of a pixel, so drawings stay stable between renderers. */
const r = (v: number) => Math.round(v * 100) / 100;

// templates/_kit/fonts.ts
/**
 * Every typeface Selvedge draws with, as static TTFs from Google Fonts (the CLI fetches and caches them; the scripts
 * and tests use scripts/fonts.ts). TTF, not WOFF2: the image and PDF renderers can't draw WOFF2.
 *
 * The mill's own faces: IBM Plex Sans Condensed for everything legal on a label (it holds a long line of French or
 * German composition at 6 pt and stays legible), and Newsreader for the mill's documents. Each brand then brings a
 * display face for its name and a text face for its email and page.
 */

type Face = { family: string; src: string; weight: 400 | 500 | 600 | 700; style?: "normal" | "italic" };

const G = "https://fonts.gstatic.com/s/";

const LABEL_FACE = "IBM Plex Sans Condensed";
const MILL_FACE = "Newsreader";

const LABEL_FONTS: Face[] = [
  { family: LABEL_FACE, src: `${G}ibmplexsanscondensed/v15/Gg8lN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHbau.ttf`, weight: 400 },
  { family: LABEL_FACE, src: `${G}ibmplexsanscondensed/v15/Gg8gN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHY527Ivr.ttf`, weight: 600 },
];

const MILL_FONTS: Face[] = [
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438weI_ADA.ttf`, weight: 400 },
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438wpojADA.ttf`, weight: 600 },
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438wn4jADA.ttf`, weight: 700 },
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9kfjOCX1hbuyalUrK439vogqC9yFZCYg7oRZaLP4obnf7fTXglsMwoT-ZA.ttf`, weight: 400, style: "italic" },
];

/** Each brand's two faces. */
const BRAND_FONTS = {
  ullvik: {
    display: { family: "Young Serif", src: `${G}youngserif/v2/3qTpojO2nS2VtkB3KtkQZ2t6.ttf`, weight: 400 },
    text: [
      { family: "Instrument Sans", src: `${G}instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSTF-Qf1.ttf`, weight: 400 },
      { family: "Instrument Sans", src: `${G}instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSQb_gf1.ttf`, weight: 600 },
    ],
  },
  pipit: {
    display: { family: "DM Serif Display", src: `${G}dmserifdisplay/v17/-nFnOHM81r4j6k0gjAW3mujVU2B2K_c.ttf`, weight: 400 },
    text: [
      { family: "Nunito", src: `${G}nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDLshRTM.ttf`, weight: 400 },
      { family: "Nunito", src: `${G}nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDFwmRTM.ttf`, weight: 700 },
    ],
  },
  alcova: {
    display: { family: "Italiana", src: `${G}italiana/v21/QldNNTtLsx4E__B0XTmR.ttf`, weight: 400 },
    text: [
      { family: "Lora", src: `${G}lora/v37/0QI6MX1D_JOuGQbT0gvTJPa787weuyJG.ttf`, weight: 400 },
      { family: "Lora", src: `${G}lora/v37/0QI6MX1D_JOuGQbT0gvTJPa787zAvCJG.ttf`, weight: 600 },
    ],
  },
  corrie: {
    display: { family: "Barlow Condensed", src: `${G}barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B4873_3E.ttf`, weight: 600 },
    text: [
      { family: "Barlow", src: `${G}barlow/v13/7cHpv4kjgoGqM7EPCw.ttf`, weight: 400 },
      { family: "Barlow", src: `${G}barlow/v13/7cHqv4kjgoGqM7E30-8c4A.ttf`, weight: 600 },
    ],
  },
  lunaire: {
    display: { family: "Playfair Display", src: `${G}playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf`, weight: 500, style: "italic" },
    text: [
      { family: "Cormorant Garamond", src: `${G}cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_v86GnM.ttf`, weight: 400 },
      { family: "Cormorant Garamond", src: `${G}cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_iE9GnM.ttf`, weight: 600 },
    ],
  },
  hardpan: {
    display: { family: "Zilla Slab", src: `${G}zillaslab/v12/dFa5ZfeM_74wlPZtksIFYoEf2HQ.ttf`, weight: 700 },
    text: [
      { family: "Bitter", src: `${G}bitter/v42/raxhHiqOu8IVPmnRc6SY1KXhnF_Y8fbfCL8.ttf`, weight: 400 },
      { family: "Bitter", src: `${G}bitter/v42/raxhHiqOu8IVPmnRc6SY1KXhnF_Y8SjYCL8.ttf`, weight: 600 },
    ],
  },
} satisfies Record<string, { display: Face; text: Face[] }>;

type BrandId = keyof typeof BRAND_FONTS;

/** Every face a root needs for one brand. */
const facesFor = (brand: BrandId, ...extra: Face[][]): Face[] => [BRAND_FONTS[brand].display, ...BRAND_FONTS[brand].text, ...extra.flat()];

/** Every face in the project, once (for scripts that render many brands in one image). */
const ALL_FACES: Face[] = [
  ...LABEL_FONTS,
  ...MILL_FONTS,
  ...Object.values(BRAND_FONTS).flatMap((b) => [b.display, ...b.text]),
];

// templates/_kit/brands.ts
/**
 * The mill and its six brands (all fictional). Each brand is one record: its name, its two faces, the colours of its
 * label (the tape it's printed on and the thread or ink) and of its paper (email and page), one accent, its web domain
 * and a line of voice. Six brands, one structure: what differs is data.
 *
 * Why these colours: every label ground is an undyed or natural cloth (wool, cotton, flax, a technical grey, black
 * satin, tan jacron for the denim patch) and every accent is a dyestuff a mill would actually stock. The accent is
 * drawn as text on the label ground, so each one must reach WCAG AA (4.5:1) there; test/contrast.test.ts proves the
 * six do, and the templates refuse a seasonal accent that doesn't, with the nearest shade that would.
 */

const MILL = {
  name: "Wickham Narrow Fabrics",
  place: "Macclesfield",
  short: "Wickham",
  paper: "#f3eee3",
  ink: "#1c1a17",
  thread: "#8f2b1d",
  rule: "#8b857a",
  faint: "#d9d1c1",
} as const;

type Brand = {
  id: BrandId;
  name: string;
  /** What the brand makes, as the mill's order book says it. */
  makes: string;
  domain: string;
  label: { ground: string; ink: string };
  paper: { ground: string; ink: string; muted: string; rule: string };
  accent: string;
  /** The brand's display name is set in capitals with this tracking (em), or as written (null). */
  caps: number | null;
  voice: string;
  /** The line in the email's sign-off. */
  signoff: string;
};

const BRANDS: Record<BrandId, Brand> = {
  ullvik: {
    id: "ullvik",
    name: "Ullvik",
    makes: "merino knitwear, knitted on the Norwegian west coast",
    domain: "ullvik.example",
    label: { ground: "#ece5d6", ink: "#1d2a2f" },
    paper: { ground: "#f6f2ea", ink: "#1d2a2f", muted: "#55626a", rule: "#d6d0c4" },
    accent: "#2f5468",
    caps: 0.18,
    voice: "Plain and calm. Short sentences. Talks about weather, wear and keeping things for years.",
    signoff: "Knitted to be kept",
  },
  pipit: {
    id: "pipit",
    name: "Pipit",
    makes: "organic-cotton clothes for children aged 2 to 10",
    domain: "pipit.example",
    label: { ground: "#f6f1e7", ink: "#2b2622" },
    paper: { ground: "#fbf8f2", ink: "#2b2622", muted: "#675d55", rule: "#e3dbcd" },
    accent: "#a3412a",
    caps: null,
    voice: "Warm and practical, written to a busy parent. Never cute, never baby talk.",
    signoff: "Made to be handed down",
  },
  alcova: {
    id: "alcova",
    name: "Alcova",
    makes: "linen resortwear, cut and sewn in Portugal",
    domain: "alcova.example",
    label: { ground: "#efe6d4", ink: "#2a2520" },
    paper: { ground: "#f7f1e6", ink: "#2a2520", muted: "#6b5f52", rule: "#e0d5c2" },
    accent: "#8c3f24",
    caps: 0.3,
    voice: "Unhurried, sun and salt. Linen should look lived in.",
    signoff: "Linen gets better with wear",
  },
  corrie: {
    id: "corrie",
    name: "Corrie",
    makes: "technical outerwear for the hills: taped shells and stretch softshells",
    domain: "corrie.example",
    label: { ground: "#e6e8e5", ink: "#17191a" },
    paper: { ground: "#f2f3f1", ink: "#17191a", muted: "#545a5c", rule: "#d3d7d3" },
    accent: "#a63a00",
    caps: 0.08,
    voice: "Direct, specific and a little dry. Tells you what to do and why.",
    signoff: "Look after it and it'll look after you",
  },
  lunaire: {
    id: "lunaire",
    name: "Lunaire",
    makes: "silk eveningwear, made in small runs in Como",
    domain: "lunaire.example",
    label: { ground: "#18161b", ink: "#ece3cf" },
    paper: { ground: "#f5f1ea", ink: "#221e24", muted: "#625a63", rule: "#ddd5cc" },
    accent: "#c9a45c",
    caps: null,
    voice: "Quiet and exact. Silk is precious, not fragile; say how to keep it, never fuss.",
    signoff: "With care, for evenings to come",
  },
  hardpan: {
    id: "hardpan",
    name: "Hardpan",
    makes: "selvedge denim and workwear, woven on shuttle looms",
    domain: "hardpan.example",
    label: { ground: "#cfae84", ink: "#2a1d12" },
    paper: { ground: "#f4eee4", ink: "#231a12", muted: "#65584a", rule: "#ddd2c1" },
    accent: "#1f2c57",
    caps: 0.06,
    voice: "Workshop talk. Wash less, wear more, fix it when it goes.",
    signoff: "Wear it in, not out",
  },
};

const BRAND_IDS = Object.keys(BRANDS) as BrandId[];

const displayFace = (id: BrandId): Face => BRAND_FONTS[id].display;
const textFace = (id: BrandId) => BRAND_FONTS[id].text[0]!.family;

/** The brand's name as its label sets it. */
const brandMark = (b: Brand) => (b.caps === null ? b.name : b.name.toUpperCase());

// templates/_kit/fibres.ts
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

const LANGS = ["en", "fr", "de", "it", "es"] as const;
type Lang = (typeof LANGS)[number];

/** The naming system a market's words come from. */
type Names = "eu" | "us" | "ca";

const MARKETS = {
  US: { label: "United States", names: "us", langs: ["en"] },
  CA: { label: "Canada", names: "ca", langs: ["en", "fr"] },
  UK: { label: "United Kingdom", names: "eu", langs: ["en"] },
  DE: { label: "Germany", names: "eu", langs: ["de"] },
  FR: { label: "France", names: "eu", langs: ["fr"] },
  IT: { label: "Italy", names: "eu", langs: ["it"] },
  ES: { label: "Spain", names: "eu", langs: ["es"] },
} as const satisfies Record<string, { label: string; names: Names; langs: readonly Lang[] }>;
type Market = keyof typeof MARKETS;
const MARKET_IDS = Object.keys(MARKETS) as Market[];

type Word = Record<Lang, string>;

type Fibre = {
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

const FIBRES = {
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
const FIBRE_IDS = [...(Object.keys(FIBRES) as (keyof typeof FIBRES)[]), "bamboo"] as const;
type FibreId = keyof typeof FIBRES;

const PARTS = {
  main: { en: "Main fabric", fr: "Tissu principal", de: "Oberstoff", it: "Tessuto principale", es: "Tejido principal" },
  lining: { en: "Lining", fr: "Doublure", de: "Futter", it: "Fodera", es: "Forro" },
  rib: { en: "Rib", fr: "Bord-côte", de: "Bündchen", it: "Costina", es: "Puños" },
  trim: { en: "Trim", fr: "Garniture", de: "Besatz", it: "Finitura", es: "Adorno" },
  pocket: { en: "Pocketing", fr: "Poches", de: "Taschenfutter", it: "Tasche", es: "Bolsillos" },
  fill: { en: "Filling", fr: "Garnissage", de: "Füllung", it: "Imbottitura", es: "Relleno" },
} as const satisfies Record<string, Word>;
type Part = keyof typeof PARTS;
const PART_IDS = Object.keys(PARTS) as Part[];

const COUNTRIES = {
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
type Country = keyof typeof COUNTRIES;
const COUNTRY_IDS = Object.keys(COUNTRIES) as Country[];

const MADE_IN: Record<Lang, (c: Word) => string> = {
  en: (c) => `Made in ${c.en}`,
  fr: (c) => `Fabriqué ${c.fr}`,
  de: (c) => `Hergestellt in ${c.de}`,
  it: (c) => `Prodotto in ${c.it}`,
  es: (c) => `Fabricado en ${c.es}`,
};
const madeIn = (lang: Lang, country: Country) => MADE_IN[lang](COUNTRIES[country]);

/** A fibre's name for a naming system, in a language. */
function fibreName(id: FibreId, names: Names, lang: Lang): string {
  const f: Fibre = FIBRES[id];
  if (names === "us") return f.us;
  if (names === "ca") return lang === "fr" ? f.ca.fr : f.ca.en;
  return f.eu[lang];
}

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "2Y", "3Y", "4Y", "6Y", "8Y", "10Y", "W28", "W30", "W32", "W34", "W36", "36", "38", "40", "42", "44"] as const;
type Size = (typeof SIZES)[number];

const CONSTRUCTIONS = ["plain", "twill", "satin", "jersey", "rib"] as const;
type Construction = (typeof CONSTRUCTIONS)[number];

const CONSTRUCTION_WORDS: Record<Construction, string> = {
  plain: "a plain weave",
  twill: "a twill weave",
  satin: "a satin weave",
  jersey: "a jersey knit",
  rib: "a rib knit",
};

// templates/_kit/metrics.ts
/** Generated by scripts/metrics.ts from IBM Plex Sans Condensed: advance widths in 1/1000 em. Don't edit. */
const ADVANCE: Record<number, Record<string, number>> = {"400":{"0":540,"1":540,"2":540,"3":540,"4":540,"5":540,"6":540,"7":540,"8":540,"9":540," ":212,"!":258,"\"":382,"#":637,"$":538,"%":837,"&":626,"'":220,"(":302,")":302,"*":414,"+":540,",":248,"-":360,".":248,"/":349,":":258,";":258,"<":540,"=":540,">":540,"?":431,"@":803,"A":579,"B":589,"C":561,"D":607,"E":526,"F":505,"G":627,"H":637,"I":362,"J":462,"K":574,"L":453,"M":730,"N":637,"O":638,"P":548,"Q":638,"R":578,"S":525,"T":516,"U":611,"V":549,"W":808,"X":555,"Y":534,"Z":524,"[":286,"\\":349,"]":286,"^":540,"_":508,"`":540,"a":483,"b":524,"c":454,"d":524,"e":495,"f":294,"g":477,"h":513,"i":228,"j":228,"k":477,"l":247,"m":787,"n":513,"o":504,"p":524,"q":524,"r":332,"s":439,"t":318,"u":513,"v":445,"w":698,"x":459,"y":451,"z":421,"{":310,"|":288,"}":310,"~":540," ":212,"¡":258,"¢":465,"£":535,"¤":544,"¥":546,"¦":288,"§":526,"¨":540,"©":700,"ª":362,"«":463,"¬":540,"­":0,"®":428,"¯":540,"°":422,"±":540,"²":320,"³":320,"´":540,"µ":518,"¶":588,"·":296,"¸":540,"¹":320,"º":360,"»":463,"¼":732,"½":760,"¾":722,"¿":422,"À":579,"Á":579,"Â":579,"Ã":579,"Ä":579,"Å":579,"Æ":820,"Ç":561,"È":526,"É":526,"Ê":526,"Ë":526,"Ì":362,"Í":362,"Î":362,"Ï":362,"Ð":610,"Ñ":637,"Ò":638,"Ó":638,"Ô":638,"Õ":638,"Ö":638,"×":540,"Ø":638,"Ù":611,"Ú":611,"Û":611,"Ü":611,"Ý":534,"Þ":548,"ß":579,"à":483,"á":483,"â":483,"ã":483,"ä":483,"å":483,"æ":782,"ç":454,"è":495,"é":495,"ê":495,"ë":495,"ì":228,"í":228,"î":228,"ï":228,"ð":502,"ñ":513,"ò":504,"ó":504,"ô":504,"õ":504,"ö":504,"÷":540,"ø":504,"ù":513,"ú":513,"û":513,"ü":513,"ý":451,"þ":524,"ÿ":451,"Ā":579,"ā":483,"Ă":579,"ă":483,"Ą":579,"ą":483,"Ć":561,"ć":454,"Ĉ":561,"ĉ":454,"Ċ":561,"ċ":454,"Č":561,"č":454,"Ď":607,"ď":534,"Đ":610,"đ":524,"Ē":526,"ē":495,"Ĕ":526,"ĕ":495,"Ė":526,"ė":495,"Ę":526,"ę":495,"Ě":526,"ě":495,"Ĝ":627,"ĝ":480,"Ğ":627,"ğ":480,"Ġ":627,"ġ":480,"Ģ":627,"ģ":480,"Ĥ":637,"ĥ":513,"Ħ":644,"ħ":513,"Ĩ":362,"ĩ":228,"Ī":362,"ī":228,"Ĭ":362,"ĭ":228,"Į":362,"į":228,"İ":362,"ı":228,"Ĳ":582,"ĳ":456,"Ĵ":462,"ĵ":228,"Ķ":574,"ķ":477,"ĸ":477,"Ĺ":453,"ĺ":247,"Ļ":453,"ļ":247,"Ľ":453,"ľ":249,"Ŀ":453,"ŀ":327,"Ł":461,"ł":252,"Ń":637,"ń":513,"Ņ":637,"ņ":513,"Ň":637,"ň":513,"ŉ":761,"Ŋ":637,"ŋ":513,"Ō":638,"ō":504,"Ŏ":638,"ŏ":504,"Ő":638,"ő":504,"Œ":886,"œ":836,"Ŕ":578,"ŕ":332,"Ŗ":578,"ŗ":332,"Ř":578,"ř":332,"Ś":525,"ś":439,"Ŝ":525,"ŝ":439,"Ş":525,"ş":439,"Š":525,"š":439,"Ţ":516,"ţ":318,"Ť":516,"ť":318,"Ŧ":516,"ŧ":323,"Ũ":611,"ũ":513,"Ū":611,"ū":513,"Ŭ":611,"ŭ":513,"Ů":611,"ů":513,"Ű":611,"ű":513,"Ų":611,"ų":513,"Ŵ":808,"ŵ":698,"Ŷ":534,"ŷ":451,"Ÿ":534,"Ź":524,"ź":421,"Ż":524,"ż":421,"Ž":524,"ž":421,"ſ":253,"–":528,"—":702,"’":248,"“":431,"”":431,"…":729},"600":{"0":540,"1":540,"2":540,"3":540,"4":540,"5":540,"6":540,"7":540,"8":540,"9":540," ":212,"!":284,"\"":429,"#":582,"$":533,"%":870,"&":644,"'":235,"(":303,")":303,"*":514,"+":540,",":274,"-":362,".":274,"/":401,":":282,";":282,"<":540,"=":540,">":540,"?":447,"@":811,"A":606,"B":600,"C":581,"D":625,"E":544,"F":523,"G":641,"H":651,"I":387,"J":494,"K":614,"L":473,"M":737,"N":651,"O":642,"P":583,"Q":642,"R":601,"S":546,"T":524,"U":624,"V":583,"W":861,"X":595,"Y":566,"Z":540,"[":299,"\\":401,"]":299,"^":540,"_":502,"`":540,"a":507,"b":544,"c":464,"d":544,"e":505,"f":328,"g":492,"h":532,"i":252,"j":255,"k":511,"l":268,"m":802,"n":532,"o":506,"p":544,"q":544,"r":357,"s":449,"t":334,"u":533,"v":476,"w":739,"x":488,"y":483,"z":452,"{":329,"|":346,"}":329,"~":540," ":212,"¡":284,"¢":491,"£":520,"¤":560,"¥":575,"¦":346,"§":515,"¨":540,"©":712,"ª":395,"«":494,"¬":540,"­":0,"®":420,"¯":540,"°":422,"±":540,"²":319,"³":320,"´":540,"µ":539,"¶":603,"·":316,"¸":540,"¹":320,"º":383,"»":494,"¼":728,"½":757,"¾":718,"¿":439,"À":606,"Á":606,"Â":606,"Ã":606,"Ä":606,"Å":606,"Æ":859,"Ç":581,"È":544,"É":544,"Ê":544,"Ë":544,"Ì":387,"Í":387,"Î":387,"Ï":387,"Ð":626,"Ñ":651,"Ò":642,"Ó":642,"Ô":642,"Õ":642,"Ö":642,"×":540,"Ø":641,"Ù":624,"Ú":624,"Û":624,"Ü":624,"Ý":566,"Þ":582,"ß":613,"à":507,"á":507,"â":507,"ã":507,"ä":507,"å":507,"æ":782,"ç":464,"è":505,"é":505,"ê":505,"ë":505,"ì":254,"í":254,"î":254,"ï":254,"ð":533,"ñ":532,"ò":506,"ó":506,"ô":506,"õ":506,"ö":506,"÷":540,"ø":512,"ù":533,"ú":533,"û":533,"ü":533,"ý":483,"þ":544,"ÿ":483,"Ā":606,"ā":507,"Ă":606,"ă":507,"Ą":606,"ą":506,"Ć":581,"ć":464,"Ĉ":581,"ĉ":464,"Ċ":581,"ċ":464,"Č":581,"č":464,"Ď":625,"ď":580,"Đ":626,"đ":543,"Ē":544,"ē":505,"Ĕ":544,"ĕ":505,"Ė":544,"ė":505,"Ę":543,"ę":505,"Ě":544,"ě":505,"Ĝ":641,"ĝ":500,"Ğ":641,"ğ":500,"Ġ":641,"ġ":500,"Ģ":641,"ģ":500,"Ĥ":651,"ĥ":532,"Ħ":657,"ħ":531,"Ĩ":387,"ĩ":254,"Ī":387,"ī":254,"Ĭ":387,"ĭ":254,"Į":388,"į":254,"İ":387,"ı":254,"Ĳ":589,"ĳ":507,"Ĵ":494,"ĵ":255,"Ķ":614,"ķ":511,"ĸ":511,"Ĺ":473,"ĺ":268,"Ļ":473,"ļ":268,"Ľ":473,"ľ":293,"Ŀ":473,"ŀ":376,"Ł":481,"ł":268,"Ń":651,"ń":532,"Ņ":651,"ņ":532,"Ň":651,"ň":532,"ŉ":801,"Ŋ":649,"ŋ":531,"Ō":642,"ō":506,"Ŏ":642,"ŏ":506,"Ő":642,"ő":506,"Œ":896,"œ":818,"Ŕ":601,"ŕ":357,"Ŗ":601,"ŗ":357,"Ř":601,"ř":357,"Ś":546,"ś":449,"Ŝ":546,"ŝ":449,"Ş":551,"ş":449,"Š":546,"š":449,"Ţ":524,"ţ":334,"Ť":524,"ť":334,"Ŧ":528,"ŧ":340,"Ũ":624,"ũ":533,"Ū":624,"ū":533,"Ŭ":624,"ŭ":533,"Ů":624,"ů":533,"Ű":624,"ű":533,"Ų":625,"ų":532,"Ŵ":861,"ŵ":739,"Ŷ":566,"ŷ":483,"Ÿ":566,"Ź":540,"ź":452,"Ż":540,"ż":452,"Ž":540,"ž":452,"ſ":278,"–":528,"—":702,"’":269,"“":474,"”":474,"…":790}};

// templates/_kit/care.ts
/**
 * Care: the parameters a filler gives, the symbols they draw (in the fixed order wash, bleach, dry, iron,
 * professional care, as ASTM D5489 sets them out), the one-line instruction each one says, and the mill's rule table
 * of care that would ruin a fibre. The table is the mill's policy, written from what each fibre does (wool felts in
 * heat and agitation, silk loses its sheen to alkali and heat, elastane loses its stretch to chlorine and heat); it is
 * not a standard and not legal advice.
 */

const WASH = ["30", "40", "60", "95", "hand", "no"] as const;
const CYCLE = ["normal", "gentle", "very-gentle"] as const;
const BLEACH = ["any", "non-chlorine", "no"] as const;
const TUMBLE = ["normal", "low", "no"] as const;
const NATURAL = ["line", "flat", "drip"] as const;
const IRON = ["high", "medium", "low", "no"] as const;
const DRYCLEAN = ["P", "F", "no"] as const;

type Care = {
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
type Symbol =
  | { kind: "wash"; temp: 30 | 40 | 60 | 95; bars: 0 | 1 | 2 }
  | { kind: "hand" }
  | { kind: "no-wash" }
  | { kind: "bleach"; allow: "any" | "non-chlorine" | "no" }
  | { kind: "tumble"; heat: "normal" | "low" | "no" }
  | { kind: "natural"; how: "line" | "flat" | "drip" }
  | { kind: "iron"; heat: "high" | "medium" | "low" | "no" }
  | { kind: "dryclean"; solvent: "P" | "F" | "no" }
  | { kind: "wetclean" };

const symbolId = (s: Symbol): string => {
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
function symbolsFor(c: Care): Symbol[] {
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
function everySymbol(): Symbol[] {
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
function* everyCare(): Generator<Care> {
  for (const wash of WASH) for (const cycle of CYCLE) for (const bleach of BLEACH) for (const tumble of TUMBLE)
    for (const natural of NATURAL) for (const iron of IRON) for (const dryclean of DRYCLEAN) for (const wetclean of [false, true])
      yield { wash, cycle, bleach, tumble, natural, iron, dryclean, wetclean };
}

const CYCLE_WORDS = { normal: "a normal cycle", gentle: "a gentle cycle", "very-gentle": "a very gentle cycle" } as const;

/** What each symbol says, in one plain line (the email, the page, the spec). */
function instruction(s: Symbol): string {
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

type Component = { part: Part; fibres: { fibre: FibreId | "bamboo"; percent: number; organic?: boolean }[] };

const ORDER = { "30": 30, "40": 40, "60": 60, "95": 95, hand: 0, no: 0 } as const;
const IRON_RANK = { no: 0, low: 1, medium: 2, high: 3 } as const;

/** A problem with the care given, in words a person can act on; or null. */
function careProblems(components: readonly Component[], c: Care): string[] {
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

// templates/_kit/colour.ts
/**
 * WCAG 2 contrast, and the nearest shade of a colour that reaches a ratio on a ground: the same hue and saturation,
 * the lightness moved away from the ground one step at a time. Used to refuse a seasonal accent the label or email
 * couldn't read, with a shade that would pass.
 */

function hex(c: string): [number, number, number] {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c.trim());
  if (!m) throw new Error(`"${c}" isn't a colour as #rrggbb`);
  const h = m[1]!.length === 3 ? [...m[1]!].map((x) => x + x).join("") : m[1]!;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

const isHex = (c: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c.trim());

const toHex = (rgb: number[]) => "#" + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");

function luminance(c: string): number {
  const [r, g, b] = hex(c).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
}

/** Ratio as a person reads it: 1.42:1, rounded down so a 4.499 never shows as 4.5. */
const ratio = (r: number) => `${(Math.floor(r * 100) / 100).toFixed(2)}:1`;

function hsl(c: string): [number, number, number] {
  const [r, g, b] = hex(c).map((v) => v / 255) as [number, number, number];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}

function fromHsl(h: number, s: number, l: number): string {
  if (s === 0) return toHex([l * 255, l * 255, l * 255]);
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const t = (x: number) => {
    x = (x + 1) % 1;
    if (x < 1 / 6) return p + (q - p) * 6 * x;
    if (x < 1 / 2) return q;
    if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
    return p;
  };
  return toHex([t(h + 1 / 3) * 255, t(h) * 255, t(h - 1 / 3) * 255]);
}

/**
 * The nearest shade of `colour` with at least `min` contrast on `ground`: lightness moved in steps of 0.5%, darker on
 * a light ground and lighter on a dark one. Checked as hex, so what's returned is what passes.
 */
function nearestPassing(colour: string, ground: string, min = 4.5): string {
  if (contrast(colour, ground) >= min) return colour.toLowerCase();
  const [h, s, l] = hsl(colour);
  const darker = luminance(ground) > 0.18;
  for (let step = 1; step <= 200; step++) {
    const next = Math.min(1, Math.max(0, l + (darker ? -1 : 1) * step * 0.005));
    const c = fromHsl(h, s, next);
    if (contrast(c, ground) >= min) return c;
  }
  return darker ? "#000000" : "#ffffff";
}

// templates/_kit/text.ts
/**
 * The words on a label: composition per component (largest share first), country of origin and the dealer numbers,
 * in every language the label's markets need, with lines where two markets' words differ. Then broken into lines
 * by the label face's own advance widths (metrics.ts), so the templates know before drawing whether a label holds
 * them all. Each line is drawn as its own block, so the drawing breaks exactly where this measure did.
 */


type Fibreshare = { fibre: FibreId; percent: number; organic: boolean; fromBamboo: boolean };
type Comp = { part: Part; fibres: Fibreshare[] };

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
const ordered = (fibres: readonly Fibreshare[]) => {
  const rank = Object.keys(FIBRES);
  return [...fibres].sort((a, b) => b.percent - a.percent || rank.indexOf(a.fibre) - rank.indexOf(b.fibre));
};

function composition(comps: readonly Comp[], names: Names, lang: Lang): string[] {
  return comps.map((c) => {
    const list = ordered(c.fibres).map((f) => `${f.percent}%\u00a0${name(f, names, lang)}`).join(", ");
    return comps.length === 1 ? list : `${PARTS[c.part][lang]} ${list}`;
  });
}

type Block = { key: string; markets: Market[]; lang: Lang; lines: string[] };

/**
 * One block per language and naming system the markets need, in a fixed order (English first). Two markets whose
 * words come out the same share a block.
 */
function blocks(comps: readonly Comp[], markets: readonly Market[], origin: Country | undefined): Block[] {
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
function width(text: string, sizeMm: number, weight: 400 | 600 = 400): number {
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
function wrap(text: string, sizeMm: number, measure: number, weight: 400 | 600 = 400): string[] {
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

// templates/_kit/label.ts
/**
 * The sewn label's geometry, in millimetres, and the plan of what goes on each face. One label stock: a centre-fold
 * printed satin label, 30 × 160 mm flat, folded to 30 × 80 mm, its two open ends (6 mm) sewn into the seam. Text is
 * the mill's label face at 6 pt (2.12 mm), never smaller: what doesn't fit goes on a booklet label instead.
 *
 * Front: the brand, the size, the fibre ribbon, then composition. Back: composition carried over, origin, the dealer
 * numbers, the care symbols in two rows, the QR code to the care page.
 */


const PT = 0.3528; // mm per point

const LABEL = {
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

const lineHeight = LABEL.text * LABEL.lead;
const bottom = LABEL.height - LABEL.seam - 1.6;

/** The height free for text on each face. */
const FRONT_TEXT = bottom - LABEL.top - LABEL.brand - LABEL.gap - LABEL.size - LABEL.gap - LABEL.ribbon - LABEL.gap;
const BACK_TEXT = bottom - LABEL.top - (2 * LABEL.symbol + LABEL.symbolGap) - LABEL.gap - LABEL.qr - LABEL.gap;

type Laid = { block: Block; lines: string[] };
type Plan = { front: Laid[]; back: Laid[]; dealer: string[]; used: number; capacity: number };

const height = (laid: Laid[]) => laid.reduce((h, l, i) => h + l.lines.length * lineHeight + (i ? LABEL.blockGap : 0), 0);

/**
 * Lays the label's words out over its two faces, a whole block at a time: composition blocks on the front while they
 * fit, the rest on the back with the dealer numbers. Throws, with the booklet as the fix, when they don't fit.
 */
function plan(comps: readonly Comp[], markets: readonly Market[], origin: Country | undefined, dealer: string[]): Plan {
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

// templates/_kit/garment.ts
/**
 * From the values a filler gave to the garment the templates draw: every rule that needs more than one field, checked
 * here, once, for all four templates. Each refusal is thrown in plain words that name the field and say the fix; a
 * template's render calls garment() first, so its error reaches `check` as `template/render … render threw: <words>`.
 */







/** Where each garment's care page lives (the QR code opens it). One constant: change it here. */
const CARE_BASE = "https://ayush00git.github.io/selvedge/care";
/** Where the email's symbol images are served from: the PNGs committed in assets/symbols/. */
const ASSET_BASE = "https://raw.githubusercontent.com/ayush00git/selvedge/HEAD/assets";
const CARE_HOST = new URL(CARE_BASE).host;

type GarmentValues = {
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

type Garment = {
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

function garment(v: GarmentValues): Garment {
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
function plainComposition(g: Garment): string[] {
  return g.comps.map((c) => {
    const fs = ordered(c.fibres);
    const word = (f: (typeof fs)[number]) => `${f.organic ? "organic " : ""}${f.fromBamboo ? "viscose made from bamboo" : FIBRES[f.fibre].plain}`;
    const head = fs.length === 1 ? `All ${word(fs[0]!)}` : `${fs[0]!.percent >= 50 ? "Mostly" : "Largely"} ${word(fs[0]!)} (${fs[0]!.percent}%)`;
    const rest = fs.slice(1).map((f) => `${word(f)} (${f.percent}%) ${FIBRES[f.fibre].role}`);
    const sentence = `${head}${rest.length ? `, with ${rest.join(" and ")}` : ""}.`;
    return g.comps.length > 1 ? `${PARTS[c.part].en}: ${sentence[0]!.toLowerCase()}${sentence.slice(1)}` : sentence;
  });
}

// templates/_kit/fields.ts
/**
 * The garment record: one set of fields every Selvedge template takes, so one brief makes the label, the swing tag,
 * the spec, the email and the page. What's typed here is what a person (or an agent) knows about a garment; the
 * words, the order, the symbols and the art are computed from it (garment.ts) and can't be typed.
 *
 * Choices are generated from the kit's own tables, so a fibre, a market or a country the mill doesn't know is
 * refused by the field itself. Labels carry the hints (a field's guidance would be listed once per list item).
 */




const fibre = prop.object(
  {
    fibre: prop.choice(FIBRE_IDS, { label: "Fibre (the template writes each market's legal name for it)", required: true }),
    percent: prop.number({ label: "Share of this component, in whole percent", required: true, min: 1, max: 100, integer: true }),
    organic: prop.boolean({ label: "Certified organic (needs organicCertificate)", default: false }),
    fromBamboo: prop.boolean({ label: "Regenerated from bamboo pulp (viscose, modal or lyocell only)", default: false }),
  },
  { label: "Fibre and share" },
);

const garmentFields = {
  brand: prop.choice(BRAND_IDS, { label: "Brand", required: true }),
  styleName: prop.text({ label: "Style name, as the swing tag prints it (at most 24 characters)", required: true, maxLength: 24 }),
  styleNumber: prop.text({ label: "Style number: two capitals, a hyphen, four digits (UV-2041)", required: true, pattern: "^[A-Z]{2}-[0-9]{4}$" }),
  season: prop.text({ label: "Season: SS or AW and two digits (AW26)", required: true, pattern: "^(SS|AW)[0-9]{2}$" }),
  construction: prop.choice(CONSTRUCTIONS, { label: "Weave or knit of the main fabric", required: true }),
  components: prop.list(
    prop.object(
      {
        part: prop.choice(PART_IDS, { label: "Component", required: true }),
        fibres: prop.list(fibre, { label: "Fibres, totalling exactly 100%", required: true, min: 1, max: 4 }),
      },
      { label: "Component" },
    ),
    { label: "Components (main fabric first)", required: true, min: 1, max: 3 },
  ),
  organicCertificate: prop.object(
    {
      standard: prop.choice(["GOTS", "OCS"], { label: "Standard", required: true }),
      licence: prop.text({ label: "Certificate or licence number", required: true, pattern: "^[A-Z0-9][A-Z0-9-]{3,23}$" }),
    },
    { label: "Organic certificate (required for any organic fibre)" },
  ),
  care: prop.object(
    {
      wash: prop.choice(WASH, { label: "Wash: a temperature in °C, by hand, or no", required: true }),
      cycle: prop.choice(CYCLE, { label: "Machine cycle", default: "normal" }),
      bleach: prop.choice(BLEACH, { label: "Bleach", required: true }),
      tumble: prop.choice(TUMBLE, { label: "Tumble dry", required: true }),
      natural: prop.choice(NATURAL, { label: "Natural drying", required: true }),
      iron: prop.choice(IRON, { label: "Iron", required: true }),
      dryclean: prop.choice(DRYCLEAN, { label: "Dry clean: P (any solvent but trichloroethylene), F (petroleum only) or no", required: true }),
      wetclean: prop.boolean({ label: "Professional wet cleaning allowed", default: false }),
    },
    { label: "Care", required: true },
  ),
  origin: prop.choice(COUNTRY_IDS, { label: "Country of origin (required for the US)" }),
  rn: prop.text({ label: "US RN number: RN and 5 or 6 digits (RN 141250); required for the US", pattern: "^RN [0-9]{5,6}$" }),
  ca: prop.text({ label: "Canadian CA identification number: CA and 5 digits (CA 40218); required for Canada", pattern: "^CA [0-9]{5}$" }),
  markets: prop.list(prop.choice(MARKET_IDS, { label: "Market", required: true }), { label: "Markets the label is for", required: true, min: 1, max: 7 }),
  sizes: prop.list(prop.choice(SIZES, { label: "Size", required: true }), { label: "Size run", required: true, min: 1, max: 12 }),
  accent: prop.color({ label: "Seasonal accent as #rrggbb (optional: the brand's own if not given); needs 4.5:1 on the label" }),
};

// templates/_kit/example.ts
/** The templates' shared example: an Ullvik merino crew-neck for the US, the UK and Germany. */

const EXAMPLE = {
  brand: "ullvik",
  styleName: "Skerry crew-neck",
  styleNumber: "UV-2041",
  season: "AW26",
  construction: "jersey",
  components: [
    { part: "main", fibres: [{ fibre: "wool", percent: 85 }, { fibre: "polyamide", percent: 15 }] },
    { part: "rib", fibres: [{ fibre: "wool", percent: 95 }, { fibre: "elastane", percent: 5 }] },
  ],
  care: { wash: "30", cycle: "gentle", bleach: "no", tumble: "no", natural: "flat", iron: "medium", dryclean: "P", wetclean: false },
  origin: "lithuania",
  rn: "RN 141250",
  markets: ["US", "UK", "DE"],
  sizes: ["XS", "S", "M", "L", "XL"],
} satisfies GarmentValues;

// templates/_kit/qr.ts
/**
 * A small QR encoder (ISO/IEC 18004): byte mode, error correction level M, versions 1 to 10, the mask with the lowest
 * penalty. Written here rather than imported so the gallery's one-file copies (which can only import Hyper Elements
 * and React) carry it too. test/qr.test.ts renders labels and decodes their codes with jsQR.
 *
 * qrPath() turns the matrix into one Svg path: a rectangle per run of dark modules in a row.
 */

// Level M: [EC codewords per block, blocks in group 1, data codewords each, blocks in group 2, data codewords each]
const M_BLOCKS: [number, number, number, number, number][] = [
  [10, 1, 16, 0, 0], [16, 1, 28, 0, 0], [26, 1, 44, 0, 0], [18, 2, 32, 0, 0], [24, 2, 43, 0, 0],
  [16, 4, 27, 0, 0], [18, 4, 31, 0, 0], [22, 2, 38, 2, 39], [22, 3, 36, 2, 37], [26, 4, 43, 1, 44],
];
const ALIGN: number[][] = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

// GF(256), primitive polynomial 0x11d.
const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x <<= 1;
  if (x & 0x100) x ^= 0x11d;
}
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]!;
const mul = (a: number, b: number) => (a && b ? EXP[LOG[a]! + LOG[b]!]! : 0);

function generator(degree: number): number[] {
  let g = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) {
      next[j] ^= g[j]!;
      next[j + 1] ^= mul(g[j]!, EXP[i]!);
    }
    g = next;
  }
  return g;
}

function ecc(data: number[], degree: number): number[] {
  const g = generator(degree);
  const r = [...data, ...new Array(degree).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const c = r[i]!;
    if (c) for (let j = 0; j < g.length; j++) r[i + j] ^= mul(g[j]!, c);
  }
  return r.slice(data.length);
}

function bch(value: number, poly: number, bits: number): number {
  const deg = (x: number) => 31 - Math.clz32(x);
  let v = value << (deg(poly));
  while (v && deg(v) >= deg(poly)) v ^= poly << (deg(v) - deg(poly));
  return (value << bits) | v;
}

function qrMatrix(text: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  let version = 0;
  for (let v = 1; v <= 10; v++) {
    const [, b1, d1, b2, d2] = M_BLOCKS[v - 1]!;
    const capacity = b1 * d1 + b2 * d2;
    const countBits = v < 10 ? 8 : 16;
    if (4 + countBits + bytes.length * 8 <= capacity * 8) {
      version = v;
      break;
    }
  }
  if (!version) throw new Error(`"${text}" is too long for the label's QR code (version 10, level M)`);
  const [ecPer, b1, d1, b2, d2] = M_BLOCKS[version - 1]!;
  const capacity = b1 * d1 + b2 * d2;

  // Data bits.
  const bits: number[] = [];
  const put = (v: number, n: number) => {
    for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1);
  };
  put(0b0100, 4);
  put(bytes.length, version < 10 ? 8 : 16);
  for (const b of bytes) put(b, 8);
  put(0, Math.min(4, capacity * 8 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data: number[] = [];
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let pad = 0; data.length < capacity; pad++) data.push(pad % 2 ? 0x11 : 0xec);

  // Blocks, their EC, interleaved.
  const blocks: number[][] = [];
  let at = 0;
  for (let i = 0; i < b1; i++) blocks.push(data.slice(at, (at += d1)));
  for (let i = 0; i < b2; i++) blocks.push(data.slice(at, (at += d2)));
  const ecs = blocks.map((b) => ecc(b, ecPer));
  const codewords: number[] = [];
  for (let i = 0; i < Math.max(d1, d2); i++) for (const b of blocks) if (i < b.length) codewords.push(b[i]!);
  for (let i = 0; i < ecPer; i++) for (const e of ecs) codewords.push(e[i]!);

  // Function patterns.
  const size = version * 4 + 17;
  const m: (boolean | null)[][] = Array.from({ length: size }, () => new Array(size).fill(null));
  const fn: boolean[][] = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (r: number, c: number, v: boolean) => {
    m[r]![c] = v;
    fn[r]![c] = true;
  };
  const finder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r++)
      for (let c = -1; c <= 7; c++) {
        const [rr, cc] = [r0 + r, c0 + c];
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        const ring = Math.max(Math.abs(r - 3), Math.abs(c - 3));
        set(rr, cc, ring !== 2 && ring !== 4);
      }
  };
  finder(0, 0);
  finder(0, size - 7);
  finder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  const al = ALIGN[version - 1]!;
  const last = al.length - 1;
  al.forEach((r, i) =>
    al.forEach((c, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return; // under a finder
      for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
    }),
  );
  set(size - 8, 8, true); // the dark module
  // Reserve format and version areas.
  for (let i = 0; i < 9; i++) {
    if (!fn[8]![i]) set(8, i, false);
    if (!fn[i]![8]) set(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    set(8, size - 1 - i, false);
    set(size - 1 - i, 8, false);
  }
  if (version >= 7)
    for (let i = 0; i < 18; i++) {
      set(Math.floor(i / 3), size - 11 + (i % 3), false);
      set(size - 11 + (i % 3), Math.floor(i / 3), false);
    }

  // Data, in the zigzag.
  const stream: boolean[] = [];
  for (const cw of codewords) for (let i = 7; i >= 0; i--) stream.push(((cw >>> i) & 1) === 1);
  let k = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? size - 1 - vert : vert;
        if (fn[r]![c]) continue;
        m[r]![c] = k < stream.length ? stream[k]! : false;
        k++;
      }
    }
  }

  const MASKS: ((r: number, c: number) => boolean)[] = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  const build = (mask: number): boolean[][] => {
    const out = m.map((row, r) => row.map((v, c) => (fn[r]![c] ? !!v : !!v !== MASKS[mask]!(r, c))));
    const format = bch((0b00 << 3) | mask, 0x537, 10) ^ 0x5412; // level M is 00
    for (let i = 0; i < 15; i++) {
      const bit = ((format >>> i) & 1) === 1;
      // Around the top-left finder (row, column).
      if (i < 6) out[i]![8] = bit;
      else if (i < 8) out[i + 1]![8] = bit;
      else if (i === 8) out[8]![7] = bit;
      else out[8]![14 - i] = bit;
      // Under the top-right finder, and beside the bottom-left one.
      if (i < 8) out[8]![size - 1 - i] = bit;
      else out[size - 15 + i]![8] = bit;
    }
    out[size - 8]![8] = true;
    if (version >= 7) {
      const vbits = bch(version, 0x1f25, 12);
      for (let i = 0; i < 18; i++) {
        const bit = ((vbits >>> i) & 1) === 1;
        out[Math.floor(i / 3)]![size - 11 + (i % 3)] = bit;
        out[size - 11 + (i % 3)]![Math.floor(i / 3)] = bit;
      }
    }
    return out;
  };

  const penalty = (q: boolean[][]): number => {
    let p = 0;
    const lines = [...q, ...q[0]!.map((_, c) => q.map((row) => row[c]!))];
    for (const line of lines) {
      let run = 1;
      for (let i = 1; i <= line.length; i++) {
        if (i < line.length && line[i] === line[i - 1]) run++;
        else {
          if (run >= 5) p += run - 2;
          run = 1;
        }
      }
      const s = line.map((b) => (b ? "1" : "0")).join("");
      for (const pat of ["10111010000", "00001011101"]) for (let i = s.indexOf(pat); i !== -1; i = s.indexOf(pat, i + 1)) p += 40;
    }
    for (let r = 0; r < size - 1; r++)
      for (let c = 0; c < size - 1; c++) {
        const v = q[r]![c];
        if (v === q[r]![c + 1] && v === q[r + 1]![c] && v === q[r + 1]![c + 1]) p += 3;
      }
    const dark = q.flat().filter(Boolean).length;
    p += Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5) * 10;
    return p;
  };

  let best = build(0);
  let bestScore = penalty(best);
  for (let mask = 1; mask < 8; mask++) {
    const q = build(mask);
    const score = penalty(q);
    if (score < bestScore) [best, bestScore] = [q, score];
  }
  return best;
}

/** The dark modules as one path in a viewBox of (size + 2 × quiet) units, one unit per module. */
function qrPath(text: string, quiet = 2): { d: string; size: number } {
  const q = qrMatrix(text);
  const parts: string[] = [];
  q.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (!row[c]) continue;
      let end = c;
      while (end + 1 < row.length && row[end + 1]) end++;
      parts.push(`M${c + quiet} ${r + quiet}h${end - c + 1}v1h-${end - c + 1}z`);
      c = end;
    }
  });
  return { d: parts.join(""), size: q.length + quiet * 2 };
}

// templates/_kit/ribbon.tsx
/**
 * The fibre ribbon: the main fabric's composition as a length of woven tape. Each fibre is a stretch of the tape as
 * long as its share, in the fibre's undyed colour, and the threads drawn over it are the construction's: a plain
 * weave's alternating over-under, a twill's diagonal, a satin's long floats, a jersey's knitted Vs, a rib's columns.
 * Both long edges are a selvedge, the self-finished edge the platform is named for, where the weft turns back.
 *
 * Svg shapes can't be clipped, so every thread is a line segment cut to its stretch here (Liang-Barsky), and each
 * stretch's threads are one Path.
 */


type Seg = [number, number, number, number];

/** A segment cut to a rectangle, or null. */
function clip([x1, y1, x2, y2]: Seg, [rx0, ry0, rx1, ry1]: [number, number, number, number]): Seg | null {
  let t0 = 0, t1 = 1;
  const dx = x2 - x1, dy = y2 - y1;
  for (const [p, q] of [[-dx, x1 - rx0], [dx, rx1 - x1], [-dy, y1 - ry0], [dy, ry1 - y1]] as const) {
    if (p === 0) {
      if (q < 0) return null;
      continue;
    }
    const r = q / p;
    if (p < 0) t0 = Math.max(t0, r);
    else t1 = Math.min(t1, r);
    if (t0 > t1) return null;
  }
  return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
}

const n = (v: number) => Math.round(v * 100) / 100;

/** The threads of a construction over a rectangle, at a pitch `p`. */
function threads(construction: Construction, box: [number, number, number, number], p: number): Seg[] {
  const [x0, y0, x1, y1] = box;
  const out: Seg[] = [];
  const add = (s: Seg) => {
    const c = clip(s, box);
    if (c && Math.hypot(c[2] - c[0], c[3] - c[1]) > 0.05) out.push(c);
  };
  const h = y1 - y0;
  switch (construction) {
    case "plain":
      for (let y = y0, row = 0; y < y1; y += p, row++)
        for (let x = x0 - p, col = 0; x < x1; x += p, col++)
          if ((row + col) % 2) add([x + p * 0.2, y + p / 2, x + p * 0.8, y + p / 2]);
          else add([x + p / 2, y + p * 0.2, x + p / 2, y + p * 0.8]);
      break;
    case "twill":
      for (let x = x0 - h; x < x1 + h; x += p * 1.1) add([x, y1, x + h, y0]);
      break;
    case "satin":
      for (let y = y0 + p / 2, row = 0; y < y1; y += p * 0.9, row++)
        for (let x = x0 - p * 5 + ((row * 2) % 5) * p; x < x1; x += p * 5) add([x, y, x + p * 4, y]);
      break;
    case "jersey":
      for (let x = x0, col = 0; x < x1; x += p, col++)
        for (let y = y0 + (col % 2) * (p * 0.1); y < y1; y += p) {
          add([x, y, x + p / 2, y + p * 0.75]);
          add([x + p / 2, y + p * 0.75, x + p, y]);
        }
      break;
    case "rib":
      for (let x = x0 + p / 3, col = 0; x < x1; x += p / 1.5, col++) add([x, y0, x, y1]);
      break;
  }
  return out;
}

const d = (segs: Seg[]) => segs.map(([a, b, c, e]) => `M${n(a)} ${n(b)} L${n(c)} ${n(e)}`).join(" ");

type RibbonProps = {
  fibres: { fibre: FibreId; percent: number }[];
  construction: Construction;
  width: number;
  height: number;
  /** The thread colour drawn over the fibres. */
  ink: string;
  /** The ribbon's pitch: the size of one stitch, in the units of width and height. */
  pitch?: number;
};

/** The stretches of the ribbon, left to right, as fractions of its length. */
function stretches(fibres: { fibre: FibreId; percent: number }[]) {
  let at = 0;
  return fibres.map((f) => {
    const from = at;
    at += f.percent / 100;
    return { ...f, from, to: at };
  });
}

function Ribbon({ fibres, construction, width, height, ink, pitch }: RibbonProps) {
  const p = pitch ?? Math.max(height / 4.5, 1);
  const edge = Math.max(height * 0.12, 0.6);
  const body: [number, number] = [edge, height - edge];
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${n(width)} ${n(height)}`}>
      {stretches(fibres).map((s, i) => {
        const x0 = s.from * width, x1 = s.to * width;
        return [
          <Rect key={`r${i}`} x={n(x0)} y={0} width={n(x1 - x0)} height={n(height)} style={{ fill: FIBRES[s.fibre].colour }} />,
          <Path key={`t${i}`} d={d(threads(construction, [x0, body[0], x1, body[1]], p))} style={{ fill: "transparent", stroke: ink, strokeWidth: n(p * 0.16), opacity: 0.34 }} />,
          i ? <Path key={`j${i}`} d={`M${n(x0)} 0 L${n(x0)} ${n(height)}`} style={{ fill: "transparent", stroke: ink, strokeWidth: n(p * 0.14), opacity: 0.7 }} /> : null,
        ];
      })}
      {/* The selvedges: a denser band on each long edge, and the weft turning back at it. */}
      <Path d={`M0 ${n(edge / 2)} L${n(width)} ${n(edge / 2)} M0 ${n(height - edge / 2)} L${n(width)} ${n(height - edge / 2)}`} style={{ fill: "transparent", stroke: ink, strokeWidth: n(edge), opacity: 0.5 }} />
      <Path
        d={Array.from({ length: Math.floor(width / (p * 0.8)) }, (_, i) => {
          const x = (i + 0.5) * p * 0.8;
          return `M${n(x)} ${n(edge * 0.15)} L${n(x)} ${n(edge * 0.85)} M${n(x)} ${n(height - edge * 0.85)} L${n(x)} ${n(height - edge * 0.15)}`;
        }).join(" ")}
        style={{ fill: "transparent", stroke: "#ffffff", strokeWidth: n(p * 0.12), opacity: 0.55 }}
      />
    </Svg>
  );
}

// templates/_kit/symbols.tsx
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


type Shape =
  | { type: "path"; d: string; fill?: boolean }
  | { type: "dot"; cx: number; cy: number; r: number };

const STROKE = 6;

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

function shapes(s: Symbol): Shape[] {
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
function CareSymbol({ symbol, size, ink }: { symbol: Symbol; size: number; ink: string }) {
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

// templates/_kit/label-face.tsx
/**
 * The sewn label, both faces, drawn at any scale: `k` pixels to the millimetre. The Canvas draws it at 12 px/mm (and
 * renders at twice that, about 600 dpi); the spec's PDF draws the same element at 1:1 (96 / 25.4 px/mm). Every size
 * comes from label.ts in millimetres, and every line of text was broken by the label's own measure (text.ts), so
 * each Text holds exactly one line and the two drawings can't wrap differently.
 *
 * The label is the brand's cloth (its ground) printed in its ink, with the brand's name in its accent: that's all the
 * colour a label gets. The seam allowance at the foot of each face is left bare and stitched, as it will be.
 */










/** The brand mark's size on the label, in mm: each name set as large as the 26 mm measure allows. */
const MARK_SIZE = { ullvik: 4.6, pipit: 6.4, alcova: 5.2, corrie: 6.4, lunaire: 5.6, hardpan: 5.4 } as const;


function Lines({ laid, k, ink }: { laid: Laid[]; k: number; ink: string }) {
  return (
    <Column style={{ gap: r(LABEL.blockGap * k) }}>
      {laid.map((l) => (
        <Column key={l.block.key} style={{ gap: 0 }}>
          {l.lines.map((line, i) => (
            <Text key={i} style={{ fontFamily: LABEL_FACE, fontSize: r(LABEL.text * k), lineHeight: LABEL.lead, color: ink, fontWeight: 400 }}>
              {line}
            </Text>
          ))}
        </Column>
      ))}
    </Column>
  );
}

/** The seam allowance: bare cloth with the stitch line drawn as dashes. */
function Seam({ k, ink }: { k: number; ink: string }) {
  const w = LABEL.width * k, h = LABEL.seam * k, y = r(h * 0.42), dash = 1.4 * k, gap = 0.9 * k;
  let d = "";
  for (let x = 1.2 * k; x < w - k; x += dash + gap) d += `M${r(x)} ${y} L${r(Math.min(x + dash, w - k))} ${y} `;
  return (
    <Svg width={r(w)} height={r(h)} viewBox={`0 0 ${r(w)} ${r(h)}`}>
      <Path d={d.trim()} style={{ fill: "transparent", stroke: ink, strokeWidth: r(0.22 * k), opacity: 0.45 }} />
    </Svg>
  );
}

/** The QR code on a light patch, whatever the cloth: dark modules on light read with every scanner. */
function Qr({ url, size, ground, ink }: { url: string; size: number; ground: string; ink: string }) {
  const { d, size: n } = qrPath(url, 2);
  const [dark, light] = luminance(ground) > luminance(ink) ? [ink, ground] : [ground, ink];
  return (
    <Svg width={r(size)} height={r(size)} viewBox={`0 0 ${n} ${n}`} style={{ backgroundColor: light }}>
      <Path d={d} style={{ fill: dark }} />
    </Svg>
  );
}

const face = (k: number, ground: string) => ({ width: r(LABEL.width * k), height: r(LABEL.height * k), backgroundColor: ground, gap: 0 });
const inner = (k: number) => ({ height: r((LABEL.height - LABEL.seam) * k), padding: [r(LABEL.top * k), r(LABEL.side * k), 0, r(LABEL.side * k)] as [number, number, number, number] });

function LabelFront({ g, k, size }: { g: Garment; k: number; size: string }) {
  const { brand } = g;
  const ink = brand.label.ink;
  const measure = (LABEL.width - 2 * LABEL.side) * k;
  return (
    <Column style={face(k, brand.label.ground)}>
      <Column style={{ ...inner(k), gap: r(LABEL.gap * k) }}>
        <Row stackOnMobile={false} style={{ height: r(LABEL.brand * k), alignItems: "center", justifyContent: "center" }}>
          <Text
            style={{
              fontFamily: displayFace(brand.id).family,
              fontWeight: displayFace(brand.id).weight,
              fontStyle: displayFace(brand.id).style ?? "normal",
              fontSize: r(MARK_SIZE[brand.id] * k),
              letterSpacing: brand.caps ? r(brand.caps * MARK_SIZE[brand.id] * k) : 0,
              lineHeight: 1,
              color: g.accent,
              textAlign: "center",
            }}
          >
            {brandMark(brand)}
          </Text>
        </Row>
        <Text style={{ fontFamily: LABEL_FACE, fontWeight: 600, fontSize: r(LABEL.size * k), lineHeight: 1, color: ink, textAlign: "center" }}>{size}</Text>
        <Ribbon fibres={g.ribbon} construction={g.v.construction} width={r(measure)} height={r(LABEL.ribbon * k)} ink={luminance(ink) < luminance(brand.label.ground) ? ink : brand.label.ground} pitch={0.9 * k} />
        <Lines laid={g.plan.front} k={k} ink={ink} />
      </Column>
      <Seam k={k} ink={ink} />
    </Column>
  );
}

function LabelBack({ g, k }: { g: Garment; k: number }) {
  const { brand } = g;
  const ink = brand.label.ink;
  const s = LABEL.symbol * k;
  const rows = [g.symbols.slice(0, 4), g.symbols.slice(4)];
  const small = { fontFamily: LABEL_FACE, fontSize: r(LABEL.text * k), lineHeight: LABEL.lead, color: ink };
  const textHeight = (LABEL.height - LABEL.seam - LABEL.top - 1.6 - (2 * LABEL.symbol + LABEL.symbolGap) - LABEL.gap - LABEL.qr - LABEL.gap) * k;
  return (
    <Column style={face(k, brand.label.ground)}>
      <Column style={{ ...inner(k), gap: r(LABEL.gap * k) }}>
        <Column style={{ height: r(textHeight), gap: r(LABEL.blockGap * k) }}>
          {g.plan.back.length ? <Lines laid={g.plan.back} k={k} ink={ink} /> : null}
          {g.plan.dealer.length ? (
            <Column style={{ gap: 0 }}>
              {g.plan.dealer.map((line, i) => (
                <Text key={i} style={{ ...small, fontWeight: 600 }}>{line}</Text>
              ))}
            </Column>
          ) : null}
        </Column>
        <Column style={{ gap: r(LABEL.symbolGap * k) }}>
          {rows.map((row, i) => (
            <Row key={i} stackOnMobile={false} style={{ gap: Math.floor((((LABEL.width - 2 * LABEL.side) * k - 4 * s) / 3) * 10) / 10 - 0.3, height: r(s) }}>
              {row.map((sym, j) => (
                <CareSymbol key={j} symbol={sym} size={r(s)} ink={ink} />
              ))}
            </Row>
          ))}
        </Column>
        <Row stackOnMobile={false} style={{ gap: r(0.9 * k), alignItems: "end", height: r(LABEL.qr * k) }}>
          <Qr url={g.careUrl} size={LABEL.qr * k} ground={brand.label.ground} ink={ink} />
          <Column style={{ gap: 0 }}>
            <Text style={{ ...small, fontWeight: 600 }}>{g.v.styleNumber}</Text>
            <Text style={small}>{g.v.season}</Text>
            <Text style={small}>Care</Text>
            <Text style={small}>guide</Text>
          </Column>
        </Row>
      </Column>
      <Seam k={k} ink={ink} />
    </Column>
  );
}

/** Both faces side by side, `gap` mm apart. */
function LabelPair({ g, k, size, gap = 4 }: { g: Garment; k: number; size: string; gap?: number }) {
  return (
    <Row stackOnMobile={false} style={{ gap: r(gap * k), width: r((2 * LABEL.width + gap) * k) }}>
      <LabelFront g={g} k={k} size={size} />
      <LabelBack g={g} k={k} />
    </Row>
  );
}

// templates/_kit/theme.ts
/**
 * One theme for the mill, extended per brand: the brand's paper and ink, its faces and its accent become tokens, so
 * the brand's own copy (the email's slot) can only use the brand's colours and type, by name.
 */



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

function brandTheme(id: BrandId) {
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

// templates/label-spec.tsx
/**
 * Selvedge label spec: the mill's factory specification for one garment's labels, an A4 PDF.
 *
 * Page 1 draws the label at 1:1 beside rulers, with its stock, fold, seam allowance, inks and the checks the record
 * passed. Page 2 sets out every line of text per market and every symbol with what it means. The pages after impose
 * the size run, four labels to a sheet at 1:1 with crop marks and a collation code under each, for the press proof.
 *
 * Palette and type are the mill's, not the brand's: Newsreader for reading, the label face for the label's own words,
 * ink on a warm paper with the mill's thread red for marks a printer must act on. The label itself is the same
 * element the PNG draws, at 96/25.4 px to the mm: what's proofed is what's printed.
 */














/** Pixels per millimetre in a Document: 96 px to the inch. */
const MM = 96 / 25.4;
const PAIR = 2 * LABEL.width + 4;
const PER_SHEET = 4;

const ink = MILL.ink;
const body = { fontFamily: MILL_FACE, fontSize: 11, lineHeight: 1.45, color: ink } as const;
const small = { fontFamily: LABEL_FACE, fontSize: 8.5, lineHeight: 1.3, color: MILL.rule, letterSpacing: 0.4 } as const;

/** A ruler `length` mm long: a tick per mm, longer at 5 and 10. */
function Ruler({ length, vertical = false }: { length: number; vertical?: boolean }) {
  const depth = 5;
  let d = "";
  for (let i = 0; i <= length; i++) {
    const t = i % 10 === 0 ? depth : i % 5 === 0 ? depth * 0.65 : depth * 0.38;
    d += vertical ? `M${r(depth * MM)} ${r(i * MM)} L${r((depth - t) * MM)} ${r(i * MM)} ` : `M${r(i * MM)} ${r(depth * MM)} L${r(i * MM)} ${r((depth - t) * MM)} `;
  }
  const [w, h] = vertical ? [depth * MM, length * MM] : [length * MM, depth * MM];
  return (
    <Svg width={r(w + 1)} height={r(h + 1)} viewBox={`-0.5 -0.5 ${r(w + 1)} ${r(h + 1)}`}>
      <Path d={d.trim()} style={{ fill: "transparent", stroke: ink, strokeWidth: 0.6 }} />
    </Svg>
  );
}

function Swatch({ colour, label }: { colour: string; label: string }) {
  return (
    <Row stackOnMobile={false} style={{ gap: 8, alignItems: "center" }}>
      <Svg width={22} height={14}>
        <Rect x={0.5} y={0.5} width={21} height={13} style={{ fill: colour, stroke: MILL.rule, strokeWidth: 0.5 }} />
      </Svg>
      <Text style={{ ...body, fontSize: 10 }}>{`${label} ${colour}`}</Text>
    </Row>
  );
}

const fact = (k: string, v: string) => (
  <TableRow key={k}>
    <TableCell style={{ width: 120, color: MILL.rule }}>{k}</TableCell>
    <TableCell>{v}</TableCell>
  </TableRow>
);

/** The checks the record passed, said as a person would read them. */
function checks(g: Garment): string[] {
  const used = g.plan.used, cap = g.plan.capacity;
  return [
    `Every component's fibres total 100% (${g.comps.map((c) => c.fibres.reduce((s, f) => s + f.percent, 0) + "%").join(", ")}), listed largest first.`,
    `Fibre names from the regulated lists: ${[...new Set(g.v.markets.map((m) => MARKETS[m].names))].map((n) => ({ us: "US (16 CFR 303.7)", eu: "EU and UK (1007/2011, Annex I)", ca: "Canada, English and French" })[n]).join("; ")}.`,
    `Care checked against the mill's fibre table: nothing given that would harm ${[...new Set(g.comps.flatMap((c) => c.fibres.map((f) => f.fibre)))].join(", ")}.`,
    `${used} lines of 6 pt text in ${g.plan.front.length + g.plan.back.length} blocks; the label holds about ${cap}.`,
    g.v.markets.includes("US") ? `US: country of origin and ${g.v.rn} given.` : `Not for the US: no RN or origin needed.`,
    `Brand accent ${g.accent} on ${g.brand.label.ground}: passes 4.5:1.`,
  ];
}

const T = template({
  id: "selvedge.LabelSpec",
  version: "1.0.0",
  label: "Factory label specification (A4 PDF)",
  guidance: "Give the garment's facts only; the spec draws the label the record makes and imposes every size.",
  root: "Document",
  formats: { a4: { size: "A4", orientation: "portrait" } },
  fields: garmentFields,
  rules: { require: { core: ["document/overflow"] } },
  example: EXAMPLE,
  render(values) {
    const g = garment(values as GarmentValues);
    const v = g.v;
    const b = g.brand;
    const sheets: string[][] = [];
    for (let i = 0; i < v.sizes.length; i += PER_SHEET) sheets.push(v.sizes.slice(i, i + PER_SHEET));
    const code = (size: string, i: number) => `${v.styleNumber.replace("-", "")}·${v.season}·${size}·${String(i + 1).padStart(2, "0")}/${String(v.sizes.length).padStart(2, "0")}`;
    const textBlocks = [...g.plan.front, ...g.plan.back];
    return (
      <Document
        size="A4"
        margin={[r(16 * MM), r(14 * MM), r(14 * MM), r(14 * MM)]}
        lang="en"
        title={`${b.name} ${v.styleName}: label specification`}
        fonts={[...MILL_FONTS, ...LABEL_FONTS, ...facesFor(b.id)].map((f) => ({ family: f.family, src: f.src, weight: f.weight, style: f.style ?? "normal" }))}
        style={{ backgroundColor: MILL.paper, fontFamily: MILL_FACE, color: ink, gap: 14 }}
      >
        <PageHeader style={{ padding: [0, 0, 8, 0], border: { bottom: { width: 0.75, style: "solid", color: ink } } }}>
          <Row stackOnMobile={false} style={{ justifyContent: "space-between" }}>
            <Text style={{ ...small, color: ink }}>{`${MILL.name.toUpperCase()} · SELVEDGE LABEL SPECIFICATION`}</Text>
            <Text style={{ ...small, color: ink, textAlign: "right", flex: 1 }}>{`${v.styleNumber} · ${v.season} · ${b.name.toUpperCase()}`}</Text>
          </Row>
        </PageHeader>
        <PageFooter style={{ padding: [8, 0, 0, 0] }}>
          <Row stackOnMobile={false} style={{ justifyContent: "space-between" }}>
            <Text style={small}>Proof every line against the record before running. Fictional brand; not legal advice.</Text>
            <Text style={{ ...small, textAlign: "right", flex: 1 }}>
              Sheet <PageNumber /> of <PageNumber total />
            </Text>
          </Row>
        </PageFooter>

        <Document.Page style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ ...small, color: MILL.thread }}>{`FOR ${b.name.toUpperCase()}`}</Text>
            <Heading level={1} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 26, lineHeight: 1.15, color: ink }}>{`${v.styleName}: sewn care label`}</Heading>
            <Text style={{ ...body, color: MILL.rule }}>{`${v.styleNumber}, ${v.season}. ${b.name} makes ${b.makes}.`}</Text>
          </Column>
          <Row stackOnMobile={false} style={{ gap: 18 }}>
            <Column style={{ gap: 2, width: r((PAIR + 8) * MM) }}>
              <Row stackOnMobile={false} style={{ gap: 0 }}>
                <Column style={{ width: r(7 * MM) }} />
                <Ruler length={PAIR} />
              </Row>
              <Row stackOnMobile={false} style={{ gap: r(2 * MM) - 1 }}>
                <Ruler length={LABEL.height} vertical />
                <LabelPair g={g} k={MM} size={v.sizes[Math.floor((v.sizes.length - 1) / 2)]!} />
              </Row>
              <Text style={{ ...small, color: ink }}>{`1:1. Front and back, ${LABEL.width} × ${LABEL.height} mm each; ruled in mm.`}</Text>
            </Column>
            <Column style={{ gap: 10, flex: 1 }}>
              <Table style={{ ...body, fontSize: 10, cellPadding: [4, 6, 4, 0], rowBorder: { width: 0.5, style: "solid", color: MILL.faint } }}>
                {fact("Stock", "Printed satin tape, 30 mm, cut 160 mm, centre-fold to 80 mm")}
                {fact("Fold", "Along the top edge of both faces")}
                {fact("Seam allowance", `${LABEL.seam} mm at each end, left bare, sewn into the side seam`)}
                {fact("Text", `${LABEL_FACE} 6 pt, ${r(lineHeight)} mm leading, ${r(LABEL.measure)} mm measure`)}
                {fact("Brand mark", `${facesFor(b.id)[0]!.family}, in the accent`)}
                {fact("QR code", g.careUrl)}
                {fact("Sizes", v.sizes.join(", "))}
              </Table>
              <Column style={{ gap: 6 }}>
                <Swatch colour={b.label.ground} label="Ground" />
                <Swatch colour={b.label.ink} label="Ink" />
                <Swatch colour={g.accent} label="Accent" />
              </Column>
            </Column>
          </Row>
          <Column style={{ gap: 6 }}>
            <Heading level={2} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 15, color: ink }}>Checked before this spec was drawn</Heading>
            {checks(g).map((c, i) => (
              <Row key={i} stackOnMobile={false} style={{ gap: 8, alignItems: "center" }}>
                <Svg width={10} height={10} viewBox="0 0 10 10">
                  <Path d="M1 5.5 L4 8.5 L9 1.5" style={{ fill: "transparent", stroke: MILL.thread, strokeWidth: 1.4 }} />
                </Svg>
                <Text style={{ ...body, fontSize: 10.5, flex: 1 }}>{c}</Text>
              </Row>
            ))}
          </Column>
        </Document.Page>

        <Document.Page style={{ gap: 14 }}>
          <Heading level={2} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 18, color: ink }}>Every line, by market</Heading>
          <Table style={{ ...body, fontSize: 10, cellPadding: [6, 8, 6, 0], rowBorder: { width: 0.5, style: "solid", color: MILL.faint } }}>
            <TableRow header>
              <TableCell style={{ width: 110 }}>Markets</TableCell>
              <TableCell style={{ width: 60 }}>Face</TableCell>
              <TableCell>Lines as printed</TableCell>
            </TableRow>
            {textBlocks.map((l) => (
              <TableRow key={l.block.key}>
                <TableCell>{`${l.block.lang.toUpperCase()}: ${l.block.markets.join(", ")}`}</TableCell>
                <TableCell>{g.plan.front.includes(l) ? "Front" : "Back"}</TableCell>
                <TableCell style={{ fontFamily: LABEL_FACE }}>{l.lines.join(" / ")}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell>Dealer</TableCell>
              <TableCell>Back</TableCell>
              <TableCell style={{ fontFamily: LABEL_FACE }}>{g.plan.dealer.join(" / ") || "None"}</TableCell>
            </TableRow>
          </Table>
          <Heading level={2} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 18, color: ink }}>Care symbols, in order</Heading>
          <Column style={{ gap: 8 }}>
            {g.symbols.map((s, i) => (
              <Row key={i} stackOnMobile={false} style={{ gap: 14, alignItems: "center" }}>
                <CareSymbol symbol={s} size={r(7 * MM)} ink={ink} />
                <Text style={{ ...small, color: ink, width: 120 }}>{symbolId(s).toUpperCase()}</Text>
                <Text style={{ ...body, flex: 1 }}>{instruction(s)}</Text>
              </Row>
            ))}
          </Column>
          <Text style={{ ...body, fontSize: 10, color: MILL.rule }}>
            {`Symbols drawn in the style of ASTM D5489. Origin: ${v.origin ? COUNTRIES[v.origin].en : "not stated"}. Main fabric: ${CONSTRUCTION_WORDS[v.construction]}.`}
          </Text>
        </Document.Page>

        {sheets.map((sheet, s) => (
          <Document.Page key={s} style={{ gap: 10 }}>
            <Text style={{ ...small, color: MILL.thread }}>{`SIZE RUN: SHEET ${s + 1} OF ${sheets.length}. IMPOSED AT 1:1, ${PER_SHEET} TO A SHEET.`}</Text>
            {[0, 1].map((row) =>
              sheet.slice(row * 2, row * 2 + 2).length ? (
                <Row key={row} stackOnMobile={false} style={{ gap: r(6 * MM) }}>
                  {sheet.slice(row * 2, row * 2 + 2).map((size, i) => {
                    const n = s * PER_SHEET + row * 2 + i;
                    return (
                      <Column key={size} style={{ gap: 2, width: r((PAIR + 14) * MM) }}>
                        <Row stackOnMobile={false} style={{ gap: 0, padding: [0, 0, 0, r(7 * MM)] }}>
                          <LabelPair g={g} k={MM} size={size} />
                        </Row>
                        <Text style={{ ...small, color: ink, padding: [0, 0, 0, r(7 * MM)] }}>{code(size, n)}</Text>
                      </Column>
                    );
                  })}
                </Row>
              ) : null,
            )}
            <Text style={{ ...small }}>Cut each pair on its edges; the code under it is the collation code for the bundle.</Text>
          </Document.Page>
        ))}
      </Document>
    );
  },
});

/** The template's own example, in its a4 format. */
export default function Example() {
  return T.design(T.example, { format: "a4" });
}
