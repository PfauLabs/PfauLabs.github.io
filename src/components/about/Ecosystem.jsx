// "How our projects connect": the lab's work cycle, not a dependency graph between specific projects.
// SVG ring on md+, a vertical list on phones; both share one selection.
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { posts } from "../../content.js";
import { useT } from "../../i18n.jsx";
import { ProjectLink } from "./Directions.jsx";
import LogoMark from "./LogoMark.jsx";
import { Reveal, useInView, useReducedMotion } from "./motion.jsx";

const C = 260, R = 190; // centre and ring radius in the 520×520 viewBox
const at = (i, r = R) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
  return [C + r * Math.cos(a), C + r * Math.sin(a)];
};
// arc i goes from node i to node i+1 along the ring
const arc = (i) => {
  const [x1, y1] = at(i), [x2, y2] = at((i + 1) % 5);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

export default function Ecosystem() {
  const { t } = useT();
  const [sel, setSel] = useState(0);
  const [hover, setHover] = useState(null);
  const svg = useRef(null);
  const [ref, visible] = useInView({ margin: "0px" });
  const still = useReducedMotion();
  useEffect(() => {
    // SMIL dots: pause while the diagram is off screen
    if (!svg.current?.pauseAnimations) return;
    if (visible) svg.current.unpauseAnimations();
    else svg.current.pauseAnimations();
  }, [visible]);

  const nodes = [
    {
      title: "Research",
      label: t("Research"),
      short: t("Research and experiments."),
      text: t("We read the source, test hypotheses and write down the method behind every measurement. Results go to the blog."),
      related: posts.slice(0, 3).map((p) => <Link className="about-link" to={`/blog/${p.slug}`} key={p.slug}>{p.title}</Link>),
      relatedLabel: t("Articles"),
    },
    {
      title: "Developer Tools",
      label: t("Developer Tools"),
      short: t("Linters, static analysis and development tools."),
      text: t("Linters, static analysis and AI agent integrations that we use in our own work."),
      related: ["PfauLabs/tsuka", "PfauLabs/korsai", "PfauLabs/kotachi", "PfauLabs/jakiri", "PfauLabs/linters-agent-plugins"].map((k) => <ProjectLink k={k} key={k} />),
    },
    {
      title: "Core Technologies",
      label: t("Core Technologies"),
      short: t("Game engines, libraries, infrastructure."),
      text: t("Our engine, shared libraries and server infrastructure."),
      related: ["PfauLabs/mcrs", "PfauLabs/deslop-jvm-core", "PfauLabs/pfaumc-voice-server"].map((k) => <ProjectLink k={k} key={k} />),
    },
    {
      title: "Products",
      label: t("Products"),
      short: t("PfauMC, Creative+ and other products."),
      text: t("Live products where the technology meets real players and real load."),
      related: [<ProjectLink k="PfauMC" key="pfaumc" />, <Link className="about-link" to="/team/noumenxn" key="creative">Creative+</Link>],
    },
    {
      title: "Feedback",
      label: t("Feedback"),
      short: t("Operation, feedback and new problems."),
      text: t("Running the products shows where today's technology falls short. Those limits become the next research questions, and the cycle starts again."),
      related: [<ProjectLink k="PfauMC" key="pfaumc" />],
    },
  ];
  const lit = hover ?? sel;
  const near = (i) => i === lit || i === (lit + 1) % 5 || i === (lit + 4) % 5;
  const arcLit = (i) => i === lit || (i + 1) % 5 === lit;
  const keys = (e, i) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSel(i);
    } else if (step) {
      e.preventDefault();
      const next = (i + step + 5) % 5;
      setSel(next);
      e.currentTarget.parentElement.querySelectorAll("[data-node]")[next]?.focus();
    }
  };
  const n = nodes[sel];

  return (
    <section className="about-section about-grid-bg" aria-labelledby="eco">
      <div className="container">
        <Reveal className="about-head">
          <p className="about-kicker">Engineering Ecosystem</p>
          <h2 id="eco" className="about-h2">{t("How our projects connect")}</h2>
          <p className="about-lead">{t("Every Pfau Labs project lives in a shared engineering environment.")}</p>
          <p className="text-secondary col-lg-8">
            {t("We build tools we use ourselves, try new approaches to development and bring what works into our own products. Real-world operation shows the limits of existing technology and shapes new research questions. The results of one project can become the foundation for several others.")}
          </p>
        </Reveal>

        <div ref={ref} className="eco">
          <div className="eco-diagram">
            <svg ref={svg} viewBox="0 0 520 520" role="group" aria-label={t("Lab work cycle")}>
              {nodes.map((_, i) => (
                <path key={i} id={`eco-arc-${i}`} d={arc(i)} className={`eco-arc${arcLit(i) ? " lit" : ""}`} />
              ))}
              {!still && nodes.map((_, i) => (
                <circle key={i} r="2.5" className="eco-dot">
                  <animateMotion dur="5s" repeatCount="indefinite" begin={`${-i * 1}s`}>
                    <mpath href={`#eco-arc-${i}`} />
                  </animateMotion>
                </circle>
              ))}
              <g transform={`translate(${C - 62} ${C - 56}) scale(0.36)`}>
                <LogoMark />
              </g>
              {nodes.map((x, i) => {
                const [cx, cy] = at(i);
                // labels sit beside side nodes and above/below the top and bottom ones
                const side = Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / 5);
                const anchor = side > 0.3 ? "start" : side < -0.3 ? "end" : "middle";
                const lx = anchor === "start" ? cx + 22 : anchor === "end" ? cx - 22 : cx;
                const ly = anchor === "middle" ? (cy < C ? cy - 34 : cy + 40) : cy;
                return (
                  <g
                    key={x.title}
                    data-node
                    role="button"
                    tabIndex={0}
                    aria-pressed={sel === i}
                    aria-label={`${String(i + 1).padStart(2, "0")} ${x.label}`}
                    className={`eco-node${i === sel ? " sel" : ""}${near(i) ? " near" : ""}`}
                    onClick={() => setSel(i)}
                    onKeyDown={(e) => keys(e, i)}
                    onPointerEnter={() => setHover(i)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                  >
                    <circle cx={cx} cy={cy} r="30" className="eco-hit" />
                    <circle cx={cx} cy={cy} r="9" className="eco-ring" />
                    <circle cx={cx} cy={cy} r="3.5" className="eco-core" />
                    <text x={lx} y={ly - 7} textAnchor={anchor} className="eco-num">{String(i + 1).padStart(2, "0")}</text>
                    <text x={lx} y={ly + 11} textAnchor={anchor} className="eco-label">{x.label}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="eco-detail" aria-live="polite">
            <p className="direction-num"><span>{String(sel + 1).padStart(2, "0")}</span> / {n.title}</p>
            <h3 className="h3 fw-bold">{n.label}</h3>
            <p className="about-lead mb-2">{n.short}</p>
            <p className="text-secondary">{n.text}</p>
            {n.related.length > 0 && (
              <p className="direction-links">
                <span>{n.relatedLabel ?? t("Projects")}:</span> {n.related.map((l, j) => <span key={j}>{j > 0 && " · "}{l}</span>)}
              </p>
            )}
          </div>

          {/* Phones: the same cycle as a vertical sequence */}
          <ol className="eco-list">
            {nodes.map((x, i) => (
              <li key={x.title} className={i === sel ? "sel" : ""}>
                <button type="button" aria-expanded={i === sel} onClick={() => setSel(i)}>
                  <span className="eco-num">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <strong>{x.label}</strong>
                    <small>{x.short}</small>
                  </span>
                </button>
                {i === sel && (
                  <div className="eco-list-detail">
                    <p className="text-secondary mb-2">{x.text}</p>
                    {x.related.length > 0 && (
                      <p className="direction-links mb-0">
                        <span>{x.relatedLabel ?? t("Projects")}:</span> {x.related.map((l, j) => <span key={j}>{j > 0 && " · "}{l}</span>)}
                      </p>
                    )}
                  </div>
                )}
              </li>
            ))}
            <li className="eco-loop" aria-hidden="true">↺ 01</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
