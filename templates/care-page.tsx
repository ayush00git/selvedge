/**
 * Selvedge care page: the page a garment's QR code opens. A product care and composition page in the spirit of a
 * Digital Product Passport ("DPP-style": it is not a passport under the EU's ESPR): what it's made of and where, how
 * to care for it, how to repair it, what to do with it at the end, and the label exactly as sewn in.
 *
 * Palette and type: the brand's paper, ink and faces, the label band in its cloth with its name in its accent, the
 * fibre ribbon drawn large. Every word is computed from the garment record, so the page can't say something the
 * label doesn't. Lint's contrast, alt text, link text, language and heading order are required.
 */
import { Column, Heading, Link, Page, Row, Section, Table, TableCell, TableRow, Text, token } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { lint } from "@hyper-elements/lint";
import { BRANDS, MILL, brandMark } from "./_kit/brands.ts";
import { instruction } from "./_kit/care.ts";
import { CONSTRUCTION_WORDS, COUNTRIES, FIBRES, MARKETS, PARTS, fibreName, type Names } from "./_kit/fibres.ts";
import { garmentFields } from "./_kit/fields.ts";
import { LABEL_FONTS, facesFor } from "./_kit/fonts.ts";
import { CARE_HOST, garment, plainComposition, type GarmentValues } from "./_kit/garment.ts";
import { LabelPair } from "./_kit/label-face.tsx";
import { Ribbon } from "./_kit/ribbon.tsx";
import { CareSymbol } from "./_kit/symbols.tsx";
import { ordered } from "./_kit/text.ts";
import { brandTheme } from "./_kit/theme.ts";
import { EXAMPLE } from "./_kit/example.ts";

const W = 720;
const PAD = 40;
const NAMES: Record<Names, string> = { us: "US name", eu: "EU and UK name", ca: "Canadian names" };

export default template({
  id: "selvedge.CarePage",
  version: "1.0.0",
  label: "Care and composition page (the QR code's page)",
  guidance: "Give the garment's facts only; every word on the page is computed from them.",
  root: "Page",
  fields: garmentFields,
  rules: {
    plugins: { lint: lint() },
    require: { lint: ["contrast", "image-alt", "link-text", "lang", "heading-order", "heading-one", "title"] },
    links: { domains: [CARE_HOST, ...Object.values(BRANDS).map((b) => b.domain)] },
    root: { lang: true },
  },
  example: EXAMPLE,
  render(values) {
    const g = garment(values as GarmentValues);
    const b = g.brand;
    const v = g.v;
    const display = facesFor(b.id)[0]!;
    const systems = [...new Set(v.markets.map((m) => MARKETS[m].names))] as Names[];
    const mainFibres = ordered(g.comps[0]!.fibres);
    const repairs = [...new Set(g.comps.flatMap((c) => c.fibres.filter((f) => f.percent >= 10).map((f) => FIBRES[f.fibre].repair)))];
    const end = FIBRES[mainFibres[0]!.fibre].end;
    const fibresInAll = new Set(g.comps.flatMap((c) => c.fibres.map((f) => f.fibre))).size;
    const rows: [string, string][] = [
      ["Brand", `${b.name}: ${b.makes}`],
      ["Style", `${v.styleName}, ${v.styleNumber}, ${v.season}`],
      ["Made in", v.origin ? COUNTRIES[v.origin].en.replace(/^the /, "The ") : "Not stated (not sold in the US)"],
      ["Construction", CONSTRUCTION_WORDS[v.construction].replace(/^a /, "").replace(/^./, (c) => c.toUpperCase())],
      ["Sold in", v.markets.map((m) => MARKETS[m].label).join(", ")],
      ["Sizes", v.sizes.join(", ")],
      ...(v.rn || v.ca ? [["Dealer numbers", [v.rn, v.ca].filter(Boolean).join(", ")] as [string, string]] : []),
      ...(v.organicCertificate ? [["Organic certificate", `${v.organicCertificate.standard} ${v.organicCertificate.licence}`] as [string, string]] : []),
      ["Label", "Printed satin, 30 × 80 mm, folded; text at 6 pt"],
      ["Labelled by", `Selvedge at ${MILL.name}, ${MILL.place}`],
    ];
    return (
      <Page
        width={W}
        lang="en"
        theme={brandTheme(b.id)}
        fonts={[...facesFor(b.id), ...LABEL_FONTS].map((f) => ({ family: f.family, src: f.src, weight: f.weight, style: f.style ?? "normal" }))}
        title={`${b.name} ${v.styleName}: care and composition`}
        description={`What the ${b.name} ${v.styleName} is made of, where, and how to wash, dry, repair and recycle it.`}
        style={{ gap: 0 }}
      >
        <Section style={{ backgroundColor: token("colors.label"), padding: [28, PAD, 24, PAD], alignItems: "center", gap: 6 }}>
          <Text style={{ fontFamily: token("fonts.display"), fontSize: 30, lineHeight: 1.1, letterSpacing: b.caps ? Math.round(b.caps * 30 * 10) / 10 : 0, color: g.accent, textAlign: "center", fontWeight: display.weight, fontStyle: display.style ?? "normal" }}>
            {brandMark(b)}
          </Text>
          <Text style={{ fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase", color: token("colors.labelInk"), textAlign: "center" }}>Care and composition</Text>
        </Section>

        <Section style={{ padding: [40, PAD, 16, PAD], gap: 16 }}>
          <Text style={{ fontSize: 14, letterSpacing: 1.2, textTransform: "uppercase", color: token("colors.muted") }}>
            {`${v.styleNumber} · ${v.season}${v.origin ? ` · Made in ${COUNTRIES[v.origin].en}` : ""}`}
          </Text>
          <Heading level={1} style={{ fontSize: 40, lineHeight: 1.1, mobile: { fontSize: 30 } }}>{v.styleName}</Heading>
          <Ribbon fibres={g.ribbon} construction={v.construction} width={W - 2 * PAD} height={64} ink={b.paper.ink} pitch={11} />
          <Row stackOnMobile={false} style={{ gap: 0 }}>
            {g.ribbon.map((f) => (
              <Column key={f.fibre} style={{ width: Math.max(Math.floor(((W - 2 * PAD) * f.percent) / 100), 1) }}>
                {g.ribbon.length > 1 && f.percent >= 12 ? <Text style={{ fontSize: 14, color: token("colors.muted") }}>{`${f.percent}% ${FIBRES[f.fibre].plain}`}</Text> : null}
              </Column>
            ))}
          </Row>
          {plainComposition(g).map((line, i) => (
            <Text key={i} style={{ fontSize: 19, lineHeight: 1.5 }}>{line}</Text>
          ))}
        </Section>

        <Section style={{ padding: [24, PAD, 16, PAD], gap: 14 }}>
          <Heading level={2}>Composition, as the label says it</Heading>
          <Table style={{ cellPadding: [9, 12, 9, 0], rowBorder: { width: 1, style: "solid", color: token("colors.border") } }}>
            <TableRow header>
              <TableCell>Part</TableCell>
              <TableCell>Share</TableCell>
              {systems.map((s) => (
                <TableCell key={s}>{NAMES[s]}</TableCell>
              ))}
            </TableRow>
            {g.comps.flatMap((c) =>
              ordered(c.fibres).map((f, i) => (
                <TableRow key={`${c.part}-${f.fibre}`}>
                  <TableCell>{i === 0 ? PARTS[c.part].en : ""}</TableCell>
                  <TableCell>{`${f.percent}%`}</TableCell>
                  {systems.map((s) => (
                    <TableCell key={s}>{s === "ca" ? `${fibreName(f.fibre, "ca", "en")} / ${fibreName(f.fibre, "ca", "fr")}` : fibreName(f.fibre, s, "en")}</TableCell>
                  ))}
                </TableRow>
              )),
            )}
          </Table>
        </Section>

        <Section style={{ padding: [24, PAD, 16, PAD], gap: 14 }}>
          <Heading level={2}>Care</Heading>
          <Column style={{ gap: 10 }}>
            {g.symbols.map((s, i) => (
              <Row key={i} stackOnMobile={false} style={{ gap: 16, alignItems: "center" }}>
                <CareSymbol symbol={s} size={40} ink={b.paper.ink} />
                <Text>{instruction(s)}</Text>
              </Row>
            ))}
          </Column>
        </Section>

        <Section style={{ padding: [24, PAD, 16, PAD], gap: 14 }}>
          <Heading level={2}>Repair</Heading>
          {repairs.map((t, i) => (
            <Text key={i}>{t}</Text>
          ))}
          <Text>
            {`${b.name} mends what it makes: `}
            <Link href={`https://${b.domain}/repairs`}>{`ask ${b.name} about a repair`}</Link>.
          </Text>
        </Section>

        <Section style={{ padding: [24, PAD, 16, PAD], gap: 14 }}>
          <Heading level={2}>At the end of its life</Heading>
          <Text>{end}</Text>
          <Text>{fibresInAll === 1 ? `It's a single fibre throughout, which makes it easier to recycle.` : `It's a blend of ${fibresInAll} fibres; a textile collection sorts it for the best use.`}</Text>
        </Section>

        <Section style={{ padding: [24, PAD, 16, PAD], gap: 16 }}>
          <Heading level={2}>The label, as sewn in</Heading>
          <LabelPair g={g} k={5} size={v.sizes[Math.floor((v.sizes.length - 1) / 2)]!} />
          <Text style={{ fontSize: 14, color: token("colors.muted") }}>Shown at about two thirds of its size: front and back of the folded label.</Text>
        </Section>

        <Section style={{ padding: [24, PAD, 40, PAD], gap: 14 }}>
          <Heading level={2}>Record</Heading>
          <Table style={{ cellPadding: [8, 12, 8, 0], rowBorder: { width: 1, style: "solid", color: token("colors.border") } }}>
            {rows.map(([k, val]) => (
              <TableRow key={k}>
                <TableCell style={{ width: 190, color: token("colors.muted") }}>{k}</TableCell>
                <TableCell>{val}</TableCell>
              </TableRow>
            ))}
          </Table>
          <Text style={{ fontSize: 14, color: token("colors.muted") }}>
            A DPP-style page: it gives what a Digital Product Passport would, but it isn't one under the EU's Ecodesign rules. The brand and garment are fictional.
          </Text>
        </Section>
      </Page>
    );
  },
});
