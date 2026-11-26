/**
 * A screenshot of an HTML file (an email or a page), with the project's public assets served from this checkout
 * instead of the network, so a screenshot shows what's committed now.
 *
 *   npx tsx scripts/shot.ts out/designs/x/care-email.html docs/email.png [width] [scale]
 */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright-core";
import { ASSET_BASE } from "../templates/_kit/garment.ts";

const ROOT = join(import.meta.dirname, "..");

export async function shot(html: string, out: string, width = 680, scale = 2) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? (existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined) });
  const page = await browser.newPage({ viewport: { width, height: 800 }, deviceScaleFactor: scale });
  await page.route(`${ASSET_BASE}/**`, (route) => {
    const path = route.request().url().slice(ASSET_BASE.length + 1);
    route.fulfill({ body: readFileSync(join(ROOT, "assets", path)), contentType: "image/png" });
  });
  await page.goto("file://" + resolve(html), { waitUntil: "networkidle" });
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [html, out, width, scale] = process.argv.slice(2);
  await shot(html!, out!, width ? Number(width) : undefined, scale ? Number(scale) : undefined);
}
