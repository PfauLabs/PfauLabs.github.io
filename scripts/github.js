// Refreshes src/content/github.json with public data for every repo on the site
// (projects.yml + members' repos). Runs in CI before the build; GITHUB_TOKEN is optional
// (raises the rate limit) and never reaches the client. A repo that fails to load keeps
// its last cached data, so a GitHub outage never breaks or empties the site.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { GITHUB_CACHE, loadTeam, projectRepos } from "./content.js";

const team = loadTeam();
const repos = [...new Set([...projectRepos(team).map((p) => p.repo), ...team.flatMap((m) => m.repos)].filter(Boolean))];
const cache = existsSync(GITHUB_CACHE) ? JSON.parse(readFileSync(GITHUB_CACHE, "utf8")) : {};
const headers = { Accept: "application/vnd.github+json", "User-Agent": "pfaulabs-site" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

let failed = 0;
await Promise.all(
  repos.map(async (repo) => {
    try {
      const res = await fetch(`https://api.github.com/repos/${repo}`, { headers, signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const r = await res.json();
      cache[repo.toLowerCase()] = {
        name: r.name,
        fullName: r.full_name,
        description: r.description ?? "",
        homepage: r.homepage || "",
        url: r.html_url,
        language: r.language ?? "",
        stars: r.stargazers_count,
        forks: r.forks_count,
        pushedAt: r.pushed_at,
        topics: r.topics ?? [],
        fetchedAt: new Date().toISOString(),
      };
    } catch (e) {
      failed++;
      console.warn(`github: ${repo} — ${e.message}${cache[repo.toLowerCase()] ? " (keeping cached data)" : ""}`);
    }
  }),
);

const sorted = Object.fromEntries(Object.entries(cache).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(GITHUB_CACHE, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`github: ${repos.length - failed}/${repos.length} repos refreshed`);
