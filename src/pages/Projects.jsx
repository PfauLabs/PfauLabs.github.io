import { useSearchParams } from "react-router-dom";
import { useMeta } from "../components/Meta.jsx";
import { ProjectGrid } from "../components/ProjectCard.jsx";
import { categories, projects } from "../content.js";
import { useT } from "../i18n.jsx";

export default function Projects() {
  const { t } = useT();
  useMeta(t("Projects"), t("Open-source engines, tools, linters and plugins from Pfau Labs and its team."));
  const [params, setParams] = useSearchParams();
  const category = categories.includes(params.get("category")) ? params.get("category") : "";
  const shown = projects.filter((p) => !category || p.category === category);
  const sections = [
    [t("Featured"), shown.filter((p) => p.featured), true],
    [t("Lab projects"), shown.filter((p) => p.org && !p.featured)],
    [t("From the team"), shown.filter((p) => !p.org && !p.featured)],
  ].filter(([, items]) => items.length);
  const pick = (c) => setParams(c ? { category: c } : {}, { replace: true });
  return (
    <div className="container page">
      <h1 className="display-4 fw-bold">{t("Projects")}</h1>
      <p className="lead text-secondary col-lg-8">
        {t("Engines, tools and plugins we build and maintain. Most of them are open source.")}
      </p>
      <div className="d-flex flex-wrap gap-2 mt-4" role="group" aria-label={t("Category")}>
        {["", ...categories].map((c) => (
          <button key={c} type="button" className={`tag-chip${c === category ? " active" : ""}`} aria-pressed={c === category} onClick={() => pick(c)}>
            {c ? t(c) : t("All")}
          </button>
        ))}
      </div>
      {sections.map(([title, items, featured]) => (
        <section className="mt-5" key={title}>
          <h2 className="h4 fw-bold mb-4">{title}</h2>
          <ProjectGrid items={items} featured={featured} />
        </section>
      ))}
    </div>
  );
}
