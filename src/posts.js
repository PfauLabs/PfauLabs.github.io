import { marked } from "marked";

// Every src/posts/*.md is a post. Front matter: title, date, author, excerpt, tags: [a, b]
const files = import.meta.glob("./posts/*.md", { eager: true, query: "?raw", import: "default" });

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function parse(path, raw) {
  raw = raw.replace(/\r\n?/g, "\n"); // CRLF checkouts on Windows
  const [, head = "", body = raw] = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
  const meta = {};
  for (const line of head.split("\n")) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    const key = line.slice(0, i).trim();
    const val = line.slice(i + 1).trim();
    meta[key] = val.startsWith("[")
      ? val.slice(1, -1).split(",").map((t) => t.trim()).filter(Boolean)
      : val;
  }
  return {
    slug: path.split("/").pop().replace(/\.md$/, ""),
    title: meta.title ?? "Untitled",
    date: meta.date ?? "",
    author: meta.author ?? "",
    excerpt: meta.excerpt ?? "",
    tags: meta.tags ?? [],
    body,
    html: marked.parse(body),
  };
}

export const posts = Object.entries(files)
  .map(([path, raw]) => parse(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date));

// All tags with how often they're set and how often they're only mentioned in the text
export const tags = [...new Set(posts.flatMap((p) => p.tags))]
  .sort((a, b) => a.localeCompare(b))
  .map((name) => ({ name, slug: slugify(name), ...usage(name) }));

export function usage(name) {
  const tagged = posts.filter((p) => p.tags.includes(name));
  // ponytail: plain substring search — switch to word boundaries if short tags give false hits
  const needle = name.toLowerCase();
  const mentioned = posts.filter(
    (p) => !p.tags.includes(name) && `${p.title}\n${p.body}`.toLowerCase().includes(needle),
  );
  return { tagged, mentioned };
}

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
