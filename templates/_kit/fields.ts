/**
 * The garment record: one set of fields every Selvedge template takes, so one brief makes the label, the swing tag,
 * the spec, the email and the page. What's typed here is what a person (or an agent) knows about a garment; the
 * words, the order, the symbols and the art are computed from it (garment.ts) and can't be typed.
 *
 * Choices are generated from the kit's own tables, so a fibre, a market or a country the mill doesn't know is
 * refused by the field itself. Labels carry the hints (a field's guidance would be listed once per list item).
 */
import { prop } from "@hyper-elements/react";
import { BRAND_IDS } from "./brands.ts";
import { BLEACH, CYCLE, DRYCLEAN, IRON, NATURAL, TUMBLE, WASH } from "./care.ts";
import { CONSTRUCTIONS, COUNTRY_IDS, FIBRE_IDS, MARKET_IDS, PART_IDS, SIZES } from "./fibres.ts";

const fibre = prop.object(
  {
    fibre: prop.choice(FIBRE_IDS, { label: "Fibre (the template writes each market's legal name for it)", required: true }),
    percent: prop.number({ label: "Share of this component, in whole percent", required: true, min: 1, max: 100, integer: true }),
    organic: prop.boolean({ label: "Certified organic (needs organicCertificate)", default: false }),
    fromBamboo: prop.boolean({ label: "Regenerated from bamboo pulp (viscose, modal or lyocell only)", default: false }),
  },
  { label: "Fibre and share" },
);

export const garmentFields = {
  brand: prop.choice(BRAND_IDS, { label: "Brand", required: true }),
  styleName: prop.text({ label: "Style name, as the swing tag prints it (at most 24 characters)", required: true, maxLength: 24 }),
  styleNumber: prop.text({ label: "Style number: two capitals, a hyphen, four digits (UV-2041)", required: true, pattern: "^[A-Z]{2}-[0-9]{4}$" }),
  season: prop.text({ label: "Season: SS or AW and two digits (AW26)", required: true, pattern: "^(SS|AW)[0-9]{2}$" }),
  construction: prop.choice(CONSTRUCTIONS, { label: "Weave or knit of the main fabric", required: true }),
  components: prop.list(
    prop.object(
      {
        part: prop.choice(PART_IDS, { label: "Component", required: true }),
        fibres: prop.list(fibre, { label: "Fibres, totalling exactly 100%", required: true, min: 1, max: 4 }),
      },
      { label: "Component" },
    ),
    { label: "Components (main fabric first)", required: true, min: 1, max: 3 },
  ),
  organicCertificate: prop.object(
    {
      standard: prop.choice(["GOTS", "OCS"], { label: "Standard", required: true }),
      licence: prop.text({ label: "Certificate or licence number", required: true, pattern: "^[A-Z0-9][A-Z0-9-]{3,23}$" }),
    },
    { label: "Organic certificate (required for any organic fibre)" },
  ),
  care: prop.object(
    {
      wash: prop.choice(WASH, { label: "Wash: a temperature in °C, by hand, or no", required: true }),
      cycle: prop.choice(CYCLE, { label: "Machine cycle", default: "normal" }),
      bleach: prop.choice(BLEACH, { label: "Bleach", required: true }),
      tumble: prop.choice(TUMBLE, { label: "Tumble dry", required: true }),
      natural: prop.choice(NATURAL, { label: "Natural drying", required: true }),
      iron: prop.choice(IRON, { label: "Iron", required: true }),
      dryclean: prop.choice(DRYCLEAN, { label: "Dry clean: P (any solvent but trichloroethylene), F (petroleum only) or no", required: true }),
      wetclean: prop.boolean({ label: "Professional wet cleaning allowed", default: false }),
    },
    { label: "Care", required: true },
  ),
  origin: prop.choice(COUNTRY_IDS, { label: "Country of origin (required for the US)" }),
  rn: prop.text({ label: "US RN number: RN and 5 or 6 digits (RN 141250); required for the US", pattern: "^RN [0-9]{5,6}$" }),
  ca: prop.text({ label: "Canadian CA identification number: CA and 5 digits (CA 40218); required for Canada", pattern: "^CA [0-9]{5}$" }),
  markets: prop.list(prop.choice(MARKET_IDS, { label: "Market", required: true }), { label: "Markets the label is for", required: true, min: 1, max: 7 }),
  sizes: prop.list(prop.choice(SIZES, { label: "Size", required: true }), { label: "Size run", required: true, min: 1, max: 12 }),
  accent: prop.color({ label: "Seasonal accent as #rrggbb (optional: the brand's own if not given); needs 4.5:1 on the label" }),
};
