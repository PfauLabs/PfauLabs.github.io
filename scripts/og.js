// 1200×630 link-preview card for a team member (Telegram / Discord / X): avatar, name, role, focus.
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { Resvg } from "@resvg/resvg-js";

const root = resolve(import.meta.dirname, "..");
const fontFiles = ["Inter-Regular.ttf", "Inter-Bold.ttf"].map((f) => join(import.meta.dirname, "fonts", f));
const logo = `data:image/svg+xml;base64,${readFileSync(join(root, "src/assets/logo.svg")).toString("base64")}`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// ponytail: wraps by character count, not measured glyph width — fine for Latin names/roles
export function wrap(text, max, lines) {
  const out = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const last = out.at(-1);
    if (last && (last + " " + word).length <= max) out[out.length - 1] += " " + word;
    else out.push(word);
  }
  if (out.length > lines) {
    out.length = lines;
    out[lines - 1] = out[lines - 1].replace(/[\s,.;:]*$/, "") + "…";
  }
  return out;
}

async function avatarData(src) {
  if (!src) return "";
  const buf = src.startsWith("http")
    ? Buffer.from(await (await fetch(src)).arrayBuffer())
    : readFileSync(join(root, "public", src));
  const type = buf[0] === 0x89 ? "png" : "jpeg";
  return `data:image/${type};base64,${buf.toString("base64")}`;
}

const tspans = (lines, x, dy) => lines.map((l, i) => `<tspan x="${x}" dy="${i ? dy : 0}">${esc(l)}</tspan>`).join("");

export async function teamCard(m, url) {
  const name = wrap(m.name, 20, 2);
  const focus = wrap(m.focus, 44, 3);
  const avatar = await avatarData(m.avatar);
  const x = 470;
  const nameY = 250 - (name.length - 1) * 34;
  const roleY = nameY + (name.length - 1) * 68 + 70;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Inter">
  <defs>
    <radialGradient id="glow" cx="0.2" cy="0.55" r="0.7"><stop offset="0" stop-color="#21d789" stop-opacity="0.22"/><stop offset="1" stop-color="#21d789" stop-opacity="0"/></radialGradient>
    <clipPath id="c"><circle cx="250" cy="330" r="160"/></clipPath>
  </defs>
  <rect width="1200" height="630" fill="#000"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect y="618" width="1200" height="12" fill="#21d789"/>
  <image href="${logo}" x="64" y="48" width="178" height="50"/>
  ${avatar ? `<image href="${avatar}" x="90" y="170" width="320" height="320" clip-path="url(#c)" preserveAspectRatio="xMidYMid slice"/>` : ""}
  <circle cx="250" cy="330" r="162" fill="none" stroke="#21d789" stroke-width="4"/>
  <text x="${x}" y="${nameY}" font-size="60" font-weight="700" fill="#F4F7F5">${tspans(name, x, 68)}</text>
  ${m.role ? `<text x="${x}" y="${roleY}" font-size="34" fill="#21d789">${esc(m.role)}</text>` : ""}
  ${focus.length ? `<text x="${x}" y="${roleY + 60}" font-size="28" fill="#A7B0AB">${tspans(focus, x, 40)}</text>` : ""}
  <text x="1136" y="580" font-size="24" fill="#6B7570" text-anchor="end">${esc(url.replace(/^https?:\/\//, ""))}</text>
</svg>`;
  return new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: "Inter" } }).render().asPng();
}
