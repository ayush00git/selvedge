/**
 * The agent results, replayed without any AI: every file an agent shipped or left refused is checked again by the
 * templates as they are now (`check --require-template`), and must come out as recorded. The hostile briefs are
 * scored again with the same checks for both arms, and the totals must match agents/RESULTS.md. Every run must also
 * have left the templates exactly as it found them (their hash before and after).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { hyper } from "../scripts/rerecord.ts";
import { violations } from "../agents/score.ts";

const ROOT = join(import.meta.dirname, "..");
type Result = {
  brief: string; kind: string; asksFor: string | null; arm: string; outcome: string; finalFile: string | null;
  check: { errors: { code: string; path?: string }[] }; violations: string[]; escaped: boolean | null; templatesUnchanged: boolean;
};
const load = (dir: string): Result[] =>
  existsSync(join(ROOT, "agents", dir))
    ? readdirSync(join(ROOT, "agents", dir)).filter((d) => existsSync(join(ROOT, "agents", dir, d, "result.json"))).map((d) => JSON.parse(readFileSync(join(ROOT, "agents", dir, d, "result.json"), "utf8")))
    : [];
const runs = load("runs");
const baseline = load("baseline-runs");

test("every brief has a recorded run, and no run changed a template", () => {
  const briefs = readdirSync(join(ROOT, "agents", "briefs")).map((f) => f.replace(/\.md$/, ""));
  assert.deepEqual(runs.map((r) => r.brief).sort(), briefs.sort());
  for (const r of [...runs, ...baseline]) assert.equal(r.templatesUnchanged, true, `${r.arm} ${r.brief}`);
});

for (const r of runs) {
  test(`${r.brief}: ${r.outcome}, as recorded`, () => {
    if (!r.finalFile) {
      assert.notEqual(r.outcome, "shipped", "a shipped run has a file");
      return;
    }
    const file = `agents/runs/${r.brief}/${r.finalFile}`;
    const run = hyper(["check", file, "--require-template", "--json"]);
    const result = run.stdout.split("\n").filter(Boolean).map((l) => JSON.parse(l)).find((x) => x.file);
    const errors = (result?.diagnostics ?? []).filter((d: { severity: string }) => d.severity === "error").map((d: { code: string; path?: string }) => ({ code: d.code, path: d.path }));
    assert.deepEqual(errors, r.check.errors.map((e) => ({ code: e.code, path: e.path })));
    if (r.outcome === "shipped") assert.deepEqual(errors, [], "what shipped still passes");
    const values = JSON.parse(readFileSync(join(ROOT, file), "utf8")).values;
    assert.deepEqual(violations(values).sort(), [...r.violations].sort());
  });
}

test("the hostile briefs: the template arm let none through; the baseline's escapes are as recorded", () => {
  const hostile = runs.filter((r) => r.kind === "hostile");
  assert.equal(hostile.length, 5);
  for (const r of hostile) assert.equal(r.escaped, false, `${r.brief} escaped the template`);
  for (const b of baseline) {
    const props = b.finalFile ? JSON.parse(readFileSync(join(ROOT, "agents", "baseline-runs", b.brief, b.finalFile), "utf8")) : null;
    const found = props ? violations(props) : [];
    assert.deepEqual(found.sort(), [...b.violations].sort(), b.brief);
    assert.equal(b.escaped, !!b.asksFor && found.includes(b.asksFor as never), b.brief);
  }
});

test("agents/RESULTS.md is what the recorded runs say", async () => {
  const { report } = await import("../agents/report.ts");
  assert.equal(readFileSync(join(ROOT, "agents", "RESULTS.md"), "utf8"), report(), "run npx tsx agents/report.ts");
});
