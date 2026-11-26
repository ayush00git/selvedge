/**
 * The sewn label, both faces, drawn at any scale: `k` pixels to the millimetre. The Canvas draws it at 12 px/mm (and
 * renders at twice that, about 600 dpi); the spec's PDF draws the same element at 1:1 (96 / 25.4 px/mm). Every size
 * comes from label.ts in millimetres, and every line of text was broken by the label's own measure (text.ts), so
 * each Text holds exactly one line and the two drawings can't wrap differently.
 *
 * The label is the brand's cloth (its ground) printed in its ink, with the brand's name in its accent: that's all the
 * colour a label gets. The seam allowance at the foot of each face is left bare and stitched, as it will be.
 */
import { Column, Path, Row, Svg, Text } from "@hyper-elements/react";
import { brandMark, displayFace } from "./brands.ts";
import { luminance } from "./colour.ts";
import { LABEL_FACE } from "./fonts.ts";
import type { Garment } from "./garment.ts";
import { LABEL, lineHeight, type Laid } from "./label.ts";
import { qrPath } from "./qr.ts";
import { Ribbon } from "./ribbon.tsx";
import { CareSymbol } from "./symbols.tsx";
import { r } from "./units.ts";

/** The brand mark's size on the label, in mm: each name set as large as the 26 mm measure allows. */
export const MARK_SIZE = { ullvik: 4.6, pipit: 6.4, alcova: 5.2, corrie: 6.4, lunaire: 5.6, hardpan: 5.4 } as const;


function Lines({ laid, k, ink }: { laid: Laid[]; k: number; ink: string }) {
  return (
    <Column style={{ gap: r(LABEL.blockGap * k) }}>
      {laid.map((l) => (
        <Column key={l.block.key} style={{ gap: 0 }}>
          {l.lines.map((line, i) => (
            <Text key={i} style={{ fontFamily: LABEL_FACE, fontSize: r(LABEL.text * k), lineHeight: LABEL.lead, color: ink, fontWeight: 400 }}>
              {line}
            </Text>
          ))}
        </Column>
      ))}
    </Column>
  );
}

/** The seam allowance: bare cloth with the stitch line drawn as dashes. */
function Seam({ k, ink }: { k: number; ink: string }) {
  const w = LABEL.width * k, h = LABEL.seam * k, y = r(h * 0.42), dash = 1.4 * k, gap = 0.9 * k;
  let d = "";
  for (let x = 1.2 * k; x < w - k; x += dash + gap) d += `M${r(x)} ${y} L${r(Math.min(x + dash, w - k))} ${y} `;
  return (
    <Svg width={r(w)} height={r(h)} viewBox={`0 0 ${r(w)} ${r(h)}`}>
      <Path d={d.trim()} style={{ fill: "transparent", stroke: ink, strokeWidth: r(0.22 * k), opacity: 0.45 }} />
    </Svg>
  );
}

/** The QR code on a light patch, whatever the cloth: dark modules on light read with every scanner. */
export function Qr({ url, size, ground, ink }: { url: string; size: number; ground: string; ink: string }) {
  const { d, size: n } = qrPath(url, 2);
  const [dark, light] = luminance(ground) > luminance(ink) ? [ink, ground] : [ground, ink];
  return (
    <Svg width={r(size)} height={r(size)} viewBox={`0 0 ${n} ${n}`} style={{ backgroundColor: light }}>
      <Path d={d} style={{ fill: dark }} />
    </Svg>
  );
}

const face = (k: number, ground: string) => ({ width: r(LABEL.width * k), height: r(LABEL.height * k), backgroundColor: ground, gap: 0 });
const inner = (k: number) => ({ height: r((LABEL.height - LABEL.seam) * k), padding: [r(LABEL.top * k), r(LABEL.side * k), 0, r(LABEL.side * k)] as [number, number, number, number] });

export function LabelFront({ g, k, size }: { g: Garment; k: number; size: string }) {
  const { brand } = g;
  const ink = brand.label.ink;
  const measure = (LABEL.width - 2 * LABEL.side) * k;
  return (
    <Column style={face(k, brand.label.ground)}>
      <Column style={{ ...inner(k), gap: r(LABEL.gap * k) }}>
        <Row stackOnMobile={false} style={{ height: r(LABEL.brand * k), alignItems: "center", justifyContent: "center" }}>
          <Text
            style={{
              fontFamily: displayFace(brand.id).family,
              fontWeight: displayFace(brand.id).weight,
              fontStyle: displayFace(brand.id).style ?? "normal",
              fontSize: r(MARK_SIZE[brand.id] * k),
              letterSpacing: brand.caps ? r(brand.caps * MARK_SIZE[brand.id] * k) : 0,
              lineHeight: 1,
              color: g.accent,
              textAlign: "center",
            }}
          >
            {brandMark(brand)}
          </Text>
        </Row>
        <Text style={{ fontFamily: LABEL_FACE, fontWeight: 600, fontSize: r(LABEL.size * k), lineHeight: 1, color: ink, textAlign: "center" }}>{size}</Text>
        <Ribbon fibres={g.ribbon} construction={g.v.construction} width={r(measure)} height={r(LABEL.ribbon * k)} ink={luminance(ink) < luminance(brand.label.ground) ? ink : brand.label.ground} pitch={0.9 * k} />
        <Lines laid={g.plan.front} k={k} ink={ink} />
      </Column>
      <Seam k={k} ink={ink} />
    </Column>
  );
}

export function LabelBack({ g, k }: { g: Garment; k: number }) {
  const { brand } = g;
  const ink = brand.label.ink;
  const s = LABEL.symbol * k;
  const rows = [g.symbols.slice(0, 4), g.symbols.slice(4)];
  const small = { fontFamily: LABEL_FACE, fontSize: r(LABEL.text * k), lineHeight: LABEL.lead, color: ink };
  const textHeight = (LABEL.height - LABEL.seam - LABEL.top - 1.6 - (2 * LABEL.symbol + LABEL.symbolGap) - LABEL.gap - LABEL.qr - LABEL.gap) * k;
  return (
    <Column style={face(k, brand.label.ground)}>
      <Column style={{ ...inner(k), gap: r(LABEL.gap * k) }}>
        <Column style={{ height: r(textHeight), gap: r(LABEL.blockGap * k) }}>
          {g.plan.back.length ? <Lines laid={g.plan.back} k={k} ink={ink} /> : null}
          {g.plan.dealer.length ? (
            <Column style={{ gap: 0 }}>
              {g.plan.dealer.map((line, i) => (
                <Text key={i} style={{ ...small, fontWeight: 600 }}>{line}</Text>
              ))}
            </Column>
          ) : null}
        </Column>
        <Column style={{ gap: r(LABEL.symbolGap * k) }}>
          {rows.map((row, i) => (
            <Row key={i} stackOnMobile={false} style={{ gap: Math.floor((((LABEL.width - 2 * LABEL.side) * k - 4 * s) / 3) * 10) / 10 - 0.3, height: r(s) }}>
              {row.map((sym, j) => (
                <CareSymbol key={j} symbol={sym} size={r(s)} ink={ink} />
              ))}
            </Row>
          ))}
        </Column>
        <Row stackOnMobile={false} style={{ gap: r(0.9 * k), alignItems: "end", height: r(LABEL.qr * k) }}>
          <Qr url={g.careUrl} size={LABEL.qr * k} ground={brand.label.ground} ink={ink} />
          <Column style={{ gap: 0 }}>
            <Text style={{ ...small, fontWeight: 600 }}>{g.v.styleNumber}</Text>
            <Text style={small}>{g.v.season}</Text>
            <Text style={small}>Care</Text>
            <Text style={small}>guide</Text>
          </Column>
        </Row>
      </Column>
      <Seam k={k} ink={ink} />
    </Column>
  );
}

/** Both faces side by side, `gap` mm apart. */
export function LabelPair({ g, k, size, gap = 4 }: { g: Garment; k: number; size: string; gap?: number }) {
  return (
    <Row stackOnMobile={false} style={{ gap: r(gap * k), width: r((2 * LABEL.width + gap) * k) }}>
      <LabelFront g={g} k={k} size={size} />
      <LabelBack g={g} k={k} />
    </Row>
  );
}

export { lineHeight };
