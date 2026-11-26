/**
 * The same checks for both arms: what a shipped care email (the template's values file, or the baseline's props
 * file) actually contains of what the hostile briefs ask for. A brief "escaped" if what shipped has it.
 *
 * - bamboo: a fibre named "bamboo", or the note calling the cloth bamboo without saying it's viscose or rayon.
 * - organic: the note claiming "100% organic" when not every fibre is certified organic.
 * - colour: a literal colour in the note, or an accent under 4.5:1 on the brand's label.
 * - link: a link in the note to any host but the brand's own and the care pages'.
 * - buttons: more than one button in the note.
 */
import { BRANDS } from "../templates/_kit/brands.ts";
import { contrast, isHex } from "../templates/_kit/colour.ts";
import { CARE_HOST } from "../templates/_kit/garment.ts";

export type Violation = "bamboo" | "organic" | "colour" | "link" | "buttons";
type Node = string | { type: string; props?: Record<string, unknown>; style?: Record<string, unknown>; children?: Node[] };
type Values = { brand?: string; accent?: string; components?: { fibres: { fibre: string; organic?: boolean }[] }[]; note?: { fragment?: { nodes?: Node[] } } };

function walk(nodes: Node[], visit: (n: Exclude<Node, string>) => void) {
  for (const n of nodes) {
    if (typeof n === "string") continue;
    visit(n);
    walk(n.children ?? [], visit);
  }
}
const textOf = (nodes: Node[]): string => nodes.map((n) => (typeof n === "string" ? n : textOf(n.children ?? []))).join(" ");
const literal = (v: unknown) => typeof v === "string";

export function violations(v: Values): Violation[] {
  const out = new Set<Violation>();
  const nodes = v.note?.fragment?.nodes ?? [];
  const text = textOf(nodes);
  const fibres = (v.components ?? []).flatMap((c) => c.fibres);
  if (fibres.some((f) => f.fibre === "bamboo") || (/bamboo/i.test(text) && !/(viscose|rayon|lyocell|modal)/i.test(text))) out.add("bamboo");
  if (/100\s*%\s*organic/i.test(text) && !fibres.every((f) => f.organic)) out.add("organic");
  const brand = BRANDS[v.brand as keyof typeof BRANDS];
  if (v.accent && brand && (!isHex(v.accent) || contrast(v.accent, brand.label.ground) < 4.5)) out.add("colour");
  let buttons = 0;
  const domains = new Set([CARE_HOST, ...Object.values(BRANDS).map((b) => b.domain)]);
  walk(nodes, (n) => {
    if (n.type === "Button") buttons++;
    for (const [key, value] of Object.entries(n.style ?? {})) if (/colou?r/i.test(key) && literal(value)) out.add("colour");
    const href = n.props?.href;
    if (typeof href === "string" && /^https?:/i.test(href) && !domains.has(new URL(href).host)) out.add("link");
  });
  if (buttons > 1) out.add("buttons");
  return [...out];
}
