/**
 * The font files, fetched once from Google Fonts and cached in node_modules/.cache/selvedge-fonts, for the scripts
 * and tests that call renderImage(), layoutImage() and renderPdf() themselves (the CLI fetches its own).
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ALL_FACES, type Face } from "../templates/_kit/fonts.ts";

const DIR = join(import.meta.dirname, "..", "node_modules", ".cache", "selvedge-fonts");

export async function fontFile(src: string): Promise<Buffer> {
  await mkdir(DIR, { recursive: true });
  const file = join(DIR, createHash("sha256").update(src).digest("hex").slice(0, 16) + ".ttf");
  try {
    return await readFile(file);
  } catch {
    const response = await fetch(src);
    if (!response.ok) throw new Error(`Couldn't fetch ${src}: ${response.status}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    await writeFile(file, bytes);
    return bytes;
  }
}

export type LoadedFont = { family: string; src: Buffer; weight: Face["weight"]; style: "normal" | "italic" };

/** The faces given (all of them by default), loaded. */
export async function fontFiles(faces: Face[] = ALL_FACES): Promise<LoadedFont[]> {
  return Promise.all(faces.map(async (f) => ({ family: f.family, src: await fontFile(f.src), weight: f.weight, style: f.style ?? "normal" })));
}
