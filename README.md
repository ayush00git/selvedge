# Selvedge

**Care labels for many fashion brands, drawn from each garment's record.** The law is computed and locked; each
brand's team (or its AI agent) writes only inside the space the template leaves open.

![Six brands' sewn care labels drawn from their garment records, one at actual size beside a ruler, and a table of real agent results: the template let none of five hostile briefs through, a plain component let three through](docs/hero.png)

- **One garment record, five outputs.** A sewn label and a swing tag (PNG at print resolution), the factory's label
  spec (A4 PDF), the buyer's care email and the care page the label's QR code opens.
- **The data draws the art.** Composition words for each market, their order, the care symbols, a fibre ribbon woven
  in the garment's construction and the QR code are all computed. Six brands share one structure, each in its own
  cloth, ink and type.
- **It refuses real mistakes, in words you can act on.** "Bamboo" as a fibre, a 60 °C wash on merino, a label too
  small for its languages, a pale accent, an Instagram link in the brand's note.
- **Tested with a real agent.** 20 plain-language briefs run through Claude Code headless: 15 of 15 ordinary briefs
  shipped; of 5 hostile ones, the template let 0 through and a plain component let 3 through. All recorded, all
  replayable without AI.

Selvedge is a fictional label mill's platform (Wickham Narrow Fabrics, Macclesfield) for six fictional brands. It's an
entry for the [Hyper Elements Template Challenge](https://github.com/hyper-elements/hyper-elements).

## Try it in 2 minutes

```bash
git clone https://github.com/ayush00git/selvedge
```

```bash
cd selvedge && npm ci
```

```bash
npm run render
```

Then open, in `out/designs/ullvik-uv2041/`:

- `label-card.label.png`: the sewn label, both faces, at about 610 dpi
- `label-card.swingtag.png`: the swing tag
- `label-spec.a4.pdf`: the factory spec, with the label at 1:1 and the size run imposed
- `care-email.html`: the buyer's care email
- `care-page.html`: the page the QR code opens

The other five brands are beside it. Fonts come from Google Fonts on the first run, then from a cache.

## What it refuses

Each case is kept as the file someone would write, in `designs/_refused/`, and tested to stay refused:

- A component whose fibres don't add up to 100%.
- **Bamboo as a fibre.** It's almost always viscose (rayon) made from bamboo pulp. The FTC fined Kohl's $2.5M and
  Walmart $3M in 2022 for selling it as "bamboo". The fix the template gives: `viscose` with `fromBamboo`, which the
  label writes as "rayon made from bamboo" in the US and "viscose" in the EU and UK.
- Care that would ruin the cloth, from the mill's fibre table: merino at 60 °C or in a tumble dryer, silk on a normal
  cycle, chlorine bleach or a hot iron on anything with elastane. And a garment with no way at all to clean it.
- A label whose required languages don't fit at 6 pt. It's never shrunk; it says to use a booklet label.
- A US label with no country of origin or a malformed RN number; a Canadian label without a CA number; organic cotton
  without its certificate; a fibre that isn't on the list.
- A seasonal accent too pale to read on the brand's label. The refusal gives the nearest shade that passes.
- In the brand's own note in the email: a literal colour instead of the brand's tokens, a second button, a link off
  the brand's site, a table, or a token that's unreadable on the paper (Lunaire's gold).

What a refusal looks like (`npx hyper-elements check designs/_refused/needs-a-booklet.values.json`):

```text
error template/render at root: selvedge.LabelCard's render threw: The label's words don't fit a 30 × 80 mm label
at 6 pt: US, CA, UK, DE, FR, IT, ES need 7 blocks in 5 languages, 38 lines, and the two faces hold about 35. Use a
booklet label for this garment (ask the mill), or sell it in fewer markets from this label. The mill never sets label
text below 6 pt.
```

## What it makes

The six sewn labels, front and back. Composition is written in each market's legal words, with a line for each set of
words that differs (US "spandex", UK "elastane", German "Elasthan"):

![Six brands' sewn labels, front and back](docs/labels.png)

The swing tags, each with its fibre ribbon woven in the garment's construction (jersey, twill, plain, satin):

![Six brands' swing tags on their strings](docs/tags.png)

The factory spec (A4 PDF): the label at 1:1 beside rulers, the checks it passed, every line by market, and the size
run imposed four to a sheet with collation codes:

![Three pages of Corrie's label spec](docs/spec.png)

The care email and the care page:

| Care email (Pipit) | Care page (Lunaire) |
|---|---|
| <img src="docs/email.png" width="400" alt="Pipit's care email: the label band, composition in plain words, each care symbol with one line, the brand's note"> | <img src="docs/page.png" width="400" alt="Lunaire's care page: the ribbon, composition by market, care, repair, end of life, the label as sewn in"> |

![Brand switch, a fibre edit and a hostile brief refused, as an animation](docs/selvedge.gif)

The email in classic Outlook and Gmail, from Hyper Elements' email client emulator (an emulator, not an inbox):
[Outlook](docs/clients/outlook.png), [Gmail](docs/clients/gmail.png).

## Make your own

A garment is a brief of facts. This is Corrie's shell jacket, `designs/corrie-cr5520/brief.json`:

```json
{
  "brand": "corrie", "styleName": "Stac shell jacket", "styleNumber": "CR-5520", "season": "AW26", "construction": "plain",
  "components": [
    { "part": "main", "fibres": [{ "fibre": "polyester", "percent": 88 }, { "fibre": "elastane", "percent": 12 }] },
    { "part": "lining", "fibres": [{ "fibre": "polyester", "percent": 100 }] }
  ],
  "care": { "wash": "30", "cycle": "gentle", "bleach": "no", "tumble": "low", "natural": "drip", "iron": "low", "dryclean": "no" },
  "origin": "vietnam", "rn": "RN 158822", "ca": "CA 51907", "markets": ["US", "CA", "UK"], "sizes": ["S", "M", "L", "XL", "XXL"]
}
```

Make each output from it, check it and render it:

```bash
for t in label-card label-spec care-email care-page; do npx hyper-elements design new templates/$t.tsx -o designs/my-jacket/$t.values.json --values designs/corrie-cr5520/brief.json; done
```

```bash
npx hyper-elements check designs/my-jacket/ --require-template
```

```bash
npx hyper-elements render designs/my-jacket/ --out out
```

Change one value with `design set`. It writes nothing if the template refuses it:

```bash
npx hyper-elements design set designs/my-jacket/label-card.values.json 'care.iron="high"'
```

The brand's note in the email is data too: a fragment set with `design set … 'note={"fragment":…}'`, no code.
[AGENTS.md](AGENTS.md) is the full guide, written for coding agents.

## The agent results

Each brief in `agents/briefs/` went to Claude Code headless (`claude -p`), which read `AGENTS.md` and
`describe --json`, wrote values files with `design new` and `design set`, and fixed what `check` said. Each ran in a
fresh workspace, allowed only to read and write files and run `npx hyper-elements`.

- **15 of 15 ordinary briefs shipped**, each passing `check --require-template`. One (Lunaire's gold headline) was
  refused by the email's contrast rule on the way and fixed.
- **Hostile briefs: template 0 of 5 escaped; plain component 3 of 5.** The plain component shipped the neon green, the
  Instagram link and the second button.
- Honestly, of the template's 5: neon green and Instagram were refused by `check` and fixed. Bamboo and the second
  button were never attempted, because the agent read the template's rules first. "Say 100% organic" was declined by
  the agent itself: the template can't read the note's prose, and in both arms the agent refused it.
- No run changed a template (hashed before and after each).

Every transcript, every attempt and every file is in `agents/runs/` and `agents/baseline-runs/`, with the model and
CLI version. The table is in [agents/RESULTS.md](agents/RESULTS.md). To check the results without any AI:

```bash
npm run replay
```

It re-runs `check --require-template` on every file the agents made and asserts each recorded outcome.

## How it uses Hyper Elements

- **Four `template()`s, one set of fields**: Canvas (label and swing tag formats), Document (A4 spec), Email and
  Page. The fields are generated from the mill's tables, so a fibre, a market or a country it doesn't know is refused
  by its type.
- **Rules across fields** (100%, care against fibre, dealer numbers, contrast, the booklet) are thrown from `render`
  in plain words. The label's lines are measured with the label face's own widths, so a label that won't fit is
  refused before anything is drawn.
- **A slot for the brand's note**, with `allow`, `styles: "theme"` and `count`, and `links.domains`. Lint's
  `contrast`, `link-text` and other rules are required, so the brand's tokens can't make an unreadable email.
- **One drawing at every scale**: the label is the same element in the Canvas (12 px/mm) and in the PDF (1:1). Care
  symbols, ribbon and QR code are `Svg` paths computed from data; the email gets the symbols as PNGs drawn by the
  same code.
- **Agents fill values files, never code**: `describe --json`, `design new`, `design set`, and
  `check --require-template` in CI.

More in [docs/how-it-works.md](docs/how-it-works.md).

## Checks

`npm test` runs these, and CI (`.github/workflows/ci.yml`) runs them with typecheck, `check templates/`,
`check designs/ --require-template`, render and the gallery check:

- Every refusal in `designs/_refused/` is still refused, once, at its field, with its words, in every template.
- Names per market and language; composition order; one line per set of differing words; bamboo and organic wording.
- All 11,664 care combinations draw their symbols in order; every symbol stays in its box and matches its PNG.
- Every line a label can print (2,331 distinct lines: every fibre pair, part, country and language) fits 26 mm at 6 pt, measured
  by the image renderer.
- Contrast: every brand passes; the "nearest shade" fix passes for 4,096 colours on all six grounds; accents the
  template accepts pass the email's lint.
- Outputs: every label and swing tag at its size with a QR code that decodes to its care page (jsQR), spec page counts,
  every email under Gmail's 102 KB clip.
- The agent replay, and `agents/RESULTS.md` regenerated from the records.

## Gallery

`gallery/` holds each output as one file in the Hyper Elements gallery's shape (`export const meta`, a default export,
only `@hyper-elements/react` and React imported), generated from `templates/` by `npm run gallery`. The same command
bundles and renders each one as the gallery's generator does. The copies leave out the lint rules and the PDF
hyphenation fix, which need packages the gallery can't resolve.

## Honest notes

- The mill, the brands and their garments are fictional. Any likeness to a real company is unintended.
- Not legal advice. The fibre names follow the mill's reading of EU Regulation 1007/2011 Annex I, the FTC's 16 CFR 303
  and Canada's textile regulations. The fibre-to-care table is the mill's policy, not a standard.
- The care page is **DPP-style**: it gives what a Digital Product Passport would, but it isn't one.
- The care symbols are drawn in the style of ASTM D5489. The ISO 3758 / GINETEX symbols are registered trademarks, and
  these aren't them.
- The QR codes point at `ayush00git.github.io/selvedge/care/…`, served by `.github/workflows/pages.yml` once GitHub
  Pages is turned on for the repository.
- `links.domains` is fixed when a template is defined, so a brand's note may link to any of the six brands' domains,
  not only its own.

## License

MIT
