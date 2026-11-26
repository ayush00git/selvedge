/**
 * Selvedge label spec: the mill's factory specification for one garment's labels, an A4 PDF.
 *
 * Page 1 draws the label at 1:1 beside rulers, with its stock, fold, seam allowance, inks and the checks the record
 * passed. Page 2 sets out every line of text per market and every symbol with what it means. The pages after impose
 * the size run, four labels to a sheet at 1:1 with crop marks and a collation code under each, for the press proof.
 *
 * Palette and type are the mill's, not the brand's: Newsreader for reading, the label face for the label's own words,
 * ink on a warm paper with the mill's thread red for marks a printer must act on. The label itself is the same
 * element the PNG draws, at 96/25.4 px to the mm: what's proofed is what's printed.
 */
import "./_kit/pdf.ts";
import { Column, Document, Heading, Path, PageFooter, PageHeader, PageNumber, Rect, Row, Svg, Table, TableCell, TableRow, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { MILL } from "./_kit/brands.ts";
import { instruction, symbolId } from "./_kit/care.ts";
import { CONSTRUCTION_WORDS, COUNTRIES, MARKETS } from "./_kit/fibres.ts";
import { garmentFields } from "./_kit/fields.ts";
import { LABEL_FACE, LABEL_FONTS, MILL_FACE, MILL_FONTS, facesFor } from "./_kit/fonts.ts";
import { garment, type Garment, type GarmentValues } from "./_kit/garment.ts";
import { LABEL, lineHeight } from "./_kit/label.ts";
import { LabelPair } from "./_kit/label-face.tsx";
import { CareSymbol } from "./_kit/symbols.tsx";
import { EXAMPLE } from "./_kit/example.ts";

/** Pixels per millimetre in a Document: 96 px to the inch. */
export const MM = 96 / 25.4;
const r = (v: number) => Math.round(v * 100) / 100;
const PAIR = 2 * LABEL.width + 4;
export const PER_SHEET = 4;

const ink = MILL.ink;
const body = { fontFamily: MILL_FACE, fontSize: 11, lineHeight: 1.45, color: ink } as const;
const small = { fontFamily: LABEL_FACE, fontSize: 8.5, lineHeight: 1.3, color: MILL.rule, letterSpacing: 0.4 } as const;

/** A ruler `length` mm long: a tick per mm, longer at 5 and 10. */
function Ruler({ length, vertical = false }: { length: number; vertical?: boolean }) {
  const depth = 5;
  let d = "";
  for (let i = 0; i <= length; i++) {
    const t = i % 10 === 0 ? depth : i % 5 === 0 ? depth * 0.65 : depth * 0.38;
    d += vertical ? `M${r(depth * MM)} ${r(i * MM)} L${r((depth - t) * MM)} ${r(i * MM)} ` : `M${r(i * MM)} ${r(depth * MM)} L${r(i * MM)} ${r((depth - t) * MM)} `;
  }
  const [w, h] = vertical ? [depth * MM, length * MM] : [length * MM, depth * MM];
  return (
    <Svg width={r(w + 1)} height={r(h + 1)} viewBox={`-0.5 -0.5 ${r(w + 1)} ${r(h + 1)}`}>
      <Path d={d.trim()} style={{ fill: "transparent", stroke: ink, strokeWidth: 0.6 }} />
    </Svg>
  );
}

function Swatch({ colour, label }: { colour: string; label: string }) {
  return (
    <Row stackOnMobile={false} style={{ gap: 8, alignItems: "center" }}>
      <Svg width={22} height={14}>
        <Rect x={0.5} y={0.5} width={21} height={13} style={{ fill: colour, stroke: MILL.rule, strokeWidth: 0.5 }} />
      </Svg>
      <Text style={{ ...body, fontSize: 10 }}>{`${label} ${colour}`}</Text>
    </Row>
  );
}

const fact = (k: string, v: string) => (
  <TableRow key={k}>
    <TableCell style={{ width: 120, color: MILL.rule }}>{k}</TableCell>
    <TableCell>{v}</TableCell>
  </TableRow>
);

/** The checks the record passed, said as a person would read them. */
function checks(g: Garment): string[] {
  const used = g.plan.used, cap = g.plan.capacity;
  return [
    `Every component's fibres total 100% (${g.comps.map((c) => c.fibres.reduce((s, f) => s + f.percent, 0) + "%").join(", ")}), listed largest first.`,
    `Fibre names from the regulated lists: ${[...new Set(g.v.markets.map((m) => MARKETS[m].names))].map((n) => ({ us: "US (16 CFR 303.7)", eu: "EU and UK (1007/2011, Annex I)", ca: "Canada, English and French" })[n]).join("; ")}.`,
    `Care checked against the mill's fibre table: nothing given that would harm ${[...new Set(g.comps.flatMap((c) => c.fibres.map((f) => f.fibre)))].join(", ")}.`,
    `${used} lines of 6 pt text in ${g.plan.front.length + g.plan.back.length} blocks; the label holds about ${cap}.`,
    g.v.markets.includes("US") ? `US: country of origin and ${g.v.rn} given.` : `Not for the US: no RN or origin needed.`,
    `Brand accent ${g.accent} on ${g.brand.label.ground}: passes 4.5:1.`,
  ];
}

export default template({
  id: "selvedge.LabelSpec",
  version: "1.0.0",
  label: "Factory label specification (A4 PDF)",
  guidance: "Give the garment's facts only; the spec draws the label the record makes and imposes every size.",
  root: "Document",
  formats: { a4: { size: "A4", orientation: "portrait" } },
  fields: garmentFields,
  rules: { require: { core: ["document/overflow"] } },
  example: EXAMPLE,
  render(values) {
    const g = garment(values as GarmentValues);
    const v = g.v;
    const b = g.brand;
    const sheets: string[][] = [];
    for (let i = 0; i < v.sizes.length; i += PER_SHEET) sheets.push(v.sizes.slice(i, i + PER_SHEET));
    const code = (size: string, i: number) => `${v.styleNumber.replace("-", "")}·${v.season}·${size}·${String(i + 1).padStart(2, "0")}/${String(v.sizes.length).padStart(2, "0")}`;
    const textBlocks = [...g.plan.front, ...g.plan.back];
    return (
      <Document
        size="A4"
        margin={[r(16 * MM), r(14 * MM), r(14 * MM), r(14 * MM)]}
        lang="en"
        title={`${b.name} ${v.styleName}: label specification`}
        fonts={[...MILL_FONTS, ...LABEL_FONTS, ...facesFor(b.id)].map((f) => ({ family: f.family, src: f.src, weight: f.weight, style: f.style ?? "normal" }))}
        style={{ backgroundColor: MILL.paper, fontFamily: MILL_FACE, color: ink, gap: 14 }}
      >
        <PageHeader style={{ padding: [0, 0, 8, 0], border: { bottom: { width: 0.75, style: "solid", color: ink } } }}>
          <Row stackOnMobile={false} style={{ justifyContent: "space-between" }}>
            <Text style={{ ...small, color: ink }}>{`${MILL.name.toUpperCase()} · SELVEDGE LABEL SPECIFICATION`}</Text>
            <Text style={{ ...small, color: ink, textAlign: "right", flex: 1 }}>{`${v.styleNumber} · ${v.season} · ${b.name.toUpperCase()}`}</Text>
          </Row>
        </PageHeader>
        <PageFooter style={{ padding: [8, 0, 0, 0] }}>
          <Row stackOnMobile={false} style={{ justifyContent: "space-between" }}>
            <Text style={small}>Proof every line against the record before running. Fictional brand; not legal advice.</Text>
            <Text style={{ ...small, textAlign: "right", flex: 1 }}>
              Sheet <PageNumber /> of <PageNumber total />
            </Text>
          </Row>
        </PageFooter>

        <Document.Page style={{ gap: 16 }}>
          <Column style={{ gap: 4 }}>
            <Text style={{ ...small, color: MILL.thread }}>{`FOR ${b.name.toUpperCase()}`}</Text>
            <Heading level={1} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 26, lineHeight: 1.15, color: ink }}>{`${v.styleName}: sewn care label`}</Heading>
            <Text style={{ ...body, color: MILL.rule }}>{`${v.styleNumber}, ${v.season}. ${b.name} makes ${b.makes}.`}</Text>
          </Column>
          <Row stackOnMobile={false} style={{ gap: 18 }}>
            <Column style={{ gap: 2, width: r((PAIR + 8) * MM) }}>
              <Row stackOnMobile={false} style={{ gap: 0 }}>
                <Column style={{ width: r(7 * MM) }} />
                <Ruler length={PAIR} />
              </Row>
              <Row stackOnMobile={false} style={{ gap: r(2 * MM) - 1 }}>
                <Ruler length={LABEL.height} vertical />
                <LabelPair g={g} k={MM} size={v.sizes[Math.floor((v.sizes.length - 1) / 2)]!} />
              </Row>
              <Text style={{ ...small, color: ink }}>{`1:1. Front and back, ${LABEL.width} × ${LABEL.height} mm each; ruled in mm.`}</Text>
            </Column>
            <Column style={{ gap: 10, flex: 1 }}>
              <Table style={{ ...body, fontSize: 10, cellPadding: [4, 6, 4, 0], rowBorder: { width: 0.5, style: "solid", color: MILL.faint } }}>
                {fact("Stock", "Printed satin tape, 30 mm, cut 160 mm, centre-fold to 80 mm")}
                {fact("Fold", "Along the top edge of both faces")}
                {fact("Seam allowance", `${LABEL.seam} mm at each end, left bare, sewn into the side seam`)}
                {fact("Text", `${LABEL_FACE} 6 pt, ${r(lineHeight)} mm leading, ${r(LABEL.measure)} mm measure`)}
                {fact("Brand mark", `${facesFor(b.id)[0]!.family}, in the accent`)}
                {fact("QR code", g.careUrl)}
                {fact("Sizes", v.sizes.join(", "))}
              </Table>
              <Column style={{ gap: 6 }}>
                <Swatch colour={b.label.ground} label="Ground" />
                <Swatch colour={b.label.ink} label="Ink" />
                <Swatch colour={g.accent} label="Accent" />
              </Column>
            </Column>
          </Row>
          <Column style={{ gap: 6 }}>
            <Heading level={2} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 15, color: ink }}>Checked before this spec was drawn</Heading>
            {checks(g).map((c, i) => (
              <Row key={i} stackOnMobile={false} style={{ gap: 8, alignItems: "center" }}>
                <Svg width={10} height={10} viewBox="0 0 10 10">
                  <Path d="M1 5.5 L4 8.5 L9 1.5" style={{ fill: "transparent", stroke: MILL.thread, strokeWidth: 1.4 }} />
                </Svg>
                <Text style={{ ...body, fontSize: 10.5, flex: 1 }}>{c}</Text>
              </Row>
            ))}
          </Column>
        </Document.Page>

        <Document.Page style={{ gap: 14 }}>
          <Heading level={2} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 18, color: ink }}>Every line, by market</Heading>
          <Table style={{ ...body, fontSize: 10, cellPadding: [6, 8, 6, 0], rowBorder: { width: 0.5, style: "solid", color: MILL.faint } }}>
            <TableRow header>
              <TableCell style={{ width: 110 }}>Markets</TableCell>
              <TableCell style={{ width: 60 }}>Face</TableCell>
              <TableCell>Lines as printed</TableCell>
            </TableRow>
            {textBlocks.map((l) => (
              <TableRow key={l.block.key}>
                <TableCell>{`${l.block.lang.toUpperCase()}: ${l.block.markets.join(", ")}`}</TableCell>
                <TableCell>{g.plan.front.includes(l) ? "Front" : "Back"}</TableCell>
                <TableCell style={{ fontFamily: LABEL_FACE }}>{l.lines.join(" / ")}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell>Dealer</TableCell>
              <TableCell>Back</TableCell>
              <TableCell style={{ fontFamily: LABEL_FACE }}>{g.plan.dealer.join(" / ") || "None"}</TableCell>
            </TableRow>
          </Table>
          <Heading level={2} style={{ fontFamily: MILL_FACE, fontWeight: 600, fontSize: 18, color: ink }}>Care symbols, in order</Heading>
          <Column style={{ gap: 8 }}>
            {g.symbols.map((s, i) => (
              <Row key={i} stackOnMobile={false} style={{ gap: 14, alignItems: "center" }}>
                <CareSymbol symbol={s} size={r(7 * MM)} ink={ink} />
                <Text style={{ ...small, color: ink, width: 120 }}>{symbolId(s).toUpperCase()}</Text>
                <Text style={{ ...body, flex: 1 }}>{instruction(s)}</Text>
              </Row>
            ))}
          </Column>
          <Text style={{ ...body, fontSize: 10, color: MILL.rule }}>
            {`Symbols drawn in the style of ASTM D5489. Origin: ${v.origin ? COUNTRIES[v.origin].en : "not stated"}. Main fabric: ${CONSTRUCTION_WORDS[v.construction]}.`}
          </Text>
        </Document.Page>

        {sheets.map((sheet, s) => (
          <Document.Page key={s} style={{ gap: 10 }}>
            <Text style={{ ...small, color: MILL.thread }}>{`SIZE RUN: SHEET ${s + 1} OF ${sheets.length}. IMPOSED AT 1:1, ${PER_SHEET} TO A SHEET.`}</Text>
            {[0, 1].map((row) =>
              sheet.slice(row * 2, row * 2 + 2).length ? (
                <Row key={row} stackOnMobile={false} style={{ gap: r(6 * MM) }}>
                  {sheet.slice(row * 2, row * 2 + 2).map((size, i) => {
                    const n = s * PER_SHEET + row * 2 + i;
                    return (
                      <Column key={size} style={{ gap: 2, width: r((PAIR + 14) * MM) }}>
                        <Row stackOnMobile={false} style={{ gap: 0, padding: [0, 0, 0, r(7 * MM)] }}>
                          <LabelPair g={g} k={MM} size={size} />
                        </Row>
                        <Text style={{ ...small, color: ink, padding: [0, 0, 0, r(7 * MM)] }}>{code(size, n)}</Text>
                      </Column>
                    );
                  })}
                </Row>
              ) : null,
            )}
            <Text style={{ ...small }}>Cut each pair on its edges; the code under it is the collation code for the bundle.</Text>
          </Document.Page>
        ))}
      </Document>
    );
  },
});

export { symbolId };
