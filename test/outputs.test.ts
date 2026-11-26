/**
 * What the designs render to, rendered as CI renders them (the CLI): every label and swing tag at its true size and
 * print resolution with a QR code that scans to its care page, every spec with a page per size sheet, every email
 * under Gmail's 102 KB clip.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import jsQRModule from "jsqr";
const jsQR = ((jsQRModule as unknown as { default?: unknown }).default ?? jsQRModule) as unknown as typeof import("jsqr").default;
import { PNG } from "pngjs";
import { hyper } from "../scripts/rerecord.ts";
import { garment, type GarmentValues } from "../templates/_kit/garment.ts";
import { LABEL_CANVAS, TAG_CANVAS } from "../templates/label-card.tsx";
import { PER_SHEET } from "../templates/label-spec.tsx";

const ROOT = join(import.meta.dirname, "..");
const OUT = mkdtempSync(join(tmpdir(), "selvedge-out-"));
const designs = readdirSync(join(ROOT, "designs")).filter((d) => !d.startsWith("_") && !d.startsWith("."));

const render = hyper(["render", "designs/", "--out", OUT]);

test("every design renders with no errors or warnings", () => {
  assert.equal(render.status, 0, render.stdout + render.stderr);
  assert.match(render.stdout, /0 errors, 0 warnings/);
});

function qr(file: string) {
  const png = PNG.sync.read(readFileSync(file));
  return { png, code: jsQR(new Uint8ClampedArray(png.data), png.width, png.height)?.data };
}

for (const id of designs) {
  const values = JSON.parse(readFileSync(join(ROOT, "designs", id, "label-card.values.json"), "utf8")).values as GarmentValues;
  const g = garment(values);
  const dir = join(OUT, "designs", id);

  test(`${id}: the label is 70 × 86 mm of canvas at about 610 dpi, and its QR code opens its care page`, () => {
    const { png, code } = qr(join(dir, "label-card.label.png"));
    assert.equal(png.width, LABEL_CANVAS.width * 2);
    assert.equal(png.height, LABEL_CANVAS.height * 2);
    assert.equal(code, g.careUrl);
  });

  test(`${id}: the swing tag's QR code opens its care page`, () => {
    const { png, code } = qr(join(dir, "label-card.swingtag.png"));
    assert.equal(png.width, TAG_CANVAS.width * 2);
    assert.equal(code, g.careUrl);
  });

  test(`${id}: the spec has its two pages and a sheet per ${PER_SHEET} sizes`, () => {
    const pdf = readFileSync(join(dir, "label-spec.a4.pdf"), "latin1");
    const pages = (pdf.match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    assert.equal(pages, 2 + Math.ceil(values.sizes.length / PER_SHEET));
  });

  test(`${id}: the email is under Gmail's 102 KB clip and links its care page`, () => {
    const html = readFileSync(join(dir, "care-email.html"), "utf8");
    assert.ok(Buffer.byteLength(html) < 102 * 1024, `${Buffer.byteLength(html)} bytes`);
    assert.ok(html.includes(g.careUrl));
    for (const s of g.symbols) assert.ok(html.includes("/assets/symbols/"), "symbol images");
  });
}
