import { useMeta } from "../components/Meta.jsx";
import { ProjectGrid } from "../components/ProjectCard.jsx";
import { projects } from "../content.js";

export default function Projects() {
  useMeta("Projects", "Open-source engines, tools, linters and plugins from Pfau Labs and its team.");
  const lab = projects.filter((p) => p.org);
  const members = projects.filter((p) => !p.org);
  return (
    <div className="container page">
      <h1 className="display-4 fw-bold">Projects</h1>
      <p className="lead text-secondary col-lg-8">
        Engines, tools and plugins we build and maintain. Most of them are open source.
      </p>
      <section className="mt-5">
        <ProjectGrid items={lab} />
      </section>
      {members.length > 0 && (
        <section className="mt-5">
          <h2 className="h4 fw-bold mb-4">From the team</h2>
          <ProjectGrid items={members} />
        </section>
      )}
    </div>
  );
}
