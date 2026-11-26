/**
 * Selvedge label card: the sewn label and the swing tag, as print-resolution PNGs.
 *
 * `label`: the sewn care label, a 30 × 80 mm centre-fold printed satin label, both faces side by side (front: the
 * brand, the size, the fibre ribbon, composition; back: the rest of the text, origin and dealer numbers, the care
 * symbols, the QR code to the care page). Drawn at 12 px/mm and rendered at scale 2: about 610 dpi.
 * `swingtag`: the 55 × 90 mm card tag on its string, in the brand's paper and faces, its ribbon drawn large.
 *
 * Palette and type are the brand's (templates/_kit/brands.ts): its cloth and ink on the label, its paper and faces on
 * the tag, one accent. The mill's label face (IBM Plex Sans Condensed) sets every legal word at 6 pt, the smallest
 * the mill prints. Nothing here is typed by the filler but the garment record: the words, their order, the symbols,
 * the ribbon and the QR code are computed from it, and garment() refuses a record that would make a wrong label.
 */
import { Canvas, Circle, Column, Heading, Layer, Path, Row, Svg, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { brandMark, displayFace } from "./_kit/brands.ts";
import { instruction } from "./_kit/care.ts";
import { garmentFields } from "./_kit/fields.ts";
import { LABEL_FACE, LABEL_FONTS, facesFor } from "./_kit/fonts.ts";
import { garment, type GarmentValues } from "./_kit/garment.ts";
import { FIBRES, MARKETS } from "./_kit/fibres.ts";
import { composition } from "./_kit/text.ts";
import { LABEL } from "./_kit/label.ts";
import { LabelPair, Qr } from "./_kit/label-face.tsx";
import { Ribbon } from "./_kit/ribbon.tsx";
import { CareSymbol } from "./_kit/symbols.tsx";
import { EXAMPLE } from "./_kit/example.ts";

/** Pixels per millimetre at scale 1. */
export const K = 12;
const MARGIN = 3; // mm of the mill's paper around the label
export const LABEL_CANVAS = { width: (2 * LABEL.width + 4 + 2 * MARGIN) * K, height: (LABEL.height + 2 * MARGIN) * K };
export const TAG = { width: 55, height: 90, string: 14 };
export const TAG_CANVAS = { width: TAG.width * K + 2 * MARGIN * K, height: (TAG.height + TAG.string + MARGIN) * K };

const r = (v: number) => Math.round(v * 100) / 100;
/** The brand name on the tag, in mm: each set to about the same width. */
const TAG_MARK = { ullvik: 6.2, pipit: 8.6, alcova: 6.8, corrie: 8.6, lunaire: 7.4, hardpan: 7 } as const;

function SwingTag({ g }: { g: ReturnType<typeof garment> }) {
  const { brand } = g;
  const p = brand.paper;
  const w = TAG.width * K, h = TAG.height * K, top = TAG.string * K;
  const cut = 9 * K;
  const pad = 5 * K;
  const measure = w - 2 * pad;
  const display = displayFace(brand.id);
  const text = facesFor(brand.id)[1]!.family;
  const bold = facesFor(brand.id)[2]!.weight;
  const sym = 5.4 * K;
  return (
    <Layer style={{ width: w + 2 * MARGIN * K, height: TAG_CANVAS.height, justifyItems: "center" }}>
      <Svg width={w + 2 * MARGIN * K} height={TAG_CANVAS.height} viewBox={`0 0 ${w + 2 * MARGIN * K} ${TAG_CANVAS.height}`}>
        {/* The card: its top corners cut, a punched hole with a reinforcing ring, and the cotton string through it. */}
        <Path
          d={`M${MARGIN * K + cut} ${top} L${MARGIN * K + w - cut} ${top} L${MARGIN * K + w} ${top + cut} L${MARGIN * K + w} ${top + h} L${MARGIN * K} ${top + h} L${MARGIN * K} ${top + cut} Z`}
          style={{ fill: p.ground, stroke: p.rule, strokeWidth: 2 }}
        />
        <Circle cx={MARGIN * K + w / 2} cy={top + 7 * K} r={3.4 * K} style={{ fill: "transparent", stroke: p.rule, strokeWidth: 0.9 * K }} />
        <Circle cx={MARGIN * K + w / 2} cy={top + 7 * K} r={2 * K} style={{ fill: "#e9e4da" }} />
        <Path
          d={`M${MARGIN * K + w / 2 - 1.2 * K} ${top + 7 * K} C ${MARGIN * K + w / 2 - 6 * K} ${top - 2 * K}, ${MARGIN * K + w / 2 - 14 * K} ${top - 6 * K}, ${MARGIN * K + w / 2 - 20 * K} 0`}
          style={{ fill: "transparent", stroke: brand.paper.ink, strokeWidth: 0.55 * K, opacity: 0.8 }}
        />
        <Path
          d={`M${MARGIN * K + w / 2 + 1.2 * K} ${top + 7 * K} C ${MARGIN * K + w / 2 + 5 * K} ${top - 3 * K}, ${MARGIN * K + w / 2 + 9 * K} ${top - 8 * K}, ${MARGIN * K + w / 2 + 6 * K} 0`}
          style={{ fill: "transparent", stroke: brand.paper.ink, strokeWidth: 0.55 * K, opacity: 0.8 }}
        />
      </Svg>
      <Column style={{ width: w, padding: [top + 12.5 * K, pad, 0, pad], gap: r(2.8 * K) }}>
        <Text
          style={{
            fontFamily: display.family,
            fontWeight: display.weight,
            fontStyle: display.style ?? "normal",
            fontSize: r(TAG_MARK[brand.id] * K),
            letterSpacing: brand.caps ? r(brand.caps * TAG_MARK[brand.id] * K * 0.7) : 0,
            lineHeight: 1.2,
            color: g.accent,
            textAlign: "center",
          }}
        >
          {brandMark(brand)}
        </Text>
        <Column style={{ gap: r(1 * K) }}>
          <Heading field="styleName" level={1} fit={{ sizes: [r(4.4 * K), r(3.8 * K), r(3.2 * K)], maxLines: 1 }} style={{ fontFamily: text, fontWeight: bold, color: p.ink, textAlign: "center", lineHeight: 1.15 }}>
            {g.v.styleName}
          </Heading>
          <Text style={{ fontFamily: LABEL_FACE, fontSize: r(2.5 * K), letterSpacing: r(0.12 * K), color: p.muted, textAlign: "center", lineHeight: 1.2 }}>
            {`${g.v.styleNumber}   ${g.v.season}   ${g.v.sizes.length > 1 ? `${g.v.sizes[0]}–${g.v.sizes.at(-1)}` : g.v.sizes[0]}`}
          </Text>
        </Column>
        <Column style={{ gap: r(1.2 * K) }}>
          <Ribbon fibres={g.ribbon} construction={g.v.construction} width={measure} height={r(11 * K)} ink={p.ink} pitch={r(1.7 * K)} />
        </Column>
        <Column style={{ gap: r(0.8 * K) }}>
          {composition(g.comps, MARKETS[g.v.markets[0]!].names, "en").map((line, i) => (
            <Text key={i} style={{ fontFamily: text, fontSize: r(2.8 * K), lineHeight: 1.3, color: p.ink }}>
              {line}
            </Text>
          ))}
        </Column>
        <Row stackOnMobile={false} style={{ gap: r((measure - 7 * sym) / 6), height: sym }}>
          {g.symbols.map((s, i) => (
            <CareSymbol key={i} symbol={s} size={sym} ink={p.ink} />
          ))}
        </Row>
        <Row stackOnMobile={false} style={{ gap: r(3 * K), alignItems: "center" }}>
          <Qr url={g.careUrl} size={r(15 * K)} ground={p.ground} ink={p.ink} />
          <Column style={{ gap: r(1 * K), width: r(measure - 18 * K) }}>
            <Text style={{ fontFamily: text, fontWeight: bold, fontSize: r(2.8 * K), lineHeight: 1.25, color: p.ink }}>Scan for care, repair and recycling</Text>
            <Text style={{ fontFamily: text, fontSize: r(2.4 * K), lineHeight: 1.3, color: p.muted }}>{instruction(g.symbols[0]!)}.</Text>
          </Column>
        </Row>
      </Column>
    </Layer>
  );
}

export default template({
  id: "selvedge.LabelCard",
  version: "1.0.0",
  label: "Sewn care label and swing tag",
  guidance: "Give the garment's facts only. Composition words, their order, the care symbols, the ribbon and the QR code are the template's.",
  root: "Canvas",
  formats: {
    label: { width: LABEL_CANVAS.width, height: LABEL_CANVAS.height, scale: 2 },
    swingtag: { width: TAG_CANVAS.width, height: TAG_CANVAS.height, scale: 2 },
  },
  fields: garmentFields,
  rules: { require: { core: ["image/overflow", "image/glyph", "image/fit"] } },
  example: EXAMPLE,
  render(values, { format }) {
    const g = garment(values as GarmentValues);
    const fonts = [...LABEL_FONTS, ...facesFor(g.brand.id)];
    if (format === "swingtag")
      return (
        <Canvas width={TAG_CANVAS.width} height={TAG_CANVAS.height} fonts={fonts} lang="en" title={`${g.brand.name} ${g.v.styleName} swing tag`} style={{ backgroundColor: "#e9e4da" }}>
          <SwingTag g={g} />
        </Canvas>
      );
    return (
      <Canvas width={LABEL_CANVAS.width} height={LABEL_CANVAS.height} fonts={fonts} lang="en" title={`${g.brand.name} ${g.v.styleName} care label`} style={{ backgroundColor: "#e9e4da", padding: MARGIN * K }}>
        <LabelPair g={g} k={K} size={g.v.sizes[Math.floor((g.v.sizes.length - 1) / 2)]!} />
      </Canvas>
    );
  },
});
