import { Authors } from "./PostCard.jsx";
import { useT } from "../i18n.jsx";

// Line icons for projects without their own preview image: one per category, drawn in the accent colour
const ICONS = {
  Minecraft: <path d="M24 6 40 15v18L24 42 8 33V15Zm0 0v18m0 0 16-9M24 24 8 15m16 9v18" />,
  "Developer Tools": <path d="m17 15-9 9 9 9m14-18 9 9-9 9M27 11l-6 26" />,
  Libraries: <path d="M24 8 42 17 24 26 6 17Zm-18 16 18 9 18-9M6 31l18 9 18-9" />,
  Applications: <path d="M8 11h32v26H8Zm0 7h32M13 14.5h.01M17 14.5h.01" />,
  Games: <path d="M15 17h18a8 8 0 0 1 0 16H15a8 8 0 0 1 0-16Zm1 4v8m-4-4h8m10-1h.01M33 28h.01" />,
};

function Preview({ p }) {
  if (p.preview) {
    const cls = `project-preview${p.previewFit === "contain" ? " project-preview-contain" : ""}`;
    return <img className={cls} src={p.preview} alt="" loading="lazy" />;
  }
  return (
    <div className="project-preview project-preview-blank" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[p.category] ?? <circle cx="24" cy="24" r="10" />}
      </svg>
    </div>
  );
}

export default function ProjectCard({ p, featured = false }) {
  const { t, lang } = useT();
  const href = p.url || p.repoUrl;
  return (
    <article className={`project-card h-100${featured ? " project-card-featured" : ""}`}>
      <Preview p={p} />
      <div className="project-body">
        {p.category && <div className="project-category">{t(p.category)}</div>}
        <h3 className={`${featured ? "h4" : "h5"} fw-bold mb-2`}>
          {href ? <a className="stretched-link-title" href={href} target="_blank" rel="noopener">{p.name}</a> : p.name}
        </h3>
        <p className="text-secondary project-desc">{p.description[lang]}</p>
        <div className="mt-auto">
          {p.tech.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mb-3">
              {p.tech.map((x) => <span className="tag-pill" key={x}>{x}</span>)}
            </div>
          )}
          <div className="d-flex flex-wrap gap-3 small text-secondary align-items-center">
            {p.members.length > 0 && <span><Authors ids={p.members} /></span>}
            <span className="ms-auto d-flex gap-3">
              {p.stars > 0 && <span title={t("{n} stars on GitHub", { n: p.stars })}>★ {p.stars}</span>}
              {p.url && <a className="author-link" href={p.url} target="_blank" rel="noopener">{t("Website")}</a>}
              {p.repoUrl && <a className="author-link" href={p.repoUrl} target="_blank" rel="noopener">{t("Source")}</a>}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export const ProjectGrid = ({ items, featured = false }) => (
  <div className="row g-4">
    {items.map((p) => (
      <div className={featured ? "col-lg-6" : "col-md-6 col-xl-4"} key={p.key}>
        <ProjectCard p={p} featured={featured} />
      </div>
    ))}
  </div>
);
