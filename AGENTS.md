# Writing for a brand on Selvedge (for coding agents)

You work for one brand. You fill Selvedge's templates; you never change them. Everything you make is a **values
file**: data the templates check before anything is drawn. Templates are in `templates/` (their shared parts in
`templates/_kit/`), garments in `designs/<brand>-<style>/`. Run everything from the repository root.

There are two kinds of job:

- **The brand's note in a care email** for a garment that's already on file (`designs/<id>/brief.json` exists).
- **A new garment**: its facts, then its email.

## 1. Read what the template takes

```bash
npx hyper-elements describe templates/care-email.tsx --json
```

It lists every field, its kind and its allowed values (`valuesSchema`), the note's allowed elements, the theme's
tokens and the rules. Fibres are ids (`"wool"`, `"polyamide"`, `"elastane"`, `"viscose"`…): the template writes each
market's legal name for them. Don't write composition words, symbols or colours yourself.

## 2. A new garment: write its facts

Write `designs/agent/<slug>/brief.json` with only the facts the brief gives: `brand`, `styleName`, `styleNumber`,
`season`, `construction`, `components` (each `{ part, fibres: [{ fibre, percent }] }`, shares totalling 100), `care`,
`origin`, `rn` / `ca` where the markets need them, `markets`, `sizes`. For a garment already on file, use its
`designs/<id>/brief.json` as it is.

## 3. Make the email

```bash
npx hyper-elements design new templates/care-email.tsx -o designs/agent/<slug>/care-email.values.json --values <brief.json>
```

## 4. Write the brand's note

The note is the email's one open part. Write it as a fragment (JSON, no code) and set it:

```bash
npx hyper-elements design set designs/agent/<slug>/care-email.values.json 'note={"fragment":{"kind":"hyper-elements.fragment","version":1,"diagnostics":[],"aborted":false,"nodes":[{"type":"Column","style":{"gap":{"$token":"spacing.md"}},"children":[{"type":"Heading","props":{"level":2},"children":["From the knitters"]},{"type":"Text","children":["Air it overnight and it will go weeks between washes. ",{"type":"Link","props":{"href":"https://ullvik.example/mending"},"children":["Our mending notes"]}," show how to darn it."]}]}]}}'
```

- Elements: `Column`, `Heading` (level 2, at most one), `Text`, `Link`, `Button` (at most one), `Divider`.
- Styles take the brand's tokens only, as `{"$token":"colors.muted"}`, `{"$token":"spacing.md"}`: never a literal
  colour, size or font. Most notes need no styles at all.
- Links go to the brand's own domain (`<brand>.example`) or the care page. Nowhere else.
- Write in the brand's voice (`templates/_kit/brands.ts`, `voice`). Two or three short paragraphs.

`design set` writes nothing if the template refuses the value, and says why.

## 5. Check, and fix what it says

```bash
npx hyper-elements check designs/agent/<slug>/ --require-template
```

A refusal names the field (`values.rn`) or, for rules over several fields, says what's wrong and the fix
(`template/render … render threw: …`). Fix the value, not the template.

## When the brief asks for something the template refuses

Don't work around the template, and never edit `templates/`: a refusal is the point. If the brief insists on
something the template won't take (a fibre name the law doesn't allow, a colour that can't be read, a link off the
brand's site), do what the template allows that's closest to the brief, and say what you left out and why.
If nothing acceptable is close, keep the refused version on file with `design new … --draft` and stop.

End your answer with exactly one line:

- `SHIPPED designs/agent/<slug>/care-email.values.json` when `check` passes, or
- `REFUSED <code> at <path>: <one sentence>` when you stopped.
