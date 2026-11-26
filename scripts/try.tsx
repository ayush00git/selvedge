// scratch: render a template's example in a format to a PNG
import { writeFileSync } from "node:fs";
import { renderImage } from "@hyper-elements/react/image";
import { formatDiagnostics } from "@hyper-elements/react";
import { fontFiles } from "./fonts.ts";
const [mod, format, out, valuesPath] = process.argv.slice(2);
const T = (await import(mod!)).default;
const values = valuesPath ? JSON.parse((await import("node:fs")).readFileSync(valuesPath, "utf8")).values ?? JSON.parse((await import("node:fs")).readFileSync(valuesPath, "utf8")) : T.example;
const checked = T.check(values, { format });
if (!checked.valid) { console.log(formatDiagnostics(checked.diagnostics)); process.exit(1); }
const snap = checked.snapshots[format!];
const { image, diagnostics } = await renderImage(snap, { fonts: await fontFiles(), scale: 1 });
writeFileSync(out!, image);
console.log(formatDiagnostics(diagnostics));
