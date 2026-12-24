// Reads and validates everything in src/content. Used by the Vite plugin (virtual:content),
// scripts/postbuild.js (SEO pages, sitemap, RSS) and scripts/github.js. Bad metadata fails the build.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { parse as parseYaml } from "yaml";

export const SITE = {
  url: "https://pfaulabs.io",
  name: "Pfau Labs",
  title: "Pfau Labs — Engineered for imagination",
  description:
    "Pfau Labs is an independent engineering lab building simulation engines, creative tools, and interactive virtual worlds.",
};

export const ROOT = resolve(import.meta.dirname, "../src/content");
export const GITHUB_CACHE = join(ROOT, "github.json");

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REPO = /^[\w.-]+\/[\w.-]+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const STATUSES = ["published", "draft"];
export const CATEGORIES = ["Minecraft", "Developer Tools", "Libraries", "Applications", "Games"];
const LANG_KEYS = ["en", "ru", "ja"];
const PUBLIC = resolve(import.meta.dirname, "../public");

const isDate = (d) => DATE.test(d) && !Number.isNaN(Date.parse(d));
const list = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const yaml = (file) => parseYaml(readFileSync(file, "utf8").replace(/\r\n?/g, "\n")) ?? {};

function validator(file) {
  const errors = [];
  const ok = (cond, msg) => cond || errors.push(`${relative(ROOT, file)}: ${msg}`);
  return { ok, errors };
}

function fail(errors) {
  if (errors.length) throw new Error(`Invalid content:\n  ${errors.join("\n  ")}`);
}

// ---------- Team: src/content/team/<id>.yml, the file name is the profile URL ----------
export function loadTeam() {
  const dir = join(ROOT, "team");
  const errors = [];
  const team = readdirSync(dir)
    .filter((f) => f.endsWith(".yml"))
    .sort()
    .map((f) => {
      const file = join(dir, f);
      const id = f.slice(0, -4);
      const m = yaml(file);
      const v = validator(file);
      v.ok(SLUG.test(id), "file name must be kebab-case (it becomes /team/<name>)");
      v.ok(typeof m.name === "string" && m.name.trim(), "name is required");
      v.ok(!m.github || /^[\w-]+$/.test(m.github), "github must be a bare username");
      v.ok(list(m.repos).every((r) => REPO.test(r)), "repos must be a list of owner/name");
      v.ok(list(m.links).every((l) => l?.label && /^https?:\/\//.test(l?.url)), "links must be a list of {label, url}");
      errors.push(...v.errors);
      return {
        id,
        name: m.name,
        role: m.role ?? "",
        focus: m.focus ?? "",
        bio: m.bio ?? "",
        github: m.github ?? "",
        avatar: m.avatar ?? (m.github ? `https://github.com/${m.github}.png?size=256` : ""),
        links: list(m.links),
        repos: list(m.repos),
      };
    });
  fail(errors);
  return team;
}

// ---------- Posts: src/content/posts/<dir>/index.mdx (or index.md) ----------
export function loadPosts(team, { drafts = false } = {}) {
  const dir = join(ROOT, "posts");
  const ids = new Set(team.map((m) => m.id));
  const errors = [];
  const seen = new Map();
  const posts = [];

  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    const file = ["index.mdx", "index.md"].map((f) => join(dir, d.name, f)).find(existsSync);
    if (!file) {
      errors.push(`posts/${d.name}: no index.mdx or index.md`);
      continue;
    }
    const raw = readFileSync(file, "utf8").replace(/\r\n?/g, "\n");
    const head = raw.match(/^---\n([\s\S]*?)\n---\n?/);
    const v = validator(file);
    if (!v.ok(head, "missing front matter (--- block at the top)")) {
      errors.push(...v.errors);
      continue;
    }
    let m;
    try {
      m = parseYaml(head[1]) ?? {};
    } catch (e) {
      errors.push(`${relative(ROOT, file)}: front matter is not valid YAML — ${e.message.split("\n")[0]}`);
      continue;
    }
    const slug = m.slug ?? d.name;
    const authors = list(m.authors ?? m.author);
    const tags = list(m.tags);
    const date = String(m.date ?? "");
    const updated = m.updated == null ? "" : String(m.updated);

    v.ok(typeof m.title === "string" && m.title.trim(), "title is required");
    v.ok(typeof m.description === "string" && m.description.trim(), "description is required");
    v.ok(authors.length, "authors is required");
    for (const a of authors) v.ok(ids.has(a), `unknown author "${a}" — add src/content/team/${a}.yml`);
    v.ok(isDate(date), "date must be YYYY-MM-DD");
    v.ok(!updated || (isDate(updated) && updated >= date), "updated must be YYYY-MM-DD, not before date");
    v.ok(tags.every((t) => typeof t === "string" && t.trim()), "tags must be a list of strings");
    v.ok(STATUSES.includes(m.status), `status must be one of: ${STATUSES.join(", ")}`);
    v.ok(SLUG.test(slug), `slug "${slug}" must be kebab-case`);
    v.ok(!seen.has(slug), `slug "${slug}" is already used by posts/${seen.get(slug)}`);
    const cover = m.cover ? resolve(dirname(file), m.cover) : null;
    v.ok(!cover || existsSync(cover), `cover ${m.cover} not found`);
    seen.set(slug, d.name);
    errors.push(...v.errors);

    if (m.status === "draft" && !drafts) continue;
    const text = plainText(raw.slice(head[0].length));
    posts.push({
      slug,
      file,
      title: m.title,
      description: m.description,
      authors,
      date,
      updated,
      tags,
      draft: m.status === "draft",
      cover,
      // ponytail: flat 200 wpm; weigh code/figures separately if estimates feel off
      readingTime: Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200)),
      text,
    });
  }
  fail(errors);
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

// Rough markdown/MDX → text, for search and reading time
const plainText = (s) =>
  s
    .replace(/^(import|export) .*$/gm, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|$\\{}-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// ---------- Projects: src/content/projects.yml + repos listed by members, one entry per repo ----------
export function projectRepos(team) {
  const file = join(ROOT, "projects.yml");
  const items = list(yaml(file));
  const v = validator(file);
  const seen = new Set();
  const ids = new Set(team.map((m) => m.id));
  items.forEach((p, i) => {
    const at = `entry ${i + 1}`;
    v.ok(p?.repo || p?.name, `${at}: needs repo or name`);
    v.ok(!p?.repo || REPO.test(p.repo), `${at}: repo must be owner/name`);
    v.ok(!p?.url || /^https?:\/\//.test(p.url), `${at}: url must be http(s)`);
    for (const id of list(p?.members)) v.ok(ids.has(id), `${at}: unknown member "${id}"`);
    v.ok(!p?.category || CATEGORIES.includes(p.category), `${at}: category must be one of: ${CATEGORIES.join(", ")}`);
    v.ok(list(p?.tech).length <= 3 && list(p?.tech).every((t) => typeof t === "string"), `${at}: tech is up to 3 strings`);
    v.ok(p?.previewFit == null || p.previewFit === "contain", `${at}: previewFit can only be contain`);
    v.ok(p?.featured == null || typeof p.featured === "boolean", `${at}: featured must be true or false`);
    const d = p?.description;
    v.ok(
      d == null || typeof d === "string" || (typeof d === "object" && typeof d.en === "string" && Object.keys(d).every((k) => LANG_KEYS.includes(k))),
      `${at}: description is a string or { en, ru, ja }`,
    );
    v.ok(
      !p?.preview || /^https?:\/\//.test(p.preview) || (p.preview.startsWith("/") && existsSync(join(PUBLIC, p.preview))),
      `${at}: preview ${p?.preview} must be a URL or a file in public/ (e.g. /projects/x.png)`,
    );
    const key = (p?.repo ?? p?.name ?? "").toLowerCase();
    v.ok(!seen.has(key), `${at}: ${p?.repo ?? p?.name} is listed twice`);
    seen.add(key);
  });
  fail(v.errors);
  return items;
}

export function loadProjects(team) {
  const github = existsSync(GITHUB_CACHE) ? JSON.parse(readFileSync(GITHUB_CACHE, "utf8")) : {};
  const byKey = new Map();
  for (const p of projectRepos(team)) {
    byKey.set((p.repo ?? p.name).toLowerCase(), { ...p, members: list(p.members) });
  }
  // Members' own repos join the catalog; a repo already listed is merged, not duplicated
  for (const m of team) {
    for (const repo of m.repos) {
      const key = repo.toLowerCase();
      const p = byKey.get(key) ?? byKey.set(key, { repo, members: [] }).get(key);
      if (!p.members.includes(m.id)) p.members.push(m.id);
    }
  }
  return [...byKey.values()].map((p) => {
    const gh = p.repo ? github[p.repo.toLowerCase()] : null;
    // Manual text wins over GitHub; a language without its own translation falls back to English
    const manual = typeof p.description === "string" ? { en: p.description } : (p.description ?? {});
    const en = manual.en ?? gh?.description ?? "";
    return {
      key: (p.repo ?? p.name).toLowerCase(),
      name: p.name ?? gh?.name ?? p.repo.split("/")[1],
      repo: p.repo ?? "",
      description: { en, ru: manual.ru ?? en, ja: manual.ja ?? en },
      category: p.category ?? "",
      tech: p.tech ? list(p.tech) : gh?.language ? [gh.language] : [],
      preview: p.preview ?? "",
      previewFit: p.previewFit ?? "",
      featured: Boolean(p.featured),
      url: p.url ?? gh?.homepage ?? "",
      repoUrl: gh?.url ?? (p.repo ? `https://github.com/${p.repo}` : ""),
      members: p.members,
      // Lab projects (PfauLabs repos and repo-less ones) vs members' own repos ("From the team").
      // projects.yml may carry overrides for either kind.
      org: !p.repo || p.repo.split("/")[0].toLowerCase() === "pfaulabs",
      stars: gh?.stars ?? 0,
      language: gh?.language ?? "",
    };
  });
}

// ---------- Vite plugin: import { posts, team, projects } from "virtual:content" ----------
export function contentPlugin() {
  const ID = "\0virtual:content";
  let drafts = false;
  return {
    name: "pfau-content",
    configResolved(config) {
      // Drafts show up in `npm run dev` (or DRAFTS=1); production builds never bundle them
      drafts = config.command === "serve" || process.env.DRAFTS === "1";
    },
    resolveId: (id) => (id === "virtual:content" ? ID : undefined),
    load(id) {
      if (id !== ID) return;
      const team = loadTeam();
      const posts = loadPosts(team, { drafts });
      const projects = loadProjects(team);
      const imports = [];
      const meta = posts.map(({ file, cover, ...p }, i) => {
        if (cover) imports.push(`import cover${i} from ${JSON.stringify(cover)};`);
        return `{...${JSON.stringify(p)}, cover: ${cover ? `cover${i}` : "null"}, load: () => import(${JSON.stringify(file)})}`;
      });
      return [
        ...imports,
        `export const posts = [${meta.join(",\n")}];`,
        `export const team = ${JSON.stringify(team)};`,
        `export const projects = ${JSON.stringify(projects)};`,
        `export const categories = ${JSON.stringify(CATEGORIES)};`,
      ].join("\n");
    },
    configureServer(server) {
      server.watcher.add(ROOT);
      server.watcher.on("all", (_, file) => {
        if (!file.startsWith(ROOT)) return;
        const mod = server.moduleGraph.getModuleById(ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}
