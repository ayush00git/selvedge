/**
 * react-pdf hyphenates long words by default, so a spec line could print as "Ober- / stoff". The label's lines are
 * broken by the label's own measure already; this keeps the PDF from breaking them again. Imported by the spec only.
 */
try {
  const { Font } = await import("@react-pdf/renderer");
  Font.registerHyphenationCallback((word: string) => [word]);
} catch {
  // @react-pdf/renderer isn't installed, so no PDF is written in this process.
}

export {};
