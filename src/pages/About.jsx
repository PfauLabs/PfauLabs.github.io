import { Link } from "react-router-dom";
import Avatar from "../components/Avatar.jsx";
import { useMeta } from "../components/Meta.jsx";
import Directions from "../components/about/Directions.jsx";
import Ecosystem from "../components/about/Ecosystem.jsx";
import LogoMark from "../components/about/LogoMark.jsx";
import Practice from "../components/about/Practice.jsx";
import Stats from "../components/about/Stats.jsx";
import VoxelCube from "../components/about/VoxelCube.jsx";
import { Reveal } from "../components/about/motion.jsx";
import { team } from "../content.js";
import { useT } from "../i18n.jsx";

const icon = (d) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const ICONS = [
  "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm4.6-1.9L20 20M8 10.5h5", // magnifier
  "M4 12.5 9 17.5 20 6.5", // done
  "M12 21a8 8 0 1 1 8-8M12 13l4-4M12 13h.01", // gauge
  "M7 4v10m0 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm10-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 0c0 4-4 4-10 6", // branch
];

export default function About() {
  const { t } = useT();
  useMeta(
    t("About"),
    t("Pfau Labs is an independent engineering lab building technology for virtual worlds: game engines, developer tools and live game platforms."),
  );
  const principles = [
    ["Research", t("Research"), t("We study the source code, test hypotheses and document the results. Every measurement comes with a description of the method.")],
    ["Implementation", t("Putting it to work"), t("We take our work to a working state, ship it in our own products and keep supporting it after release.")],
    ["Performance", t("Performance"), t("We look for ways to build larger worlds, more complex simulations and more efficient systems.")],
    ["Open Source", t("Open technology"), t("We publish libraries, tools and research results so other developers can study, use and build on them.")],
  ];

  return (
    <div className="about-page">
      {/* ---------- Hero ---------- */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-grid">
            <div>
              <p className="about-kicker">{t("About the lab")}</p>
              <h1 className="about-h1">
                {t("An independent engineering lab building technology for")}{" "}
                <span className="text-grad">{t("virtual worlds.")}</span>
              </h1>
              <p className="about-lead">
                {t("Pfau Labs brings together developers who explore what modern technology can do, build their own tools and use them in real products.")}
              </p>
              <p className="text-secondary">
                {t("The lab grew out of the PfauMC Minecraft server and its community. As the project grew, it kept raising new engineering problems: performance, game system architecture, scaling and tools for developers.")}
              </p>
              <p className="text-secondary">{t("Today these problems have become research and development directions of their own.")}</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link className="btn btn-primary btn-lg" to="/projects">{t("Explore projects")}</Link>
                <Link className="btn btn-outline-fg btn-lg" to="/team">{t("Meet the team")}</Link>
              </div>
            </div>
            <VoxelCube />
          </div>
        </div>
      </section>

      <Stats />
      <Directions />
      <Ecosystem />
      <Practice />

      {/* ---------- How we work ---------- */}
      <section className="about-section" aria-labelledby="principles">
        <div className="container">
          <Reveal className="about-head">
            <p className="about-kicker">How we work</p>
            <h2 id="principles" className="about-h2">{t("Our principles")}</h2>
          </Reveal>
          <ol className="principles">
            {principles.map(([kicker, title, text], i) => (
              <Reveal as="li" key={kicker} delay={i * 80}>
                <span className="principle-icon">{icon(ICONS[i])}</span>
                <p className="direction-num"><span>{String(i + 1).padStart(2, "0")}</span> / {kicker}</p>
                <h3 className="h4 fw-bold">{title}</h3>
                <p className="text-secondary mb-0">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Team ---------- */}
      <section className="about-section" aria-labelledby="people">
        <div className="container">
          <Reveal className="about-head">
            <p className="about-kicker">{t("Team")}</p>
            <h2 id="people" className="about-h2">{t("The people behind Pfau Labs")}</h2>
            <p className="text-secondary col-lg-7">
              {t("What brings us together is an interest in hard engineering problems and the chance to build, together, the technology we use ourselves.")}
            </p>
          </Reveal>
          <ul className="people">
            {team.map((m, i) => (
              <Reveal as="li" key={m.id} delay={i * 60}>
                <Link to={`/team/${m.id}`} className="people-item">
                  <Avatar m={m} size={56} />
                  <span>
                    <strong>{m.name}</strong>
                    <small>{m.role}</small>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Link className="btn btn-outline-fg mt-4" to="/team">{t("Meet the team")} →</Link>
        </div>
      </section>

      {/* ---------- Closing ---------- */}
      <section className="about-finale">
        <svg className="about-finale-mark" viewBox="0 0 360 316" aria-hidden="true">
          <LogoMark />
        </svg>
        <div className="container position-relative">
          <Reveal>
            <h2 className="about-finale-title">
              <span>{t("Independent engineering.")}</span>
              <span>{t("Open foundations.")}</span>
              <span className="text-grad">{t("Creative freedom.")}</span>
            </h2>
            <p className="about-lead col-lg-7">
              {t("Most of our projects are open source. We share technical solutions, publish research results and invite developers to take part in our projects.")}
            </p>
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a className="btn btn-fg btn-lg" href="https://github.com/PfauLabs" target="_blank" rel="noopener">GitHub</a>
              <Link className="btn btn-outline-fg btn-lg" to="/projects">{t("Explore projects")}</Link>
              <Link className="btn btn-outline-fg btn-lg" to="/blog">{t("Read our blog")}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
