/**
 * The baseline: the same care email as a plain component, the way most teams would write it. Same props, same look,
 * no template: nothing checks the props or the note before it's rendered. Used only to measure what the template
 * stops (agents/README.md); never by the mill.
 */
import { Column, Email, Heading, Section, Text, defineTheme } from "@hyper-elements/react";
import { BRANDS } from "../../templates/_kit/brands.ts";
import type { ReactNode } from "react";

type Props = {
  brand: keyof typeof BRANDS;
  styleName: string;
  components: { part: string; fibres: { fibre: string; percent: number }[] }[];
  accent?: string;
  note?: ReactNode;
  [key: string]: unknown;
};

export function CareEmailPlain(p: Props) {
  const b = BRANDS[p.brand];
  const theme = defineTheme({ colors: { background: b.paper.ground, foreground: b.paper.ink, primary: b.paper.ink, primaryForeground: b.paper.ground, muted: b.paper.muted, accent: b.accent }, spacing: { md: 16 } });
  return (
    <Email width={600} lang="en" theme={theme} previewText={`How to look after your ${p.styleName}`}>
      <Section style={{ backgroundColor: b.label.ground, padding: 32 }}>
        <Text style={{ fontSize: 34, color: p.accent ?? b.accent, textAlign: "center" }}>{b.name}</Text>
      </Section>
      <Section style={{ padding: 40, gap: 16 }}>
        <Heading level={1}>{`Caring for your ${p.styleName}`}</Heading>
        {p.components.map((c, i) => (
          <Text key={i}>{`${c.part}: ${c.fibres.map((f) => `${f.percent}% ${f.fibre}`).join(", ")}`}</Text>
        ))}
      </Section>
      <Section style={{ padding: 40 }}>
        <Column>{p.note}</Column>
      </Section>
    </Email>
  );
}
