/** Rounds a length to hundredths of a pixel, so drawings stay stable between renderers. */
export const r = (v: number) => Math.round(v * 100) / 100;
