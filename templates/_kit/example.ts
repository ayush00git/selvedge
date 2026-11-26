/** The templates' shared example: an Ullvik merino crew-neck for the US, the UK and Germany. */
import type { GarmentValues } from "./garment.ts";

export const EXAMPLE = {
  brand: "ullvik",
  styleName: "Skerry crew-neck",
  styleNumber: "UV-2041",
  season: "AW26",
  construction: "jersey",
  components: [
    { part: "main", fibres: [{ fibre: "wool", percent: 85 }, { fibre: "polyamide", percent: 15 }] },
    { part: "rib", fibres: [{ fibre: "wool", percent: 95 }, { fibre: "elastane", percent: 5 }] },
  ],
  care: { wash: "30", cycle: "gentle", bleach: "no", tumble: "no", natural: "flat", iron: "medium", dryclean: "P", wetclean: false },
  origin: "lithuania",
  rn: "RN 141250",
  markets: ["US", "UK", "DE"],
  sizes: ["XS", "S", "M", "L", "XL"],
} satisfies GarmentValues;
