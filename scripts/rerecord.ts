/**
 * After a change to a template: make every design again from its brief (designs/<id>/brief.json, plus the brand's
 * note for the email, designs/<id>/note.json), checked by the templates as they are now. A design a changed template
 * refuses isn't written, and this exits 1 naming it. The refused cases (designs/_refused) are rebuilt by
 * scripts/refused.ts; the agent runs (agents/runs) are never rewritten: they record what happened.
 *
 *   npx tsx scripts/rerecord.ts
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
export const CLI = join(ROOT, "node_modules", "@hyper-elements", "cli", "dist", "bin.js");
export const TEMPLATES = ["label-card", "label-spec", "care-email", "care-page"];

export function hyper(args: string[]) {
  return spawnSync(process.execPath, [CLI, ...args], { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let failed = false;
  const designs = join(ROOT, "designs");
  for (const id of readdirSync(designs).filter((d) => !d.startsWith("_") && existsSync(join(designs, d, "brief.json")))) {
    for (const t of TEMPLATES) {
      const out = `designs/${id}/${t}.values.json`;
      let run = hyper(["design", "new", `templates/${t}.tsx`, "-o", out, "--values", `designs/${id}/brief.json`]);
      if (run.status === 0 && t === "care-email" && existsSync(join(designs, id, "note.json")))
        run = hyper(["design", "set", out, `note=${readFileSync(join(designs, id, "note.json"), "utf8")}`]);
      console.log(run.status === 0 ? `✓ ${out}` : `✗ ${out}\n${run.stdout}${run.stderr}`);
      if (run.status !== 0) failed = true;
    }
  }
  process.exitCode = failed ? 1 : 0;
}
