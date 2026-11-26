/**
 * out/site/: the care pages at the addresses their QR codes encode (CARE_BASE/<brand>/<style>/), and an index page,
 * for GitHub Pages (.github/workflows/pages.yml). Run after `npm run render`.
 *
 *   npx tsx scripts/site.tsx
 */
import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Column, Heading, Image, Link, Page, Section, Text } from "@hyper-elements/react";
import { render } from "@hyper-elements/react";
import { MILL } from "../templates/_kit/brands.ts";
import { CARE_BASE } from "../templates/_kit/garment.ts";
import { DESIGNS, ROOT, garments } from "./art.tsx";

const OUT = join(ROOT, "out", "site");
const gs = garments();
DESIGNS.forEach((id, i) => {
  const g = gs[i]!;
  const path = new URL(g.careUrl).pathname.replace(new URL(CARE_BASE).pathname, "");
  mkdirSync(join(OUT, "care", path), { recursive: true });
  cpSync(join(ROOT, "out", "designs", id, "care-page.html"), join(OUT, "care", path, "index.html"));
});
mkdirSync(join(OUT, "docs"), { recursive: true });
cpSync(join(ROOT, "docs", "hero.png"), join(OUT, "docs", "hero.png"));

const { html } = await render(
  <Page width={760} lang="en" title="Selvedge: care pages" description="Care and composition pages for six fictional brands, made with Hyper Elements templates." style={{ backgroundColor: MILL.paper, color: MILL.ink, fontFamily: "Georgia, serif" }}>
    <Section style={{ padding: [48, 32, 16, 32], gap: 16 }}>
      <Heading level={1} style={{ fontSize: 36, lineHeight: 1.15 }}>Selvedge care pages</Heading>
      <Text style={{ fontSize: 18, lineHeight: 1.5 }}>
        The pages the labels' QR codes open: six fictional brands' garments, each page computed from the same garment record as its sewn label, swing tag, factory spec and care email. Made with Hyper Elements templates; the code is on <Link href="https://github.com/ayush00git/selvedge">GitHub</Link>.
      </Text>
      <Image src={{ src: "docs/hero.png", width: 2400, height: 1680 }} alt="The six brands' sewn labels, one at actual size beside a ruler, and the agent results" style={{ width: 696 }} />
    </Section>
    <Section style={{ padding: [8, 32, 56, 32], gap: 10 }}>
      {gs.map((g) => (
        <Column key={g.v.styleNumber} style={{ gap: 2 }}>
          <Text style={{ fontSize: 19 }}>
            <Link href={g.careUrl}>{`${g.brand.name}: ${g.v.styleName}`}</Link>
          </Text>
          <Text style={{ fontSize: 15, color: "#5d574f" }}>{`${g.v.styleNumber}, ${g.v.season}. ${g.brand.makes}.`}</Text>
        </Column>
      ))}
    </Section>
  </Page>,
);
writeFileSync(join(OUT, "index.html"), html);
console.log(`out/site: index and ${gs.length} care pages`);
