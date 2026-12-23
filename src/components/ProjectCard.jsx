import { Link } from "react-router-dom";
import { member } from "../content.js";
import { useT } from "../i18n.jsx";

export default function ProjectCard({ p }) {
  const s = p.stats;
  const { t, date } = useT();
  return (
    <article className="project-card h-100">
      <div className="d-flex justify-content-between align-items-start gap-2">
        <h3 className="h5 fw-bold mb-1">
          <a className="stretched-link-title" href={p.url || p.repoUrl} target="_blank" rel="noopener">{p.name}</a>
        </h3>
        {s && (
          <span className="small text-secondary text-nowrap" title={t("{stars} stars, {forks} forks", { stars: s.stars, forks: s.forks })}>
            ★ {s.stars} · ⑂ {s.forks}
          </span>
        )}
      </div>
      {p.repo && <p className="small text-secondary font-monospace mb-2">{p.repo}</p>}
      <p className="text-secondary flex-grow-1">{p.description}</p>
      {s?.topics.length > 0 && (
        <div className="d-flex flex-wrap gap-2 mb-3">
          {s.topics.slice(0, 6).map((t) => <span className="tag-pill" key={t}>{t}</span>)}
        </div>
      )}
      <div className="d-flex flex-wrap gap-3 small text-secondary align-items-center">
        {s?.language && <span><span className="lang-dot" aria-hidden="true" />{s.language}</span>}
        {s?.pushedAt && <span>{t("Updated {date}", { date: date(s.pushedAt) })}</span>}
        {p.url && p.repoUrl && <a className="author-link" href={p.repoUrl} target="_blank" rel="noopener">{t("Source")}</a>}
        {p.members.length > 0 && (
          <span className="ms-auto">
            {p.members.map((id, i) => (
              <span key={id}>{i > 0 && ", "}<Link className="author-link" to={`/team/${id}`}>{member(id)?.name}</Link></span>
            ))}
          </span>
        )}
      </div>
    </article>
  );
}

export const ProjectGrid = ({ items }) => (
  <div className="row g-4">
    {items.map((p) => (
      <div className="col-md-6 col-lg-4" key={p.key}>
        <ProjectCard p={p} />
      </div>
    ))}
  </div>
);
