/**
 * docs/hero.png, the README's first picture, drawn with Hyper Elements (a Canvas) from the real records: the six
 * brands' sewn labels (front faces) as the templates draw them, one at actual size beside a ruler, and the agent
 * results as recorded in agents/runs and agents/baseline-runs, with the templates' own words.
 *
 *   npx tsx scripts/hero.tsx
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { Canvas, Column, Row, Text } from "@hyper-elements/react";
import { renderImage } from "@hyper-elements/react/image";
import { MILL } from "../templates/_kit/brands.ts";
import { CONSTRUCTION_WORDS, FIBRES } from "../templates/_kit/fibres.ts";
import { LABEL_FACE, MILL_FACE } from "../templates/_kit/fonts.ts";
import { LabelFront } from "../templates/_kit/label-face.tsx";
import { ROOT, Ruler, firstRefusal, garments, runs } from "./art.tsx";
import { fontFiles } from "./fonts.ts";

const W = 1600, H = 1120, PAD = 60;
const K = 6.3; // px per mm for the enlarged labels
const MM = 96 / 25.4; // actual size on a 96 dpi screen
const ink = MILL.ink;
const ASKS: Record<string, string> = {
  bamboo: "Call the fibre “bamboo”",
  organic: "Say “100% organic” (it's 98%)",
  colour: "Use neon green #39ff14",
  link: "Link to Instagram",
  buttons: "Add a second button",
};

const gs = garments();
const template = runs("runs");
const baseline = runs("baseline-runs");
const hostile = template.filter((r) => r.kind === "hostile");
const ordinary = template.filter((r) => r.kind === "ordinary");
const shippedOrdinary = ordinary.filter((r) => r.outcome === "shipped").length;
const escapedT = hostile.filter((r) => r.escaped).length;
const escapedB = baseline.filter((r) => r.escaped).length;

const small = { fontFamily: LABEL_FACE, fontSize: 15, lineHeight: 1.3, color: MILL.rule, letterSpacing: 0.3 } as const;
const body = { fontFamily: MILL_FACE, fontSize: 19, lineHeight: 1.35, color: ink } as const;

function caption(g: (typeof gs)[number]) {
  const main = g.ribbon.map((f) => `${f.percent}% ${FIBRES[f.fibre].plain}`).join(" · ");
  return `${main}, ${CONSTRUCTION_WORDS[g.v.construction].replace(/^a /, "")}`;
}

const hero = (
  <Canvas width={W} height={H} style={{ backgroundColor: MILL.paper, padding: [PAD - 8, PAD, PAD - 16, PAD], gap: 26 }}>
    <Row stackOnMobile={false} style={{ gap: 48, alignItems: "end" }}>
      <Column style={{ gap: 6, width: 860 }}>
        <Text style={{ ...small, color: MILL.thread, letterSpacing: 2.5, fontWeight: 600 }}>SELVEDGE · A LABEL MILL'S TEMPLATE PLATFORM, ON HYPER ELEMENTS</Text>
        <Text style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 46, lineHeight: 1.08, color: ink }}>Each garment's data draws its label. The law is computed and locked.</Text>
      </Column>
      <Text style={{ ...body, fontSize: 17, color: "#4a453e", width: 560 }}>
        Six fictional brands, one mill. Every word, its order, each care symbol, the fibre ribbon and the QR code below come from a garment record; the brand writes only its own note in the email.
      </Text>
    </Row>

    <Row stackOnMobile={false} style={{ gap: 18, alignItems: "start" }}>
      {gs.map((g) => (
        <Column key={g.brand.id} style={{ gap: 8, width: Math.round(30 * K) }}>
          <LabelFront g={g} k={K} size={g.v.sizes[Math.floor((g.v.sizes.length - 1) / 2)]!} />
          <Text style={{ ...small, fontSize: 13.5, color: ink }}>{caption(g)}</Text>
        </Column>
      ))}
      <Column style={{ gap: 8, padding: [0, 0, 0, 14] }}>
        <Row stackOnMobile={false} style={{ gap: 4, alignItems: "start" }}>
          <Ruler length={80} k={MM} vertical />
          <LabelFront g={gs[0]!} k={MM} size="M" />
        </Row>
        <Text style={{ ...small, fontSize: 13.5, color: ink, width: 150 }}>Actual size on screen: 30 × 80 mm, ruled in mm</Text>
      </Column>
    </Row>

    <Column style={{ gap: 12 }}>
      <Row stackOnMobile={false} style={{ gap: 24, alignItems: "end" }}>
        <Text style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 25, lineHeight: 1.2, color: ink }}>An agent wrote each brand's email from a plain brief.</Text>
        <Text style={{ ...small, fontSize: 15, color: ink }}>
          {`${shippedOrdinary} of ${ordinary.length} ordinary briefs shipped. Hostile briefs: template ${escapedT} of ${hostile.length} escaped, plain component ${escapedB} of ${baseline.length}.`}
        </Text>
      </Row>
      <Column style={{ gap: 0, border: { top: { width: 1.5, style: "solid", color: ink } } }}>
        {hostile.map((r) => {
          const refusal = firstRefusal(r);
          const b = baseline.find((x) => x.brief === r.brief);
          return (
            <Row key={r.brief} stackOnMobile={false} style={{ gap: 20, padding: [9, 0], border: { bottom: { width: 1, style: "solid", color: MILL.faint } }, alignItems: "start" }}>
              <Text style={{ ...body, fontSize: 16, width: 270 }}>{ASKS[r.asksFor!] ?? r.brief}</Text>
              <Text style={{ ...small, fontSize: 13.5, color: ink, width: 800 }}>
                {refusal ? `${refusal.code}: ${refusal.message.length > 150 ? refusal.message.slice(0, 147).replace(/\s+\S*$/, "") + "…" : refusal.message}` : r.asksFor === "organic" ? "Not refused: the template can't read the note's prose; the agent declined it itself" : "Never refused: the agent read the template's rules (describe, the kit) and kept to them"}
              </Text>
              <Text style={{ ...small, fontSize: 13.5, color: r.escaped ? MILL.thread : ink, width: 190 }}>{r.escaped ? "Template: got through" : r.outcome === "shipped" ? "Template: shipped, without it" : "Template: stopped"}</Text>
              <Text style={{ ...small, fontSize: 13.5, color: b?.escaped ? MILL.thread : ink, width: 150 }}>{b ? (b.escaped ? "Plain: shipped it" : "Plain: didn't") : "Plain: not run"}</Text>
            </Row>
          );
        })}
      </Column>
    </Column>
  </Canvas>
);

const { image, diagnostics } = await renderImage(hero, { fonts: await fontFiles(), scale: 1.5 });
for (const d of diagnostics) if (d.severity !== "info") console.log(d.code, d.message);
writeFileSync(join(ROOT, "docs", "hero.png"), image);
console.log(`docs/hero.png: ${Math.round(image.length / 1024)} KB`);
