/**
 * The README's other pictures, from what `npm run render` wrote to out/: the six labels and the six swing tags side by
 * side, an email and a care page as Chromium draws them, the spec's first pages, and one email as Hyper Elements'
 * email client emulator draws it in classic Outlook and Gmail.
 *
 *   npm run render && npx tsx scripts/shots.ts
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";
import type { ReactElement } from "react";
import { renderInEmailClients } from "@hyper-elements/email-clients";
import { readValuesFile } from "@hyper-elements/react/template";
import CareEmail from "../templates/care-email.tsx";
import { ASSET_BASE } from "../templates/_kit/garment.ts";
import { DESIGNS, ROOT } from "./art.tsx";
import { shot } from "./shot.ts";

const OUT = join(ROOT, "out", "designs");
const DOCS = join(ROOT, "docs");
const TMP = mkdtempSync(join(tmpdir(), "selvedge-shots-"));
mkdirSync(join(DOCS, "clients"), { recursive: true });

function ff(args: string[]) {
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...args], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr);
}
function row(files: string[], out: string, height: number) {
  ff([...files.flatMap((f) => ["-i", f]), "-filter_complex", `${files.map((_, i) => `[${i}]scale=-1:${height}[v${i}]`).join(";")};${files.map((_, i) => `[v${i}]`).join("")}hstack=inputs=${files.length}`, out]);
}

row(DESIGNS.map((id) => join(OUT, id, "label-card.label.png")), join(DOCS, "labels.png"), 760);
row(DESIGNS.map((id) => join(OUT, id, "label-card.swingtag.png")), join(DOCS, "tags.png"), 900);
console.log("docs/labels.png, docs/tags.png");

await shot(join(OUT, "pipit-pp1108", "care-email.html"), join(DOCS, "email.png"), 680, 1.5);
await shot(join(OUT, "lunaire-ln0412", "care-page.html"), join(DOCS, "page.png"), 800, 1.5);
console.log("docs/email.png, docs/page.png");

const pdf = join(OUT, "corrie-cr5520", "label-spec.a4.pdf");
spawnSync("pdftoppm", ["-r", "90", "-png", "-f", "1", "-l", "3", pdf, join(TMP, "spec")]);
row([1, 2, 3].map((i) => join(TMP, `spec-${i}.png`)), join(DOCS, "spec.png"), 1050);
console.log("docs/spec.png");

// One email in the emulator: the checked snapshot, so what's previewed is what was checked.
const file = JSON.parse(readFileSync(join(ROOT, "designs", "corrie-cr5520", "care-email.values.json"), "utf8"));
const { values } = readValuesFile(file, CareEmail);
const checked = CareEmail.check(values);
if (!checked.valid) throw new Error(checked.diagnostics.map((d) => d.message).join("\n"));
const { previews } = await renderInEmailClients(checked.snapshots.default! as unknown as ReactElement, { emailClients: ["outlook", "gmail"], fonts: "inline" });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? "/opt/pw-browsers/chromium" });
for (const preview of previews) {
  const html = join(TMP, preview.filename);
  writeFileSync(html, preview.html);
  const page = await browser.newPage({ viewport: { width: 860, height: 900 }, deviceScaleFactor: 1 });
  await page.route(`${ASSET_BASE}/**`, (route) => route.fulfill({ body: readFileSync(join(ROOT, "assets", route.request().url().slice(ASSET_BASE.length + 1))), contentType: "image/png" }));
  await page.goto(`file://${html}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const png = join(DOCS, "clients", preview.filename.replace(/\.html$/, ".png"));
  await page.screenshot({ path: png, fullPage: true });
  console.log(png.replace(ROOT + "/", ""));
  await page.close();
}
await browser.close();
