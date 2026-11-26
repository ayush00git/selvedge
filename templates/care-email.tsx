/**
 * Selvedge care email: "Caring for your …", sent to the buyer after a purchase.
 *
 * It opens on a band of the label's own cloth with the brand's name in its accent, the way the garment itself is
 * marked, then says in plain words what the garment is made of, each care symbol (as a PNG the label renderer drew:
 * Svg isn't allowed in email) with one line of what it means, and a link to the garment's care page, the one its QR
 * code opens. Between them is the one open part: the brand's own note, written by the brand's team or its agent in
 * the brand's colours and faces only (tokens), with one button at most, no off-brand links and no other elements.
 *
 * Palette and type: the brand's paper and ink, its text face for reading and its display face for its name
 * (templates/_kit/theme.ts). Transactional: lint's contrast, alt text, link text, language, heading order, text size
 * and preview text are required, so a brand note in a colour too pale to read is refused, not sent.
 */
import { Button, Column, Divider, Email, Heading, Image, Link, Section, Table, TableCell, TableRow, Text, token } from "@hyper-elements/react";
import { field, template } from "@hyper-elements/react/template";
import { lint } from "@hyper-elements/lint";
import { BRANDS, brandMark } from "./_kit/brands.ts";
import { instruction, symbolId } from "./_kit/care.ts";
import { CONSTRUCTION_WORDS, COUNTRIES } from "./_kit/fibres.ts";
import { garmentFields } from "./_kit/fields.ts";
import { facesFor } from "./_kit/fonts.ts";
import { ASSET_BASE, CARE_HOST, garment, plainComposition, type GarmentValues } from "./_kit/garment.ts";
import { MILL } from "./_kit/brands.ts";
import { brandTheme } from "./_kit/theme.ts";
import { EXAMPLE } from "./_kit/example.ts";

export const SYMBOL_PX = 96; // the PNGs' size; shown at 40px

const NOTE_EXAMPLE = (
  <Column style={{ gap: token("spacing.md") }}>
    <Heading level={2}>From the knitters</Heading>
    <Text>
      Merino keeps itself fresh: air it overnight on a hanger and it'll go weeks between washes. When it does need one, cool water and a flat towel are all it asks for.
    </Text>
    <Text>
      If a hole appears, <Link href="https://ullvik.example/mending">our mending notes</Link> show how to darn it, or send it back and we'll do it for you.
    </Text>
  </Column>
);

export default template({
  id: "selvedge.CareEmail",
  version: "1.0.0",
  label: "Care email to the buyer",
  guidance: "The brand's note is the only part you write. Use the brand's tokens for colour, type and spacing; link only to the brand's own site or its care page.",
  root: "Email",
  fields: {
    ...garmentFields,
    note: field.slot({
      label: "The brand's own note (Column, Heading, Text, Link, Button, Divider; at most one Heading and one Button; brand tokens only)",
      allow: [Column, Heading, Text, Link, Button, Divider],
      styles: "theme",
      count: { Button: { max: 1 }, Heading: { max: 1 } },
    }),
  },
  rules: {
    plugins: { lint: lint({ kind: "transactional" }) },
    require: { lint: ["contrast", "image-alt", "link-text", "link-empty", "lang", "heading-order", "heading-one", "text-size", "preview-text"] },
    links: { domains: [CARE_HOST, ...Object.values(BRANDS).map((b) => b.domain)], schemes: ["mailto"] },
    root: { lang: true },
  },
  example: { ...EXAMPLE, note: NOTE_EXAMPLE },
  render(values) {
    const g = garment(values as GarmentValues);
    const b = g.brand;
    const v = g.v;
    const display = facesFor(b.id)[0]!;
    const madeIn = v.origin ? ` It was made in ${COUNTRIES[v.origin].en} in ${CONSTRUCTION_WORDS[v.construction]}.` : ` The main fabric is ${CONSTRUCTION_WORDS[v.construction]}.`;
    return (
      <Email
        width={600}
        lang="en"
        theme={brandTheme(b.id)}
        fonts={facesFor(b.id).map((f) => ({ family: f.family, src: f.src, weight: f.weight, style: f.style ?? "normal" }))}
        title={`Caring for your ${v.styleName}`}
        previewText={`How to wash, dry and keep your ${v.styleName} for years, from ${b.name}.`}
        style={{ gap: 0 }}
      >
        {/* The label band: the brand's cloth, its name in its accent. */}
        <Section style={{ backgroundColor: token("colors.label"), padding: [36, 40, 30, 40], alignItems: "center", gap: 10 }}>
          <Text style={{ fontFamily: token("fonts.display"), fontSize: 34, lineHeight: 1.1, letterSpacing: b.caps ? Math.round(b.caps * 34 * 10) / 10 : 0, color: g.accent, textAlign: "center", fontWeight: display.weight, fontStyle: display.style ?? "normal" }}>
            {brandMark(b)}
          </Text>
          <Text style={{ fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase", color: token("colors.labelInk"), textAlign: "center" }}>
            {`${v.styleNumber}  ·  ${v.season}  ·  Care`}
          </Text>
        </Section>

        <Section style={{ padding: [40, 40, 8, 40], gap: 18 }}>
          <Heading level={1}>{`Caring for your ${v.styleName}`}</Heading>
          {plainComposition(g).map((line, i) => (
            <Text key={i} style={{ fontSize: token("fontSizes.lead"), lineHeight: 1.5 }}>
              {i === g.comps.length - 1 ? `${line}${madeIn}` : line}
            </Text>
          ))}
        </Section>

        <Section style={{ padding: [16, 40, 8, 40], gap: 12 }}>
          <Heading level={2}>What the label says</Heading>
          <Table style={{ cellPadding: [10, 0], rowBorder: { width: 1, style: "solid", color: token("colors.border") } }}>
            {g.symbols.map((s) => (
              <TableRow key={symbolId(s)}>
                <TableCell style={{ width: 64, verticalAlign: "middle" }}>
                  <Image src={{ src: `${ASSET_BASE}/symbols/${symbolId(s)}.png`, width: SYMBOL_PX, height: SYMBOL_PX }} alt={instruction(s)} style={{ width: 40 }} />
                </TableCell>
                <TableCell style={{ verticalAlign: "middle" }}>{instruction(s)}</TableCell>
              </TableRow>
            ))}
          </Table>
        </Section>

        {/* The one open part: the brand's own words. */}
        <Section field="note" style={{ padding: [24, 40, 8, 40], gap: 16 }}>
          {values.note}
        </Section>

        <Section style={{ padding: [16, 40, 40, 40], gap: 16 }}>
          <Text>
            Repairs, recycling and the label in full are on <Link href={g.careUrl}>{`the care page for your ${v.styleName}`}</Link>. The code on the label opens it too.
          </Text>
          <Divider style={{ borderTop: { width: 1, style: "solid", color: token("colors.border") } }} />
          <Text style={{ fontSize: token("fontSizes.small"), color: token("colors.muted") }}>
            {`${b.signoff}. ${b.name} makes ${b.makes}. Labels and care pages by Selvedge at ${MILL.name}, ${MILL.place}.`}
          </Text>
        </Section>
      </Email>
    );
  },
});
