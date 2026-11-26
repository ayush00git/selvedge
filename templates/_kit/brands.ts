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
import { BRAND_FONTS, type BrandId, type Face } from "./fonts.ts";

export const MILL = {
  name: "Wickham Narrow Fabrics",
  place: "Macclesfield",
  short: "Wickham",
  paper: "#f3eee3",
  ink: "#1c1a17",
  thread: "#8f2b1d",
  rule: "#8b857a",
  faint: "#d9d1c1",
} as const;

export type Brand = {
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

export const BRANDS: Record<BrandId, Brand> = {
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

export const BRAND_IDS = Object.keys(BRANDS) as BrandId[];

export const displayFace = (id: BrandId): Face => BRAND_FONTS[id].display;
export const textFace = (id: BrandId) => BRAND_FONTS[id].text[0]!.family;

/** The brand's name as its label sets it. */
export const brandMark = (b: Brand) => (b.caps === null ? b.name : b.name.toUpperCase());
