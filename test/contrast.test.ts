/**
 * Colour: every brand's label and paper read at WCAG AA, the accent check refuses what lint would, and its "nearest
 * shade that passes" always passes: swept over 4,096 colours on all six label grounds, and over 256 accents through
 * the real email and its required lint contrast rule.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { BRANDS } from "../templates/_kit/brands.ts";
import { contrast, nearestPassing } from "../templates/_kit/colour.ts";
import { garment, type GarmentValues } from "../templates/_kit/garment.ts";
import CareEmail from "../templates/care-email.tsx";

const hex = (n: number) => "#" + [n >> 8, (n >> 4) & 15, n & 15].map((v) => (v * 17).toString(16).padStart(2, "0")).join("");

test("every brand's colours read: accent and ink on the label, ink and muted text on the paper", () => {
  for (const b of Object.values(BRANDS)) {
    assert.ok(contrast(b.accent, b.label.ground) >= 4.5, `${b.name} accent`);
    assert.ok(contrast(b.label.ink, b.label.ground) >= 7, `${b.name} label ink`);
    assert.ok(contrast(b.paper.ink, b.paper.ground) >= 7, `${b.name} paper ink`);
    assert.ok(contrast(b.paper.muted, b.paper.ground) >= 4.5, `${b.name} muted`);
  }
});

test("the nearest passing shade passes, for 4,096 colours on every label ground", () => {
  for (const b of Object.values(BRANDS))
    for (let n = 0; n < 4096; n++) {
      const c = hex(n);
      const fix = nearestPassing(c, b.label.ground);
      assert.ok(contrast(fix, b.label.ground) >= 4.5, `${c} on ${b.label.ground} → ${fix}`);
      if (contrast(c, b.label.ground) >= 4.5) assert.equal(fix, c);
    }
});

test("an accent the template accepts passes the email's required lint contrast, and a refused one's fix is accepted", () => {
  const { note: _note, ...example } = CareEmail.example as GarmentValues & { note?: unknown };
  const base = { ...example, brand: "pipit" } as GarmentValues;
  let accepted = 0, refused = 0;
  for (let n = 0; n < 4096; n += 16) {
    const accent = hex(n);
    let ok = true;
    try {
      garment({ ...base, accent });
    } catch (e) {
      ok = false;
      const fix = /nearest shade that passes is (#[0-9a-f]{6})/.exec(String((e as Error).message))?.[1];
      assert.ok(fix, String(e));
      garment({ ...base, accent: fix! });
      refused++;
    }
    if (ok) {
      const checked = CareEmail.check({ ...base, accent });
      assert.equal(checked.valid, true, `${accent}: ${checked.diagnostics.filter((d) => d.severity === "error").map((d) => d.message).join("; ")}`);
      accepted++;
    }
  }
  assert.ok(accepted > 20 && refused > 20, `${accepted} accepted, ${refused} refused`);
});
