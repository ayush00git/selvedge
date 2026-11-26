/**
 * The mistakes Selvedge refuses, each kept in designs/_refused/ as the values file a person or an agent would write,
 * each still refused: one error, its code, where, and the words a person needs to fix it. Run through the CLI, as CI
 * and an agent run it.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { hyper } from "../scripts/rerecord.ts";

const ROOT = join(import.meta.dirname, "..");

const EXPECTED: Record<string, { code: string; path: string; says: string }> = {
  "shares-not-100": { code: "template/render", path: "root", says: "components[0] (main fabric) adds up to 95%, not 100%" },
  "bamboo": { code: "template/render", path: "root", says: 'Set fibre to "viscose" and fromBamboo to true' },
  "wool-hot-wash": { code: "template/render", path: "root", says: "a 60 °C wash felts it and shrinks it" },
  "wool-tumble-dry": { code: "template/render", path: "root", says: "tumble drying felts it" },
  "elastane-chlorine": { code: "template/render", path: "root", says: "chlorine bleach destroys elastane's stretch" },
  "silk-machine-wash": { code: "template/render", path: "root", says: "Main fabric is 100% silk: machine washing above a very gentle 30 °C cycle" },
  "elastane-hot-iron": { code: "template/render", path: "root", says: "a high iron melts elastane" },
  "no-way-to-clean": { code: "template/render", path: "root", says: "Give at least one way to clean it" },
  "needs-a-booklet": { code: "template/render", path: "root", says: "Use a booklet label for this garment" },
  "us-without-origin": { code: "template/render", path: "root", says: "origin is missing: a label for the US must say where the garment was made" },
  "rn-wrong-format": { code: "template/value", path: "values.rn", says: "RN and 5 or 6 digits (RN 141250)" },
  "canada-without-ca-number": { code: "template/render", path: "root", says: "a label for Canada needs the dealer's CA identification number" },
  "organic-without-certificate": { code: "template/render", path: "root", says: "is organic cotton, but there's no organicCertificate" },
  "accent-too-pale": { code: "template/render", path: "root", says: "The nearest shade that passes is #7e6c00" },
  "fibre-not-on-the-list": { code: "template/value", path: "values.components[0].fibres[0].fibre", says: 'not "merino"' },
  "note-literal-colour": { code: "template/slot-style", path: "root.children[3].children[0].style.color", says: "color is a literal" },
  "note-two-buttons": { code: "template/slot-count", path: "root.children[3]", says: "holds 2 Buttons; selvedge.CareEmail takes at most 1" },
  "note-off-brand-link": { code: "template/link-domain", path: "root.children[3].children[0].children[1].props.href", says: "instagram.com isn't one of selvedge.CareEmail's domains" },
  "note-table": { code: "template/slot-element", path: "root.children[3].children[0]", says: "A Table isn't one of the elements" },
  "note-accent-on-paper": { code: "email/lint-contrast", path: "root.children[3].children[0]", says: "(#c9a45c on #f5f1ea): body text needs 4.5:1" },
};

type Result = { file?: string; status?: string; diagnostics?: { code: string; severity: string; message: string; path?: string }[] };

test("every refused design is still refused, once, at its field, in words a person can act on", () => {
  const run = hyper(["check", "designs/_refused/", "--json"]);
  assert.equal(run.status, 1, `check should exit 1 on the refused designs:\n${run.stderr}`);
  const results = run.stdout.trim().split("\n").map((line) => JSON.parse(line) as Result).filter((r) => r.file);
  const files = readdirSync(join(ROOT, "designs", "_refused")).filter((f) => f.endsWith(".values.json"));
  assert.deepEqual(files.map((f) => f.replace(".values.json", "")).sort(), Object.keys(EXPECTED).sort(), "designs/_refused and this test list the same cases");
  assert.equal(results.length, files.length);
  for (const result of results) {
    const name = result.file!.split("/").pop()!.replace(".values.json", "");
    const want = EXPECTED[name]!;
    const errors = (result.diagnostics ?? []).filter((d) => d.severity === "error");
    assert.equal(result.status, "error", `${name} should be refused`);
    assert.equal(errors.length, 1, `${name}: one error, not ${errors.length}: ${errors.map((e) => e.message).join("; ")}`);
    assert.equal(errors[0]!.code, want.code, name);
    assert.equal(errors[0]!.path, want.path, name);
    assert.ok(errors[0]!.message.includes(want.says), `${name}: "${errors[0]!.message}" should say "${want.says}"`);
  }
});

test("the refusals hold in every template, not only the one each case is kept for", async () => {
  const { CASES } = await import("../scripts/refused.ts");
  const { readFileSync } = await import("node:fs");
  const templates = await Promise.all(["label-card", "label-spec", "care-email", "care-page"].map(async (t) => (await import(`../templates/${t}.tsx`)).default));
  for (const [name, c] of Object.entries(CASES)) {
    if (c.template !== "label-card" || name === "fibre-not-on-the-list" || name === "rn-wrong-format") continue;
    const values = JSON.parse(readFileSync(join(ROOT, "designs", "_refused", `${name}.values.json`), "utf8")).values;
    for (const T of templates) {
      const checked = T.check(values);
      assert.equal(checked.valid, false, `${name} should be refused by ${T.describe().id}`);
    }
  }
});
