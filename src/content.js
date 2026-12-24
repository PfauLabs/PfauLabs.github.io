// Client side of the content system: data comes from scripts/content.js via the virtual module
import { categories, posts, projects, team } from "virtual:content";

export { categories, posts, projects, team };

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const member = (id) => team.find((m) => m.id === id);
export const postsBy = (id) => posts.filter((p) => p.authors.includes(id));
export const projectsOf = (id) => projects.filter((p) => p.members.includes(id));
export const authorsUsed = team.filter((m) => postsBy(m.id).length);
export const project = (key) => projects.find((p) => p.key === key.toLowerCase());

// /about "Lab in numbers": lab projects only (members' own repos excluded), from build-time GitHub data.
// A figure that has no data (e.g. github.json never fetched) comes out 0 and is hidden by the page.
const lab = projects.filter((p) => p.org);
export const labStats = {
  projects: lab.length,
  members: team.length,
  stars: lab.reduce((n, p) => n + p.stars, 0),
  languages: new Set(lab.map((p) => p.language).filter(Boolean)).size,
};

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
