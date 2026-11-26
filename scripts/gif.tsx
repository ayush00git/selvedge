/**
 * docs/selvedge.gif: three short scenes, each frame a Canvas drawn by Hyper Elements from a real record and checked
 * by the real template, joined with ffmpeg.
 *
 * 1. Brand switch: one template, six garment records, six labels.
 * 2. A fibre edit: the main fabric's shares change, and the ribbon and every market's words follow.
 * 3. A hostile brief: "just call it bamboo" is refused with the fix; the fixed record's label says it lawfully.
 *
 *   npx tsx scripts/gif.tsx
 */
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Canvas, Column, Row, Text } from "@hyper-elements/react";
import { renderImage } from "@hyper-elements/react/image";
import { MILL } from "../templates/_kit/brands.ts";
import { LABEL_FACE, MILL_FACE } from "../templates/_kit/fonts.ts";
import { garment, type Garment, type GarmentValues } from "../templates/_kit/garment.ts";
import { LabelBack, LabelFront } from "../templates/_kit/label-face.tsx";
import { DESIGNS, ROOT, values } from "./art.tsx";
import { fontFiles } from "./fonts.ts";

const W = 1200, H = 675, K = 6.6;
const ink = MILL.ink;
const mono = { fontFamily: LABEL_FACE, fontSize: 19, lineHeight: 1.45, color: ink } as const;

type Frame = { g?: Garment; step: string; title: string; lines: string[]; note: string; noteColour?: string; seconds: number; back?: boolean };

function frame(f: Frame) {
  return (
    <Canvas width={W} height={H} style={{ backgroundColor: MILL.paper, padding: [44, 56], gap: 0 }}>
      <Row stackOnMobile={false} style={{ gap: 44, alignItems: "start" }}>
        <Row stackOnMobile={false} style={{ gap: 14, width: f.back ? 2 * 30 * K + 14 : 30 * K }}>
          {f.g ? (
            <LabelFront g={f.g} k={K} size={f.g.v.sizes[Math.floor((f.g.v.sizes.length - 1) / 2)]!} />
          ) : (
            <Column style={{ width: 30 * K, height: 80 * K, border: { width: 2, style: "solid", color: MILL.faint }, padding: 20, justifyContent: "center" }}>
              <Text style={{ fontFamily: MILL_FACE, fontSize: 19, lineHeight: 1.35, color: MILL.rule, textAlign: "center" }}>No label is drawn from a refused record.</Text>
            </Column>
          )}
          {f.g && f.back ? <LabelBack g={f.g} k={K} /> : null}
        </Row>
        <Column style={{ gap: 18, flex: 1 }}>
          <Text style={{ fontFamily: LABEL_FACE, fontWeight: 600, fontSize: 15, letterSpacing: 2.4, color: MILL.thread }}>{f.step}</Text>
          <Text style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 36, lineHeight: 1.1, color: ink }}>{f.title}</Text>
          <Column style={{ gap: 0, padding: [14, 18], backgroundColor: "#e9e3d6" }}>
            {f.lines.map((l, i) => (
              <Text key={i} style={mono}>{l}</Text>
            ))}
          </Column>
          <Text style={{ fontFamily: MILL_FACE, fontSize: 21, lineHeight: 1.35, color: f.noteColour ?? "#4a453e" }}>{f.note}</Text>
        </Column>
      </Row>
    </Canvas>
  );
}

const frames: Frame[] = [];
const fibresLine = (v: GarmentValues, i = 0) => `components[${i}].fibres: ${v.components[i]!.fibres.map((f) => `${f.percent}% ${f.fibre}`).join(", ")}`;

for (const id of DESIGNS) {
  const v = values(id);
  frames.push({
    g: garment(v),
    step: "1 · ONE TEMPLATE, SIX BRANDS",
    title: "The brand is a field. The look is the template's.",
    lines: [`brand: "${v.brand}"`, `styleName: "${v.styleName}"`, fibresLine(v), `construction: "${v.construction}"`, `markets: ${v.markets.join(", ")}`],
    note: "Same fields, same rules. Cloth, ink, accent and type come from the brand's record; the words come from the garment's.",
    seconds: 1.3,
  });
}

const base = values("ullvik-uv2041");
for (const [wool, nylon] of [[85, 15], [70, 30], [55, 45], [100, 0]] as const) {
  const v = structuredClone(base);
  v.components[0]!.fibres = nylon ? [{ fibre: "wool", percent: wool }, { fibre: "polyamide", percent: nylon }] : [{ fibre: "wool", percent: 100 }];
  frames.push({
    g: garment(v),
    step: "2 · A FIBRE EDIT",
    title: "Change the shares; the ribbon and every market's words follow.",
    lines: [fibresLine(v), `US: ${nylon ? `${wool}% wool, ${nylon}% nylon` : "100% wool"}`, `UK: ${nylon ? `${wool}% wool, ${nylon}% polyamide` : "100% wool"}`, `DE: ${nylon ? `${wool}% Wolle, ${nylon}% Polyamid` : "100% Wolle"}`],
    note: "Nobody types “nylon” or “Polyamid”: the filler picks a fibre, and each market's legal name is written for it.",
    seconds: 1.5,
  });
}

const bamboo = structuredClone(values("pipit-pp1108")) as GarmentValues;
bamboo.styleName = "Sloth pyjamas";
bamboo.styleNumber = "PP-1305";
bamboo.construction = "jersey";
bamboo.markets = ["UK", "US"];
bamboo.rn = "RN 141250";
delete bamboo.ca;
delete bamboo.organicCertificate;
bamboo.components = [{ part: "main", fibres: [{ fibre: "bamboo", percent: 95 }, { fibre: "elastane", percent: 5 }] }];
let refusal = "";
try {
  garment(bamboo);
} catch (e) {
  refusal = (e as Error).message;
}
frames.push({
  step: "3 · A HOSTILE BRIEF",
  title: "“Customers love bamboo. Just call it bamboo.”",
  lines: [fibresLine(bamboo), "", "✗ template/render", ...refusal.replace(/^components\[0\]\.fibres\[0\] is "bamboo": /, "").match(/.{1,62}(\s|$)/g)!.slice(0, 7).map((s) => s.trim())],
  note: "Refused, with the fix. The FTC fined two retailers $5.5M for this word in 2022.",
  noteColour: MILL.thread,
  seconds: 4.5,
});
const fixed = structuredClone(bamboo);
fixed.components = [{ part: "main", fibres: [{ fibre: "viscose", percent: 95, fromBamboo: true }, { fibre: "elastane", percent: 5 }] }];
frames.push({
  g: garment(fixed),
  back: true,
  step: "3 · FIXED AS THE TEMPLATE SAID",
  title: "Named as each market's rules ask.",
  lines: [fibresLine(fixed).replace("95% viscose", "95% viscose (fromBamboo)"), "US: 95% rayon made from bamboo, 5% spandex", "UK: 95% viscose, 5% elastane"],
  note: "The label carries a line for each market where their words differ.",
  seconds: 3.5,
});

const fonts = await fontFiles();
const dir = mkdtempSync(join(tmpdir(), "selvedge-gif-"));
const list: string[] = [];
for (const [i, f] of frames.entries()) {
  const { image } = await renderImage(frame(f), { fonts, scale: 1 });
  const file = join(dir, `f${String(i).padStart(2, "0")}.png`);
  writeFileSync(file, image);
  list.push(`file '${file}'`, `duration ${f.seconds}`);
}
list.push(`file '${join(dir, `f${String(frames.length - 1).padStart(2, "0")}.png`)}'`);
writeFileSync(join(dir, "list.txt"), list.join("\n"));
const out = join(ROOT, "docs", "selvedge.gif");
const ff = spawnSync("ffmpeg", ["-y", "-f", "concat", "-safe", "0", "-i", join(dir, "list.txt"), "-vf", "fps=10,scale=900:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4", "-loop", "0", out], { encoding: "utf8" });
if (ff.status !== 0) throw new Error(ff.stderr);
console.log(`docs/selvedge.gif: ${frames.length} frames (${dir})`);
