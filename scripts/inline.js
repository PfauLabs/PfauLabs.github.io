// Turns dist/index.html into one self-contained file: dist/pfau-labs.html (opens from disk, no server)
import { readFileSync, writeFileSync } from "node:fs";

const read = (p) => readFileSync(`dist${p}`, "utf8");
const html = read("/index.html")
  .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, (_, src) =>
    `<script type="module">${read(src).replaceAll("</script", "<\\/script")}</script>`)
  .replace(/<link rel="icon" href="([^"]+)"/, (_, href) =>
    `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(read(href))}"`)
  .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g, (_, href) => `<style>${read(href)}</style>`);

if (/(src|href)="\/assets\//.test(html)) throw new Error("Something was left un-inlined");
writeFileSync("dist/pfau-labs.html", html);
console.log(`dist/pfau-labs.html — ${(html.length / 1024).toFixed(0)} KB`);
