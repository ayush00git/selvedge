/**
 * Every typeface Selvedge draws with, as static TTFs from Google Fonts (the CLI fetches and caches them; the scripts
 * and tests use scripts/fonts.ts). TTF, not WOFF2: the image and PDF renderers can't draw WOFF2.
 *
 * The mill's own faces: IBM Plex Sans Condensed for everything legal on a label (it holds a long line of French or
 * German composition at 6 pt and stays legible), and Newsreader for the mill's documents. Each brand then brings a
 * display face for its name and a text face for its email and page.
 */

export type Face = { family: string; src: string; weight: 400 | 500 | 600 | 700; style?: "normal" | "italic" };

const G = "https://fonts.gstatic.com/s/";

export const LABEL_FACE = "IBM Plex Sans Condensed";
export const MILL_FACE = "Newsreader";

export const LABEL_FONTS: Face[] = [
  { family: LABEL_FACE, src: `${G}ibmplexsanscondensed/v15/Gg8lN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHbau.ttf`, weight: 400 },
  { family: LABEL_FACE, src: `${G}ibmplexsanscondensed/v15/Gg8gN4UfRSqiPg7Jn2ZI12V4DCEwkj1E4LVeHY527Ivr.ttf`, weight: 600 },
];

export const MILL_FONTS: Face[] = [
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438weI_ADA.ttf`, weight: 400 },
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438wpojADA.ttf`, weight: 600 },
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9qfjOCX1hbuyalUrK49dLac06G1ZGsZBtoBCzBDXXD9JVF438wn4jADA.ttf`, weight: 700 },
  { family: MILL_FACE, src: `${G}newsreader/v26/cY9kfjOCX1hbuyalUrK439vogqC9yFZCYg7oRZaLP4obnf7fTXglsMwoT-ZA.ttf`, weight: 400, style: "italic" },
];

/** Each brand's two faces. */
export const BRAND_FONTS = {
  ullvik: {
    display: { family: "Young Serif", src: `${G}youngserif/v2/3qTpojO2nS2VtkB3KtkQZ2t6.ttf`, weight: 400 },
    text: [
      { family: "Instrument Sans", src: `${G}instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSTF-Qf1.ttf`, weight: 400 },
      { family: "Instrument Sans", src: `${G}instrumentsans/v4/pximypc9vsFDm051Uf6KVwgkfoSxQ0GsQv8ToedPibnr-yp2JGEJOH9npSQb_gf1.ttf`, weight: 600 },
    ],
  },
  pipit: {
    display: { family: "DM Serif Display", src: `${G}dmserifdisplay/v17/-nFnOHM81r4j6k0gjAW3mujVU2B2K_c.ttf`, weight: 400 },
    text: [
      { family: "Nunito", src: `${G}nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDLshRTM.ttf`, weight: 400 },
      { family: "Nunito", src: `${G}nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDFwmRTM.ttf`, weight: 700 },
    ],
  },
  alcova: {
    display: { family: "Italiana", src: `${G}italiana/v21/QldNNTtLsx4E__B0XTmR.ttf`, weight: 400 },
    text: [
      { family: "Lora", src: `${G}lora/v37/0QI6MX1D_JOuGQbT0gvTJPa787weuyJG.ttf`, weight: 400 },
      { family: "Lora", src: `${G}lora/v37/0QI6MX1D_JOuGQbT0gvTJPa787zAvCJG.ttf`, weight: 600 },
    ],
  },
  corrie: {
    display: { family: "Barlow Condensed", src: `${G}barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B4873_3E.ttf`, weight: 600 },
    text: [
      { family: "Barlow", src: `${G}barlow/v13/7cHpv4kjgoGqM7EPCw.ttf`, weight: 400 },
      { family: "Barlow", src: `${G}barlow/v13/7cHqv4kjgoGqM7E30-8c4A.ttf`, weight: 600 },
    ],
  },
  lunaire: {
    display: { family: "Playfair Display", src: `${G}playfairdisplay/v40/nuFRD-vYSZviVYUb_rj3ij__anPXDTnCjmHKM4nYO7KN_pqTbtY.ttf`, weight: 500, style: "italic" },
    text: [
      { family: "Cormorant Garamond", src: `${G}cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_v86GnM.ttf`, weight: 400 },
      { family: "Cormorant Garamond", src: `${G}cormorantgaramond/v21/co3umX5slCNuHLi8bLeY9MK7whWMhyjypVO7abI26QOD_iE9GnM.ttf`, weight: 600 },
    ],
  },
  hardpan: {
    display: { family: "Zilla Slab", src: `${G}zillaslab/v12/dFa5ZfeM_74wlPZtksIFYoEf2HQ.ttf`, weight: 700 },
    text: [
      { family: "Bitter", src: `${G}bitter/v42/raxhHiqOu8IVPmnRc6SY1KXhnF_Y8fbfCL8.ttf`, weight: 400 },
      { family: "Bitter", src: `${G}bitter/v42/raxhHiqOu8IVPmnRc6SY1KXhnF_Y8SjYCL8.ttf`, weight: 600 },
    ],
  },
} satisfies Record<string, { display: Face; text: Face[] }>;

export type BrandId = keyof typeof BRAND_FONTS;

/** Every face a root needs for one brand. */
export const facesFor = (brand: BrandId, ...extra: Face[][]): Face[] => [BRAND_FONTS[brand].display, ...BRAND_FONTS[brand].text, ...extra.flat()];

/** Every face in the project, once (for scripts that render many brands in one image). */
export const ALL_FACES: Face[] = [
  ...LABEL_FONTS,
  ...MILL_FONTS,
  ...Object.values(BRAND_FONTS).flatMap((b) => [b.display, ...b.text]),
];
