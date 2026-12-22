// Client side of the content system: data comes from scripts/content.js via the virtual module
import { posts, projects, team } from "virtual:content";

export { posts, projects, team };

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const member = (id) => team.find((m) => m.id === id);
export const postsBy = (id) => posts.filter((p) => p.authors.includes(id));
export const projectsOf = (id) => projects.filter((p) => p.members.includes(id));
export const authorsUsed = team.filter((m) => postsBy(m.id).length);

// All tags with how often they're set and how often they're only mentioned in the text
export const tags = [...new Set(posts.flatMap((p) => p.tags))]
  .sort((a, b) => a.localeCompare(b))
  .map((name) => ({ name, slug: slugify(name), ...usage(name) }));

export function usage(name) {
  const tagged = posts.filter((p) => p.tags.includes(name));
  // ponytail: plain substring search — switch to word boundaries if short tags give false hits
  const needle = name.toLowerCase();
  const mentioned = posts.filter(
    (p) => !p.tags.includes(name) && `${p.title}\n${p.text}`.toLowerCase().includes(needle),
  );
  return { tagged, mentioned };
}

export const fmtDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
