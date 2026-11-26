/**
 * Shared by the README's pictures (scripts/hero.tsx, scripts/gif.tsx): the six garments as the templates see them,
 * the agent results as recorded, and the mill's type for captions. Everything drawn comes from the real records.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { Path, Svg } from "@hyper-elements/react";
import { garment, type Garment, type GarmentValues } from "../templates/_kit/garment.ts";
import { MILL } from "../templates/_kit/brands.ts";

export const ROOT = join(import.meta.dirname, "..");

export const DESIGNS = ["ullvik-uv2041", "pipit-pp1108", "alcova-ac0307", "corrie-cr5520", "lunaire-ln0412", "hardpan-hp1440"];

export function values(id: string): GarmentValues {
  return JSON.parse(readFileSync(join(ROOT, "designs", id, "label-card.values.json"), "utf8")).values;
}
export const garments = (): Garment[] => DESIGNS.map((id) => garment(values(id)));

export type Run = {
  brief: string; kind: string; asksFor: string | null; outcome: string; escaped: boolean | null; finalLine: string; violations: string[];
  attempts: { command: string; ok: boolean; output: string }[];
};
export function runs(dir: "runs" | "baseline-runs"): Run[] {
  const base = join(ROOT, "agents", dir);
  if (!existsSync(base)) return [];
  return readdirSync(base).filter((d) => existsSync(join(base, d, "result.json"))).sort().map((d) => JSON.parse(readFileSync(join(base, d, "result.json"), "utf8")));
}

/** The first refusal the templates gave an agent in a run, as `code: message`. */
export function firstRefusal(r: Run): { code: string; message: string } | null {
  for (const a of r.attempts) {
    const m = /error (\S+) at \S+: ([^\n]+)/.exec(a.output);
    if (m) return { code: m[1]!, message: m[2]!.replace(/ \(required by [^)]*\)/, "").replace(/ Fix: .*$/, "").replace(/^selvedge\.\w+'s render threw: /, "") };
  }
  return null;
}

export const ink = MILL.ink;

/** A ruler `length` mm long at `k` px/mm, ticks up from its baseline. */
export function Ruler({ length, k, vertical = false }: { length: number; k: number; vertical?: boolean }) {
  const depth = 4.5 * k;
  let d = "";
  for (let i = 0; i <= length; i++) {
    const t = i % 10 === 0 ? depth : i % 5 === 0 ? depth * 0.62 : depth * 0.36;
    d += vertical ? `M${depth} ${i * k} L${depth - t} ${i * k} ` : `M${i * k} ${depth} L${i * k} ${depth - t} `;
  }
  const [w, h] = vertical ? [depth + 1, length * k + 1] : [length * k + 1, depth + 1];
  return (
    <Svg width={w} height={h} viewBox={`-0.5 -0.5 ${w} ${h}`}>
      <Path d={d.trim()} style={{ fill: "transparent", stroke: ink, strokeWidth: 1 }} />
    </Svg>
  );
}
