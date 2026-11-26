/**
 * gallery/*.tsx: each template as one file, in the shape of the Hyper Elements gallery's own
 * (apps/website/examples/templates/): `export const meta`, a default export that renders the template's example, and
 * only @hyper-elements/react and React imported. The kit is inlined in dependency order.
 *
 * Left out of the gallery copies, because the gallery's generator can't resolve them: the email's and page's lint
 * rules (@hyper-elements/lint) and the spec's PDF hyphenation fix (@react-pdf/renderer). The templates in templates/
 * keep both.
 *
 *   npx tsx scripts/gallery.ts && npx tsx scripts/gallery-check.tsx
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const KIT = ["units.ts", "fonts.ts", "brands.ts", "fibres.ts", "metrics.ts", "care.ts", "colour.ts", "text.ts", "label.ts", "garment.ts", "fields.ts", "example.ts", "qr.ts", "ribbon.tsx", "symbols.tsx", "label-face.tsx", "theme.ts"];

export const GALLERY = [
  { slug: "selvedge-care-label", template: "label-card.tsx", format: "label", meta: { title: "Selvedge sewn care label", description: "A 30 × 80 mm printed care label, both faces at print resolution: composition in each market's legal words, care symbols drawn from parameters, a fibre ribbon and a QR code to the care page.", root: "Canvas" } },
  { slug: "selvedge-swing-tag", template: "label-card.tsx", format: "swingtag", meta: { title: "Selvedge swing tag", description: "A 55 × 90 mm swing tag on its string, in the brand's paper and type: the fibre ribbon woven from the garment's composition, its care symbols and a QR code to its care page.", root: "Canvas" } },
  { slug: "selvedge-label-spec", template: "label-spec.tsx", format: "a4", meta: { title: "Selvedge label specification", description: "The mill's A4 spec for a garment's labels: the label at 1:1 beside rulers, every line per market, every symbol, and the size run imposed four to a sheet with collation codes.", root: "Document" } },
  { slug: "selvedge-care-email", template: "care-email.tsx", format: undefined, meta: { title: "Selvedge care email", description: "Caring for your knit: what it's made of in plain words, each care symbol with one line of what it means, the brand's own note, and a link to its care page.", root: "Email" } },
  { slug: "selvedge-care-page", template: "care-page.tsx", format: undefined, meta: { title: "Selvedge care and composition page", description: "The page a label's QR code opens: composition, origin, care, repair and end of life, and the label exactly as sewn in.", root: "Page" } },
];

const IMPORT = /^import\s+([^"]*?)\s+from\s+"([^"]+)";\s*$|^import\s+"([^"]+)";\s*$/gm;

function split(source: string) {
  const packages = new Map<string, Set<string>>();
  let body = source.replace(IMPORT, (_all, names: string | undefined, from: string | undefined, sideEffect: string | undefined) => {
    if (sideEffect || !from || from.startsWith(".")) return "";
    const set = packages.get(from) ?? new Set<string>();
    const typeOnly = /^type\s+/.test(names!);
    for (const name of names!.replace(/^type\s+/, "").replace(/[{}]/g, "").split(",").map((s) => s.trim()).filter(Boolean)) set.add(typeOnly && !name.startsWith("type ") ? `type ${name}` : name);
    packages.set(from, set);
    return "";
  });
  body = body.replace(/^export (?=(const|function|type|interface|async function)\b)/gm, "").replace(/^export \{[^}]*\};?\s*$/gm, "");
  return { packages, body: body.trim() };
}

mkdirSync(join(ROOT, "gallery"), { recursive: true });
for (const g of GALLERY) {
  const files = [...KIT.map((f) => join("templates", "_kit", f)), join("templates", g.template)];
  const packages = new Map<string, Set<string>>();
  const parts: string[] = [];
  for (const file of files) {
    const { packages: own, body } = split(readFileSync(join(ROOT, file), "utf8"));
    for (const [from, names] of own) {
      if (from === "@hyper-elements/lint" || from === "@react-pdf/renderer") continue;
      const set = packages.get(from) ?? new Set<string>();
      for (const name of names) set.add(name);
      packages.set(from, set);
    }
    parts.push(`// ${file}\n${body}`);
  }
  let source = parts.join("\n\n");
  source = source.replace(/^export default template\(/m, "const T = template(");
  // Without @hyper-elements/lint: the lint plugin and its required rules go; links, root and core rules stay.
  source = source.replace(/\n\s*plugins: \{ lint: lint\([^)]*\) \},/, "").replace(/\n\s*require: \{ lint: \[[^\]]*\] \},/, "");
  if (/\blint\(/.test(source)) throw new Error(`${g.slug}: lint is still used`);
  // A copy for the gallery doesn't need the type the email's note slot takes from React.
  const imports = [...packages]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([from, names]) => `import { ${[...names].sort((a, b) => a.replace(/^type /, "").localeCompare(b.replace(/^type /, ""))).join(", ")} } from "${from}";`)
    .join("\n");
  const head = `/**\n * ${g.meta.title}: generated from the selvedge repository (templates/${g.template} and the kit it imports) by\n * scripts/gallery.ts, as one file for the Hyper Elements gallery. The template is T; the default export draws its\n * example${g.format ? ` in its ${g.format} format` : ""}. Don't edit: change the template and run npm run gallery.\n */`;
  const meta = `export const meta = ${JSON.stringify(g.meta, null, 2).replace(/"(\w+)":/g, "$1:")};`;
  const tail = `/** The template's own example${g.format ? `, in its ${g.format} format` : ""}. */\nexport default function Example() {\n  return T.design(T.example${g.format ? `, { format: "${g.format}" }` : ""});\n}`;
  const out = `${head}\n${imports}\n\n${meta}\n\n${source}\n\n${tail}\n`;
  writeFileSync(join(ROOT, "gallery", `${g.slug}.tsx`), out);
  console.log(`gallery/${g.slug}.tsx: ${out.split("\n").length} lines`);
}
