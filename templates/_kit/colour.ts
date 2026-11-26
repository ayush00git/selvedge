/**
 * WCAG 2 contrast, and the nearest shade of a colour that reaches a ratio on a ground: the same hue and saturation,
 * the lightness moved away from the ground one step at a time. Used to refuse a seasonal accent the label or email
 * couldn't read, with a shade that would pass.
 */

export function hex(c: string): [number, number, number] {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c.trim());
  if (!m) throw new Error(`"${c}" isn't a colour as #rrggbb`);
  const h = m[1]!.length === 3 ? [...m[1]!].map((x) => x + x).join("") : m[1]!;
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

export const isHex = (c: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c.trim());

const toHex = (rgb: number[]) => "#" + rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");

export function luminance(c: string): number {
  const [r, g, b] = hex(c).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
}

/** Ratio as a person reads it: 1.42:1, rounded down so a 4.499 never shows as 4.5. */
export const ratio = (r: number) => `${(Math.floor(r * 100) / 100).toFixed(2)}:1`;

function hsl(c: string): [number, number, number] {
  const [r, g, b] = hex(c).map((v) => v / 255) as [number, number, number];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}

function fromHsl(h: number, s: number, l: number): string {
  if (s === 0) return toHex([l * 255, l * 255, l * 255]);
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const t = (x: number) => {
    x = (x + 1) % 1;
    if (x < 1 / 6) return p + (q - p) * 6 * x;
    if (x < 1 / 2) return q;
    if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
    return p;
  };
  return toHex([t(h + 1 / 3) * 255, t(h) * 255, t(h - 1 / 3) * 255]);
}

/**
 * The nearest shade of `colour` with at least `min` contrast on `ground`: lightness moved in steps of 0.5%, darker on
 * a light ground and lighter on a dark one. Checked as hex, so what's returned is what passes.
 */
export function nearestPassing(colour: string, ground: string, min = 4.5): string {
  if (contrast(colour, ground) >= min) return colour.toLowerCase();
  const [h, s, l] = hsl(colour);
  const darker = luminance(ground) > 0.18;
  for (let step = 1; step <= 200; step++) {
    const next = Math.min(1, Math.max(0, l + (darker ? -1 : 1) * step * 0.005));
    const c = fromHsl(h, s, next);
    if (contrast(c, ground) >= min) return c;
  }
  return darker ? "#000000" : "#ffffff";
}
