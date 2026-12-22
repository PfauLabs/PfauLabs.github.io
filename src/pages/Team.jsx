import { Link, useParams } from "react-router-dom";
import Avatar from "../components/Avatar.jsx";
import { useMeta } from "../components/Meta.jsx";
import PostCard from "../components/PostCard.jsx";
import { ProjectGrid } from "../components/ProjectCard.jsx";
import { member, postsBy, projectsOf, team } from "../content.js";
import NotFound from "./NotFound.jsx";

export const TeamGrid = () => (
  <div className="row g-4">
    {team.map((m) => (
      <div className="col-sm-6 col-lg-4" key={m.id}>
        <div className="person h-100 position-relative">
          <Avatar m={m} />
          <h3 className="h5 fw-bold mb-0 mt-3">
            <Link className="stretched-link-title stretched-link" to={`/team/${m.id}`}>{m.name}</Link>
          </h3>
          <p className="text-primary mb-2">{m.role}</p>
          <p className="text-secondary small mb-0">{m.focus}</p>
        </div>
      </div>
    ))}
  </div>
);

export function Team() {
  useMeta("Team", "The people behind Pfau Labs.");
  return (
    <div className="container page">
      <h1 className="display-4 fw-bold">Team</h1>
      <p className="lead text-secondary mb-5">Who works on what.</p>
      <TeamGrid />
    </div>
  );
}

export function Member() {
  const m = member(useParams().id);
  useMeta(m?.name, m && (m.bio || `${m.name}, ${m.role} at Pfau Labs.`));
  if (!m) return <NotFound />;
  const posts = postsBy(m.id);
  const projects = projectsOf(m.id);
  const links = [...(m.github ? [{ label: "GitHub", url: `https://github.com/${m.github}` }] : []), ...m.links];
  return (
    <div className="container page">
      <Link to="/team" className="link-arrow">← Team</Link>
      <div className="d-flex flex-column flex-md-row gap-4 align-items-md-center mt-4">
        <Avatar m={m} size={120} />
        <div>
          <h1 className="display-5 fw-bold mb-1">{m.name}</h1>
          <p className="text-primary mb-1">{m.role}</p>
          {m.focus && <p className="text-secondary mb-2">{m.focus}</p>}
          <div className="d-flex flex-wrap gap-3">
            {links.map((l) => (
              <a key={l.url} className="link-arrow" href={l.url} target="_blank" rel="noopener me">{l.label} ↗</a>
            ))}
          </div>
        </div>
      </div>
      {m.bio && <p className="lead col-lg-8 mt-4 bio">{m.bio}</p>}

      {posts.length > 0 && (
        <section className="mt-5">
          <h2 className="h4 fw-bold mb-4">Articles</h2>
          <div className="row g-4">
            {posts.map((p) => (
              <div className="col-md-6 col-lg-4" key={p.slug}><PostCard post={p} /></div>
            ))}
          </div>
        </section>
      )}
      {projects.length > 0 && (
        <section className="mt-5">
          <h2 className="h4 fw-bold mb-4">Projects</h2>
          <ProjectGrid items={projects} />
        </section>
      )}
    </div>
  );
}
