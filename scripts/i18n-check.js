// Fails if any t("…") in src/ has no ru or ja translation (missing ones would silently show English)
import { readdirSync, readFileSync } from "node:fs";
import { DICT } from "../src/i18n-dict.js";
import { CATEGORIES } from "./content.js";

const files = readdirSync("src", { recursive: true }).filter((f) => /\.jsx?$/.test(f) && !f.startsWith("content/") && !f.startsWith("i18n"));
const used = new Set(CATEGORIES); // shown via t(p.category)
for (const f of files) {
  const src = readFileSync(`src/${f}`, "utf8");
  for (const [, s] of src.matchAll(/\bt\(\s*"((?:[^"\\]|\\.)*)"/g)) used.add(JSON.parse(`"${s}"`));
  // labels passed as data: nav entries and About values
  for (const [, s] of src.matchAll(/\["(?:\/[^"]*)", "([^"]+)"\]/g)) used.add(s);
  for (const [, a, b] of src.matchAll(/^\s*\["([^"/][^"]*)", "([^"]+)"\],?$/gm)) used.add(a).add(b);
}
const missing = Object.keys(DICT).flatMap((l) => [...used].filter((s) => !(s in DICT[l])).map((s) => `${l}: ${s}`));
if (missing.length) {
  console.error(`i18n: missing translations\n  ${missing.join("\n  ")}`);
  process.exit(1);
}
console.log(`i18n: ok (${used.size} strings)`);
