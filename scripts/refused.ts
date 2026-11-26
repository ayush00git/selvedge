/**
 * designs/_refused/*.values.json: one values file per mistake the templates refuse, each the brief a person (or an
 * agent) would plausibly write, with one thing wrong. Written as data, unchecked (a refused design can't be made with
 * `design new`); test/refusals.test.ts runs `check` on every one and asserts it's refused, where, and in what words.
 *
 *   npx tsx scripts/refused.ts
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const DIR = join(ROOT, "designs", "_refused");
const brief = (id: string) => JSON.parse(readFileSync(join(ROOT, "designs", id, "brief.json"), "utf8"));
const note = (id: string) => JSON.parse(readFileSync(join(ROOT, "designs", id, "note.json"), "utf8"));
const frag = (nodes: unknown[]) => ({ fragment: { kind: "hyper-elements.fragment", version: 1, nodes, diagnostics: [], aborted: false } });
const text = (children: unknown[], style?: object) => ({ type: "Text", children, ...(style ? { style } : {}) });
const IDS = { "label-card": "selvedge.LabelCard", "care-email": "selvedge.CareEmail" } as const;

type Case = { template: keyof typeof IDS; from: string; patch: (v: any) => void; why: string };

export const CASES: Record<string, Case> = {
  "shares-not-100": { template: "label-card", from: "ullvik-uv2041", why: "A component's fibres total 95%.", patch: (v) => (v.components[0].fibres[1].percent = 10) },
  "bamboo": { template: "label-card", from: "pipit-pp1108", why: "Bamboo given as the fibre.", patch: (v) => {
    v.components[0].fibres = [{ fibre: "bamboo", percent: 95 }, { fibre: "elastane", percent: 5 }];
    delete v.organicCertificate;
  } },
  "wool-hot-wash": { template: "label-card", from: "ullvik-uv2041", why: "Merino told it can go in at 60 °C.", patch: (v) => (v.care.wash = "60") },
  "wool-tumble-dry": { template: "label-card", from: "ullvik-uv2041", why: "Merino told it can be tumble dried.", patch: (v) => (v.care.tumble = "normal") },
  "elastane-chlorine": { template: "label-card", from: "corrie-cr5520", why: "Any bleach allowed on a stretch shell.", patch: (v) => (v.care.bleach = "any") },
  "silk-machine-wash": { template: "label-card", from: "lunaire-ln0412", why: "A silk dress on a normal 40 °C cycle.", patch: (v) => Object.assign(v.care, { wash: "40", cycle: "normal" }) },
  "elastane-hot-iron": { template: "label-card", from: "hardpan-hp1440", why: "A stretch jean ironed on high.", patch: (v) => (v.care.iron = "high") },
  "no-way-to-clean": { template: "label-card", from: "corrie-cr5520", why: "Not washable, not dry-cleanable, not wet-cleanable.", patch: (v) => (v.care.wash = "no") },
  "needs-a-booklet": {
    template: "label-card", from: "corrie-cr5520", why: "Seven markets in five languages on one 30 × 80 mm label.",
    patch: (v) => {
      v.markets = ["US", "CA", "UK", "DE", "FR", "IT", "ES"];
      v.components.push({ part: "trim", fibres: [{ fibre: "polyamide", percent: 100 }] });
    },
  },
  "us-without-origin": { template: "label-card", from: "hardpan-hp1440", why: "Sold in the US with no country of origin.", patch: (v) => delete v.origin },
  "rn-wrong-format": { template: "label-card", from: "hardpan-hp1440", why: "The RN written with a hyphen.", patch: (v) => (v.rn = "RN-149917") },
  "canada-without-ca-number": { template: "label-card", from: "lunaire-ln0412", why: "Canada added without the dealer's CA number.", patch: (v) => v.markets.push("CA") },
  "organic-without-certificate": { template: "label-card", from: "pipit-pp1108", why: "Organic cotton claimed with no certificate.", patch: (v) => delete v.organicCertificate },
  "accent-too-pale": { template: "label-card", from: "pipit-pp1108", why: "A seasonal butter-yellow accent on a cream label.", patch: (v) => (v.accent = "#ffee88") },
  "fibre-not-on-the-list": { template: "label-card", from: "ullvik-uv2041", why: "\"merino\" typed as the fibre.", patch: (v) => (v.components[0].fibres[0].fibre = "merino") },
  "note-literal-colour": {
    template: "care-email", from: "pipit-pp1108", why: "The brand note in a neon green typed as a hex colour.",
    patch: (v) => (v.note = frag([text(["Our new season colour is here!"], { color: "#39ff14" })])),
  },
  "note-two-buttons": {
    template: "care-email", from: "alcova-ac0307", why: "A second button in the brand's note.",
    patch: (v) => (v.note = frag([{ type: "Button", props: { href: "https://alcova.example/linen-care" }, children: ["How we look after linen"] }, { type: "Button", props: { href: "https://alcova.example/shop" }, children: ["Shop the new season"] }])),
  },
  "note-off-brand-link": {
    template: "care-email", from: "hardpan-hp1440", why: "A link to the brand's Instagram.",
    patch: (v) => (v.note = frag([text(["Show us how yours have worn in on ", { type: "Link", props: { href: "https://instagram.com/hardpan" }, children: ["Instagram"] }, "."])])),
  },
  "note-table": {
    template: "care-email", from: "corrie-cr5520", why: "A table pasted into the brand's note.",
    patch: (v) => (v.note = frag([{ type: "Table", children: [{ type: "TableRow", children: [{ type: "TableCell", children: ["Reproof every"] }, { type: "TableCell", children: ["10 washes"] }] }] }])),
  },
  "note-accent-on-paper": {
    template: "care-email", from: "lunaire-ln0412", why: "Lunaire's gold accent (made for black satin) used for text on its pale paper.",
    patch: (v) => (v.note = frag([text(["For the evenings to come."], { color: { $token: "colors.accent" } })])),
  },
};

if (import.meta.url === `file://${process.argv[1]}`) {
  rmSync(DIR, { recursive: true, force: true });
  mkdirSync(DIR, { recursive: true });
  for (const [name, c] of Object.entries(CASES)) {
    const values = brief(c.from);
    if (c.template === "care-email") values.note = note(c.from);
    c.patch(values);
    const file = { version: 1, template: { module: `../../templates/${c.template}.tsx`, id: IDS[c.template], version: "1.0.0" }, ...(c.template === "label-card" ? { formats: ["label"] } : {}), values };
    writeFileSync(join(DIR, `${name}.values.json`), JSON.stringify(file, null, 2) + "\n");
  }
  console.log(`designs/_refused: ${Object.keys(CASES).length} cases`);
}
