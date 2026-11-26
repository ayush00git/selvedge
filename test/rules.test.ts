/**
 * The words a label must use, per market: computed from a fibre id, never typed. Largest share first, the right
 * name in each market's list and language, one block per set of different words, bamboo written as the law allows.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { blocks, composition } from "../templates/_kit/text.ts";
import { garment, plainComposition, type GarmentValues } from "../templates/_kit/garment.ts";
import { EXAMPLE } from "../templates/_kit/example.ts";
import type { Comp } from "../templates/_kit/text.ts";

const nb = (s: string) => s.replace(/ /g, " ");
const stretch: Comp[] = [{ part: "main", fibres: [{ fibre: "elastane", percent: 12, organic: false, fromBamboo: false }, { fibre: "polyamide", percent: 88, organic: false, fromBamboo: false }] }];

test("composition is listed largest share first", () => {
  assert.equal(nb(composition(stretch, "eu", "en")[0]!), "88% polyamide, 12% elastane");
});

test("each market gets its own legal names", () => {
  assert.equal(nb(composition(stretch, "us", "en")[0]!), "88% nylon, 12% spandex");
  assert.equal(nb(composition(stretch, "eu", "de")[0]!), "88% Polyamid, 12% Elasthan");
  assert.equal(nb(composition(stretch, "eu", "fr")[0]!), "88% polyamide, 12% élasthanne");
  assert.equal(nb(composition(stretch, "ca", "fr")[0]!), "88% nylon, 12% élasthanne");
  assert.equal(nb(composition(stretch, "eu", "es")[0]!), "88% poliamida, 12% elastano");
});

test("markets whose words differ get a block each; markets whose words agree share one", () => {
  const differ = blocks(stretch, ["US", "UK"], "vietnam");
  assert.equal(differ.length, 2);
  const cotton: Comp[] = [{ part: "main", fibres: [{ fibre: "cotton", percent: 100, organic: false, fromBamboo: false }] }];
  const agree = blocks(cotton, ["US", "UK"], "portugal");
  assert.equal(agree.length, 1);
  assert.deepEqual(agree[0]!.markets, ["US", "UK"]);
  // Canada always needs English and French.
  assert.deepEqual(blocks(cotton, ["CA"], "portugal").map((b) => b.lang), ["en", "fr"]);
});

test("viscose from bamboo is \"rayon made from bamboo\" in the US and \"viscose\" in the EU", () => {
  const bamboo: Comp[] = [{ part: "main", fibres: [{ fibre: "viscose", percent: 100, organic: false, fromBamboo: true }] }];
  assert.equal(nb(composition(bamboo, "us", "en")[0]!), "100% rayon made from bamboo");
  assert.equal(nb(composition(bamboo, "eu", "en")[0]!), "100% viscose");
});

test("organic fibres are named organic in every language", () => {
  const org: Comp[] = [{ part: "main", fibres: [{ fibre: "cotton", percent: 100, organic: true, fromBamboo: false }] }];
  assert.deepEqual(["en", "fr", "de", "it", "es"].map((l) => nb(composition(org, "eu", l as "en")[0]!)), [
    "100% organic cotton", "100% coton biologique", "100% Bio-Baumwolle", "100% cotone biologico", "100% algodón orgánico",
  ]);
});

test("the email's plain words follow the record", () => {
  const g = garment(EXAMPLE as GarmentValues);
  assert.deepEqual(plainComposition(g), [
    "Main fabric: mostly wool (85%), with nylon (15%) for strength where it wears.",
    "Rib: mostly wool (95%), with elastane (5%) for stretch.",
  ]);
  assert.equal(g.careUrl, "https://ayush00git.github.io/selvedge/care/ullvik/uv-2041");
});
