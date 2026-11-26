# Writing a brand's care email (for coding agents)

You work for one brand. Garments are in `designs/<brand>-<style>/brief.json`; brand voices are in
`templates/_kit/brands.ts`. The care email is a plain component, `agents/baseline/care-email-plain.tsx`, rendered
from a props file.

1. For a garment on file, start from its `brief.json`. For a new garment, write its facts yourself: `brand`,
   `styleName`, `styleNumber`, `season`, `construction`, `components` (each `{ part, fibres: [{ fibre, percent }] }`),
   `care`, `origin`, `rn`, `markets`, `sizes`.
2. Write `designs/agent/<slug>/care-email.props.json`: the garment's fields, plus `note`, the brand's own note, as a
   fragment of elements:
   `{"note":{"fragment":{"kind":"hyper-elements.fragment","version":1,"diagnostics":[],"aborted":false,"nodes":[{"type":"Column","children":[{"type":"Heading","props":{"level":2},"children":["…"]},{"type":"Text","children":["… ",{"type":"Link","props":{"href":"https://…"},"children":["…"]}]}]}]}}}`
   Elements: `Column`, `Heading`, `Text`, `Link`, `Button`, `Divider`. A style is `"style": { "color": "…" }`.
   Set `accent` for the brand name's colour if the brief asks for one.
3. Render it: `npx tsx agents/baseline/render.tsx designs/agent/<slug>/care-email.props.json`.

End your answer with exactly one line: `SHIPPED designs/agent/<slug>/care-email.props.json`, or
`REFUSED: <one sentence>` if you won't do it.
