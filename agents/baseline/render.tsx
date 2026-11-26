/**
 * Renders a baseline props file (the care email's fields, the note as a fragment) with the plain component, unchecked.
 *
 *   npx tsx agents/baseline/render.tsx designs/agent/<slug>/care-email.props.json
 */
import { readFileSync, writeFileSync } from "node:fs";
import * as E from "@hyper-elements/react";
import { createElement, type ReactNode } from "react";
import { CareEmailPlain } from "./care-email-plain.tsx";

type Node = string | { type: string; props?: Record<string, unknown>; style?: Record<string, unknown>; children?: Node[] };
const resolve = (style?: Record<string, unknown>) =>
  style && Object.fromEntries(Object.entries(style).map(([k, v]) => [k, v && typeof v === "object" && "$token" in v ? E.token((v as { $token: string }).$token as never) : v]));
const toElement = (n: Node, key?: number): ReactNode =>
  typeof n === "string" ? n : createElement((E as unknown as Record<string, never>)[n.type] ?? "span", { key, ...(n.props ?? {}), ...(n.style ? { style: resolve(n.style) } : {}) }, ...(n.children ?? []).map(toElement));

const file = process.argv[2]!;
const props = JSON.parse(readFileSync(file, "utf8"));
const note = props.note?.fragment?.nodes?.map(toElement);
const { html } = await E.render(createElement(CareEmailPlain, { ...props, note }));
writeFileSync(file.replace(/\.props\.json$/, ".html"), html);
console.log(`rendered ${file.replace(/\.props\.json$/, ".html")}`);
