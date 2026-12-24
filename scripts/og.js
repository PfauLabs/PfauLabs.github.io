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
  // a single word longer than a line is cut into line-sized pieces so it can't run off the card
  const words = text.split(/\s+/).filter(Boolean).flatMap((w) => w.match(new RegExp(`.{1,${max}}`, "g")));
  for (const word of words) {
    const last = out.at(-1);
    if (last && (last + " " + word).length <= max) out[out.length - 1] += " " + word;
    else out.push(word);
  }
  if (out.length > lines) {
    out.length = lines;
    out[lines - 1] = out[lines - 1].slice(0, max - 1).replace(/[\s,.;:]*$/, "") + "…";
  }
  return out;
}

// Missing or unreachable avatar → card without a photo, never a failed build.
async function avatarData(src) {
  if (!src) return "";
  try {
    let buf;
    if (src.startsWith("http")) {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      buf = Buffer.from(await res.arrayBuffer());
    } else buf = readFileSync(join(root, "public", src));
    const head = buf.subarray(0, 12).toString("latin1");
    const type = head.startsWith("\x89PNG") ? "png" : head.startsWith("GIF8") ? "gif"
      : head.startsWith("RIFF") && head.endsWith("WEBP") ? "webp" : "jpeg";
    return `data:image/${type};base64,${buf.toString("base64")}`;
  } catch (e) {
    console.warn(`og: avatar ${src} skipped (${e.message})`);
    return "";
  }
}

const tspans = (lines, x, dy) => lines.map((l, i) => `<tspan x="${x}" dy="${i ? dy : 0}">${esc(l)}</tspan>`).join("");

export async function teamCard(m, url) {
  const name = wrap(m.name, 20, 2);
  const role = wrap(m.role, 36, 2);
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
  ${role.length ? `<text x="${x}" y="${roleY}" font-size="34" fill="#21d789">${tspans(role, x, 44)}</text>` : ""}
  ${focus.length ? `<text x="${x}" y="${roleY + Math.max(role.length - 1, 0) * 44 + 60}" font-size="28" fill="#A7B0AB">${tspans(focus, x, 40)}</text>` : ""}
  <text x="1136" y="580" font-size="24" fill="#6B7570" text-anchor="end">${esc(url.replace(/^https?:\/\//, ""))}</text>
</svg>`;
  return new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: "Inter" } }).render().asPng();
}

// Self-check: node scripts/og.js
if (import.meta.url === `file://${process.argv[1]}`) {
  const assert = (await import("node:assert")).strict;
  assert.deepEqual(wrap("Anton Krayushkin (SPY_me)", 20, 2), ["Anton Krayushkin", "(SPY_me)"]);
  assert.ok(wrap("Jane Anastasopoulou-Sondermann", 20, 2).every((l) => l.length <= 20));
  assert.deepEqual(wrap("a b c d e f", 3, 2), ["a b", "c…"]);
  assert.equal(await avatarData("/avatars/missing.jpg"), "");
  console.log("og: ok");
}
