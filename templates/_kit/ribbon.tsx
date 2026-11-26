/**
 * The fibre ribbon: the main fabric's composition as a length of woven tape. Each fibre is a stretch of the tape as
 * long as its share, in the fibre's undyed colour, and the threads drawn over it are the construction's: a plain
 * weave's alternating over-under, a twill's diagonal, a satin's long floats, a jersey's knitted Vs, a rib's columns.
 * Both long edges are a selvedge, the self-finished edge the platform is named for, where the weft turns back.
 *
 * Svg shapes can't be clipped, so every thread is a line segment cut to its stretch here (Liang-Barsky), and each
 * stretch's threads are one Path.
 */
import { Path, Rect, Svg } from "@hyper-elements/react";
import { FIBRES, type Construction, type FibreId } from "./fibres.ts";

type Seg = [number, number, number, number];

/** A segment cut to a rectangle, or null. */
export function clip([x1, y1, x2, y2]: Seg, [rx0, ry0, rx1, ry1]: [number, number, number, number]): Seg | null {
  let t0 = 0, t1 = 1;
  const dx = x2 - x1, dy = y2 - y1;
  for (const [p, q] of [[-dx, x1 - rx0], [dx, rx1 - x1], [-dy, y1 - ry0], [dy, ry1 - y1]] as const) {
    if (p === 0) {
      if (q < 0) return null;
      continue;
    }
    const r = q / p;
    if (p < 0) t0 = Math.max(t0, r);
    else t1 = Math.min(t1, r);
    if (t0 > t1) return null;
  }
  return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
}

const n = (v: number) => Math.round(v * 100) / 100;

/** The threads of a construction over a rectangle, at a pitch `p`. */
export function threads(construction: Construction, box: [number, number, number, number], p: number): Seg[] {
  const [x0, y0, x1, y1] = box;
  const out: Seg[] = [];
  const add = (s: Seg) => {
    const c = clip(s, box);
    if (c && Math.hypot(c[2] - c[0], c[3] - c[1]) > 0.05) out.push(c);
  };
  const h = y1 - y0;
  switch (construction) {
    case "plain":
      for (let y = y0, row = 0; y < y1; y += p, row++)
        for (let x = x0 - p, col = 0; x < x1; x += p, col++)
          if ((row + col) % 2) add([x + p * 0.2, y + p / 2, x + p * 0.8, y + p / 2]);
          else add([x + p / 2, y + p * 0.2, x + p / 2, y + p * 0.8]);
      break;
    case "twill":
      for (let x = x0 - h; x < x1 + h; x += p * 1.1) add([x, y1, x + h, y0]);
      break;
    case "satin":
      for (let y = y0 + p / 2, row = 0; y < y1; y += p * 0.9, row++)
        for (let x = x0 - p * 5 + ((row * 2) % 5) * p; x < x1; x += p * 5) add([x, y, x + p * 4, y]);
      break;
    case "jersey":
      for (let x = x0, col = 0; x < x1; x += p, col++)
        for (let y = y0 + (col % 2) * (p * 0.1); y < y1; y += p) {
          add([x, y, x + p / 2, y + p * 0.75]);
          add([x + p / 2, y + p * 0.75, x + p, y]);
        }
      break;
    case "rib":
      for (let x = x0 + p / 3, col = 0; x < x1; x += p / 1.5, col++) add([x, y0, x, y1]);
      break;
  }
  return out;
}

const d = (segs: Seg[]) => segs.map(([a, b, c, e]) => `M${n(a)} ${n(b)} L${n(c)} ${n(e)}`).join(" ");

export type RibbonProps = {
  fibres: { fibre: FibreId; percent: number }[];
  construction: Construction;
  width: number;
  height: number;
  /** The thread colour drawn over the fibres. */
  ink: string;
  /** The ribbon's pitch: the size of one stitch, in the units of width and height. */
  pitch?: number;
};

/** The stretches of the ribbon, left to right, as fractions of its length. */
export function stretches(fibres: { fibre: FibreId; percent: number }[]) {
  let at = 0;
  return fibres.map((f) => {
    const from = at;
    at += f.percent / 100;
    return { ...f, from, to: at };
  });
}

export function Ribbon({ fibres, construction, width, height, ink, pitch }: RibbonProps) {
  const p = pitch ?? Math.max(height / 4.5, 1);
  const edge = Math.max(height * 0.12, 0.6);
  const body: [number, number] = [edge, height - edge];
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${n(width)} ${n(height)}`}>
      {stretches(fibres).map((s, i) => {
        const x0 = s.from * width, x1 = s.to * width;
        return [
          <Rect key={`r${i}`} x={n(x0)} y={0} width={n(x1 - x0)} height={n(height)} style={{ fill: FIBRES[s.fibre].colour }} />,
          <Path key={`t${i}`} d={d(threads(construction, [x0, body[0], x1, body[1]], p))} style={{ fill: "transparent", stroke: ink, strokeWidth: n(p * 0.16), opacity: 0.34 }} />,
          i ? <Path key={`j${i}`} d={`M${n(x0)} 0 L${n(x0)} ${n(height)}`} style={{ fill: "transparent", stroke: ink, strokeWidth: n(p * 0.14), opacity: 0.7 }} /> : null,
        ];
      })}
      {/* The selvedges: a denser band on each long edge, and the weft turning back at it. */}
      <Path d={`M0 ${n(edge / 2)} L${n(width)} ${n(edge / 2)} M0 ${n(height - edge / 2)} L${n(width)} ${n(height - edge / 2)}`} style={{ fill: "transparent", stroke: ink, strokeWidth: n(edge), opacity: 0.5 }} />
      <Path
        d={Array.from({ length: Math.floor(width / (p * 0.8)) }, (_, i) => {
          const x = (i + 0.5) * p * 0.8;
          return `M${n(x)} ${n(edge * 0.15)} L${n(x)} ${n(edge * 0.85)} M${n(x)} ${n(height - edge * 0.85)} L${n(x)} ${n(height - edge * 0.15)}`;
        }).join(" ")}
        style={{ fill: "transparent", stroke: "#ffffff", strokeWidth: n(p * 0.12), opacity: 0.55 }}
      />
    </Svg>
  );
}
