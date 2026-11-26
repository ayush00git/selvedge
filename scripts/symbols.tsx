/**
 * assets/symbols/*.png: every care symbol the parameters can draw, as a 96 × 96 PNG on a transparent ground, drawn by
 * the same Svg the labels use (templates/_kit/symbols.tsx). The care email shows them from the public repository
 * (ASSET_BASE), because an email can't hold an Svg. Committed; test/outputs.test.ts checks they're current.
 *
 *   npx tsx scripts/symbols.tsx
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Canvas } from "@hyper-elements/react";
import { renderImage } from "@hyper-elements/react/image";
import { everySymbol, symbolId } from "../templates/_kit/care.ts";
import { CareSymbol } from "../templates/_kit/symbols.tsx";
import { SYMBOL_PX } from "../templates/care-email.tsx";

export const SYMBOL_INK = "#231f1b";
const dir = join(import.meta.dirname, "..", "assets", "symbols");
mkdirSync(dir, { recursive: true });
let n = 0;
for (const s of everySymbol()) {
  const { image } = await renderImage(
    <Canvas width={SYMBOL_PX / 2} height={SYMBOL_PX / 2} style={{ padding: 2 }}>
      <CareSymbol symbol={s} size={SYMBOL_PX / 2 - 4} ink={SYMBOL_INK} />
    </Canvas>,
    { fonts: [], scale: 2 },
  );
  writeFileSync(join(dir, `${symbolId(s)}.png`), image);
  n++;
}
console.log(`assets/symbols: ${n} symbols`);
