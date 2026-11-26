/**
 * Every combination of care parameters (11,664 of them) draws its symbols in the fixed order, and every distinct
 * symbol stays inside its box, by geometry and when the image renderer draws it strictly. The email's PNGs are the
 * ones the label's own Svg draws today.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Canvas } from "@hyper-elements/react";
import { renderImage } from "@hyper-elements/react/image";
import { everyCare, everySymbol, symbolId, symbolsFor } from "../templates/_kit/care.ts";
import { CareSymbol, STROKE, shapes } from "../templates/_kit/symbols.tsx";
import { SYMBOL_PX } from "../templates/care-email.tsx";

const ORDER = ["wash", "bleach", "tumble", "natural", "iron", "dryclean", "wetclean"];
const kind = (k: string) => (k === "hand" || k === "no-wash" ? "wash" : k);

test("every care combination draws its symbols, in ASTM order, and each is one the PNGs cover", () => {
  const known = new Set(everySymbol().map(symbolId));
  let n = 0;
  for (const care of everyCare()) {
    const symbols = symbolsFor(care);
    const kinds = symbols.map((s) => kind(s.kind));
    assert.deepEqual(kinds, ORDER.filter((k) => k !== "wetclean" || care.wetclean), JSON.stringify(care));
    for (const s of symbols) assert.ok(known.has(symbolId(s)), symbolId(s));
    n++;
  }
  assert.equal(n, 11664);
});

test("every symbol's strokes and dots stay inside its 100 × 100 box", () => {
  for (const s of everySymbol()) {
    for (const shape of shapes(s)) {
      if (shape.type === "dot") {
        assert.ok(shape.cx - shape.r >= 0 && shape.cx + shape.r <= 100 && shape.cy - shape.r >= 0 && shape.cy + shape.r <= 100, symbolId(s));
        continue;
      }
      // Every coordinate in the path (arc radii and flags aside), widened by half the stroke.
      const tokens = shape.d.match(/[A-Za-z]|-?\d*\.?\d+/g)!;
      let cmd = "", args: number[] = [];
      const pts: [number, number][] = [];
      const flush = () => {
        if (cmd === "A") for (let i = 0; i + 6 < args.length + 1; i += 7) pts.push([args[i + 5]!, args[i + 6]!]);
        else for (let i = 0; i + 1 < args.length; i += 2) pts.push([args[i]!, args[i + 1]!]);
      };
      for (const t of tokens) {
        if (/[A-Za-z]/.test(t)) {
          flush();
          cmd = t;
          args = [];
        } else args.push(Number(t));
      }
      flush();
      for (const [x, y] of pts) assert.ok(x - STROKE / 2 >= 0 && x + STROKE / 2 <= 100 && y - STROKE / 2 >= 0 && y + STROKE / 2 <= 100, `${symbolId(s)}: (${x}, ${y})`);
    }
  }
});

test("every symbol draws strictly, without overflow, and matches its committed PNG", async () => {
  for (const s of everySymbol()) {
    const { image, diagnostics } = await renderImage(
      <Canvas width={SYMBOL_PX / 2} height={SYMBOL_PX / 2} style={{ padding: 2 }}>
        <CareSymbol symbol={s} size={SYMBOL_PX / 2 - 4} ink="#231f1b" />
      </Canvas>,
      { fonts: [], scale: 2, strict: true } as Parameters<typeof renderImage>[1],
    );
    assert.deepEqual(diagnostics.filter((d) => d.severity !== "info"), [], symbolId(s));
    const committed = readFileSync(join(import.meta.dirname, "..", "assets", "symbols", `${symbolId(s)}.png`));
    assert.ok(Buffer.from(image).equals(committed), `assets/symbols/${symbolId(s)}.png is stale: run npm run symbols`);
  }
});
