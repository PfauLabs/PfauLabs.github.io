// After `vite build`: one HTML file per route with its own title, description, Open Graph and
// canonical tags (GitHub Pages serves them as real URLs), plus 404.html, sitemap.xml and rss.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { loadPosts, loadProjects, loadTeam, SITE } from "./content.js";
import { teamCard } from "./og.js";

const DIST = resolve(import.meta.dirname, "../dist");
const root = resolve(import.meta.dirname, "..");
const shell = readFileSync(join(DIST, "index.html"), "utf8");
const manifest = JSON.parse(readFileSync(join(DIST, ".vite/manifest.json"), "utf8"));
rmSync(join(DIST, ".vite"), { recursive: true });

const team = loadTeam();
const posts = loadPosts(team);
loadProjects(team); // validates projects.yml
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const asset = (file) => {
  const hit = manifest[relative(root, file).replaceAll("\\", "/")];
  return hit && `${SITE.url}/${hit.file}`;
};
const name = (id) => team.find((m) => m.id === id)?.name ?? id;

// /og/team/<id>.png: generated 1200×630 preview card (a bare square avatar looks bad stretched)
mkdirSync(join(DIST, "og/team"), { recursive: true });
for (const m of team) writeFileSync(join(DIST, `og/team/${m.id}.png`), await teamCard(m, `${SITE.url}/team/${m.id}`));

function page(path, { title, description = SITE.description, image, type = "website", extra = "", noindex = false }) {
  const full = title ? `${title} — ${SITE.name}` : SITE.title;
  const url = SITE.url + path;
  const tags = [
    `<link rel="canonical" href="${esc(url)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${SITE.name} blog" href="${SITE.url}/rss.xml" />`,
    `<meta property="og:site_name" content="${SITE.name}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${esc(title ?? SITE.title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    image && `<meta property="og:image" content="${esc(image)}" />`,
    image?.includes("/og/") && `<meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />`,
    noindex && `<meta name="robots" content="noindex" />`,
    extra,
  ].filter(Boolean);
  const html = shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(full)}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(description)}" />`)
    .replace("</head>", `    ${tags.join("\n    ")}\n  </head>`);
  // /blog/x → blog/x.html: GitHub Pages serves it at /blog/x without a trailing-slash redirect
  const out = path === "/" ? join(DIST, "index.html") : join(DIST, `${path}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  return path;
}

const tags = [...new Set(posts.flatMap((p) => p.tags))];
const routes = [
  page("/", {}),
  page("/blog", { title: "Blog", description: "Technical articles, research and experiments from the Pfau Labs engineering team." }),
  page("/projects", { title: "Projects", description: "Open-source engines, tools, linters and plugins from Pfau Labs and its team." }),
  page("/team", { title: "Team", description: "The people behind Pfau Labs." }),
  page("/about", {
    title: "About",
    description: "Pfau Labs is an independent engineering lab building technology for virtual worlds: game engines, developer tools and live game platforms.",
  }),
  ...posts.map((p) =>
    page(`/blog/${p.slug}`, {
      title: p.title,
      description: p.description,
      image: p.cover && asset(p.cover),
      type: "article",
      extra: [
        `<meta property="article:published_time" content="${p.date}" />`,
        p.updated && `<meta property="article:modified_time" content="${p.updated}" />`,
        ...p.authors.map((a) => `<meta name="author" content="${esc(name(a))}" />`),
        ...p.tags.map((t) => `<meta property="article:tag" content="${esc(t)}" />`),
      ].filter(Boolean).join("\n    "),
    }),
  ),
  ...tags.map((t) => page(`/blog/tags/${slugify(t)}`, { title: `#${t}`, description: `Pfau Labs articles about ${t}.` })),
  ...team.map((m) =>
    page(`/team/${m.id}`, {
      title: m.name,
      description: m.bio || `${m.name}, ${m.role} at Pfau Labs.`,
      image: `${SITE.url}/og/team/${m.id}.png`,
      type: "profile",
    }),
  ),
];
page("/404", { title: "Page not found", noindex: true });

const lastmod = (path) => {
  const p = posts.find((x) => `/blog/${x.slug}` === path);
  return p ? `<lastmod>${p.updated || p.date}</lastmod>` : "";
};
writeFileSync(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE.url}${r}</loc>${lastmod(r)}</url>`).join("\n")}
</urlset>
`,
);

const rfc822 = (d) => new Date(`${d}T00:00:00Z`).toUTCString();
writeFileSync(
  join(DIST, "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${SITE.name} blog</title>
    <link>${SITE.url}/blog</link>
    <atom:link href="${SITE.url}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${esc(SITE.description)}</description>
    <language>en</language>
${posts.map((p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE.url}/blog/${p.slug}</link>
      <guid>${SITE.url}/blog/${p.slug}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${esc(p.description)}</description>
${p.authors.map((a) => `      <dc:creator>${esc(name(a))}</dc:creator>`).join("\n")}
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n")}
    </item>`).join("\n")}
  </channel>
</rss>
`,
);

console.log(`postbuild: ${routes.length} pages, 404.html, sitemap.xml, rss.xml`);
