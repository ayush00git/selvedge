/**
 * Every line a label can print, measured by the image renderer. The words come from fixed tables (fibres, parts,
 * countries, languages), so the set of lines is finite: break every composition and origin line the way the
 * templates do (text.ts, with the label face's advance widths) and lay each piece out in IBM Plex Sans Condensed at
 * 6 pt in the label's 26 mm. One that takes a second line fails, naming it. This is what lets the label promise it
 * never wraps differently from its plan, and that the booklet refusal counts lines truly.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { Canvas, Column, Text } from "@hyper-elements/react";
import { layoutImage } from "@hyper-elements/react/image";
import { fontFiles } from "../scripts/fonts.ts";
import { BRANDS, brandMark, displayFace } from "../templates/_kit/brands.ts";
import { COUNTRY_IDS, FIBRES, LANGS, PART_IDS, madeIn, type FibreId, type Lang, type Names } from "../templates/_kit/fibres.ts";
import { LABEL_FACE, LABEL_FONTS, ALL_FACES } from "../templates/_kit/fonts.ts";
import { LABEL } from "../templates/_kit/label.ts";
import { MARK_SIZE } from "../templates/_kit/label-face.tsx";
import { composition, wrap, type Comp } from "../templates/_kit/text.ts";
import { K } from "../templates/label-card.tsx";

const SYSTEMS: [Names, Lang][] = [["us", "en"], ["ca", "en"], ["ca", "fr"], ...LANGS.map((l) => ["eu", l] as [Names, Lang])];
const fibres = Object.keys(FIBRES) as FibreId[];

function candidates(): string[] {
  const out = new Set<string>();
  const add = (line: string) => wrap(line, LABEL.text, LABEL.measure).forEach((l) => out.add(l));
  for (const [names, lang] of SYSTEMS) {
    for (const a of fibres)
      for (const b of fibres) {
        if (a === b) continue;
        for (const organic of [false, true]) {
          const comps: Comp[] = PART_IDS.map((part) => ({ part, fibres: [{ fibre: a, percent: 55, organic, fromBamboo: FIBRES[a].group === "cellulosic" }, { fibre: b, percent: 45, organic: false, fromBamboo: false }] }));
          composition(comps, names, lang).forEach(add);
          composition([comps[0]!], names, lang).forEach(add);
        }
      }
    for (const c of COUNTRY_IDS) add(madeIn(lang, c));
  }
  add("RN 166403   CA 51907");
  return [...out];
}

test("every line the labels can print fits the label's 26 mm at 6 pt", async () => {
  const fonts = await fontFiles(LABEL_FONTS);
  const lines = candidates();
  const failures: string[] = [];
  const width = (LABEL.width - 2 * LABEL.side) * K;
  for (let i = 0; i < lines.length; i += 500) {
    const batch = lines.slice(i, i + 500);
    const layout = await layoutImage(
      <Canvas width={width + 20} height={Math.ceil(batch.length * LABEL.text * K * 1.3) + 20}>
        <Column style={{ gap: 0 }}>
          {batch.map((l, j) => (
            <Text key={j} style={{ width, fontFamily: LABEL_FACE, fontSize: Math.round(LABEL.text * K * 100) / 100, lineHeight: LABEL.lead }}>{l}</Text>
          ))}
        </Column>
      </Canvas>,
      { fonts },
    );
    const texts = layout.nodes.filter((n) => n.type === "Text") as { lines?: number }[];
    assert.equal(texts.length, batch.length);
    texts.forEach((n, j) => {
      if (n.lines !== 1) failures.push(`"${batch[j]}" takes ${n.lines} lines`);
    });
  }
  assert.ok(lines.length > 1000, `${lines.length} lines`);
  console.log(`${lines.length} distinct lines measured`);
  assert.deepEqual(failures, [], `${failures.length} of ${lines.length} lines don't fit:\n${failures.slice(0, 20).join("\n")}`);
});

test("each brand's name fits its label on one line", async () => {
  const fonts = await fontFiles(ALL_FACES);
  const width = (LABEL.width - 2 * LABEL.side) * K;
  const ids = Object.keys(BRANDS) as (keyof typeof BRANDS)[];
  const layout = await layoutImage(
    <Canvas width={width + 20} height={ids.length * 120}>
      <Column style={{ gap: 0 }}>
        {ids.map((id) => {
          const f = displayFace(id), b = BRANDS[id];
          return (
            <Text key={id} style={{ width, fontFamily: f.family, fontWeight: f.weight, fontStyle: f.style ?? "normal", fontSize: MARK_SIZE[id] * K, letterSpacing: b.caps ? b.caps * MARK_SIZE[id] * K : 0, lineHeight: 1 }}>
              {brandMark(b)}
            </Text>
          );
        })}
      </Column>
    </Canvas>,
    { fonts },
  );
  const texts = layout.nodes.filter((n) => n.type === "Text") as { lines?: number }[];
  texts.forEach((n, i) => assert.equal(n.lines, 1, `${ids[i]} wraps`));
});
