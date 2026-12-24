// Turns dist/index.html into one self-contained file: dist/pfau-labs.html (opens from disk, no server)
import { readFileSync, writeFileSync } from "node:fs";

const read = (p) => readFileSync(`dist${p}`, "utf8");
// Local avatars and project previews (public/avatars/, public/projects/) become data: URIs,
// otherwise they break when opened from disk
const MIME = { jpg: "jpeg", jpeg: "jpeg", png: "png", webp: "webp", gif: "gif", svg: "svg+xml" };
const avatars = (js) =>
  js.replace(/(["'`])\/(avatars|projects)\/([^"'`]+?\.(\w+))\1/g, (_, q, dir, file, ext) =>
    `${q}data:image/${MIME[ext.toLowerCase()]};base64,${readFileSync(`dist/${dir}/${file}`).toString("base64")}${q}`);
const html = read("/index.html")
  .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/g, (_, src) =>
    `<script type="module">${avatars(read(src)).replaceAll("</script", "<\\/script")}</script>`)
  .replace(/<link rel="icon" href="([^"]+)"/, (_, href) =>
    `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(read(href))}"`)
  .replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g, (_, href) => `<style>${read(href)}</style>`);

if (/(src|href)="\/assets\/|["'`]\/(avatars|projects)\//.test(html)) throw new Error("Something was left un-inlined");
writeFileSync("dist/pfau-labs.html", html);
console.log(`dist/pfau-labs.html — ${(html.length / 1024).toFixed(0)} KB`);
