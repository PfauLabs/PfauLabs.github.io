// Research & Development: three alternating rows (text | visual), each with its own visual
import { useRef, useState } from "react";
import CreativeEditorDemo, { createDemoModel } from "./CreativeEditorDemo.jsx";
import { Link } from "react-router-dom";
import { project } from "../../content.js";
import { useT } from "../../i18n.jsx";
import LinterDemo from "./LinterDemo.jsx";
import { Reveal } from "./motion.jsx";

// Project link from projects.yml: website first, else the repository
export function ProjectLink({ k, className = "about-link" }) {
  const p = project(k);
  if (!p) return null;
  return <a className={className} href={p.url || p.repoUrl} target="_blank" rel="noopener">{p.name}</a>;
}

// Moves children a few pixels with the cursor; CSS turns it off for reduced motion
function Parallax({ className, children, depth = 10 }) {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * depth + "px");
    ref.current.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * depth + "px");
  };
  const reset = () => {
    ref.current.style.setProperty("--px", "0px");
    ref.current.style.setProperty("--py", "0px");
  };
  return (
    <div ref={ref} className={`parallax ${className}`} onPointerMove={move} onPointerLeave={reset} aria-hidden="true">
      {children}
    </div>
  );
}

// 01: isometric 8×8 chunk; the far columns are drawn as a bare wireframe grid
const SIZE = 8;
const height = (x, y) => Math.max(1, Math.min(4, Math.round(2 + Math.sin(x * 0.8) + Math.cos(y * 0.65 + 1))));
function Chunk() {
  const W = 26, H = 15, Z = 18; // half-width, half-height of a tile, voxel height
  const iso = (x, y, z) => [(x - y) * W + 230, (x + y) * H - z * Z + 110];
  const pts = (a) => a.map((p) => iso(...p).join(",")).join(" ");
  const cubes = [];
  for (let s = 0; s <= 2 * (SIZE - 1); s++) {
    for (let x = 0; x < SIZE; x++) {
      const y = s - x;
      if (y < 0 || y >= SIZE) continue;
      const h = height(x, y);
      const wire = x >= 5; // the "technical" part of the chunk
      for (let z = 0; z < h; z++) {
        const top = z === h - 1;
        cubes.push(
          <g key={`${x}-${y}-${z}`} className={wire ? "vx-wire" : top && h === 4 ? "vx vx-lit" : "vx"}>
            <polygon className="vx-l" points={pts([[x, y + 1, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x, y + 1, z]])} />
            <polygon className="vx-r" points={pts([[x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x + 1, y, z]])} />
            <polygon className="vx-t" points={pts([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])} />
          </g>,
        );
      }
    }
  }
  return (
    <Parallax className="viz viz-chunk">
      <svg viewBox="0 0 460 360" role="presentation">
        {/* coordinate grid under the chunk */}
        <g className="vx-floor">
          {Array.from({ length: SIZE + 1 }, (_, i) => (
            <g key={i}>
              <line x1={iso(i, 0, 0)[0]} y1={iso(i, 0, 0)[1]} x2={iso(i, SIZE, 0)[0]} y2={iso(i, SIZE, 0)[1]} />
              <line x1={iso(0, i, 0)[0]} y1={iso(0, i, 0)[1]} x2={iso(SIZE, i, 0)[0]} y2={iso(SIZE, i, 0)[1]} />
            </g>
          ))}
        </g>
        {cubes}
      </svg>
    </Parallax>
  );
}

// Worlds & Platforms: the Creative+ editor, rebuilt as a live demo. Expand opens the same demo
// (same model, so the same moment of the loop) in a native <dialog>; Esc closes it.
function EditorDemo({ caption }) {
  const { t } = useT();
  const dialog = useRef(null);
  const model = useRef(null);
  model.current ??= createDemoModel();
  const [full, setFull] = useState(false);
  const open = () => {
    setFull(true);
    dialog.current.showModal();
  };
  return (
    <figure className="viz shot">
      <div className="shot-frame">
        <CreativeEditorDemo model={model.current} active={!full} />
        <button type="button" className="ced-expand" onClick={open} aria-label={t("Expand")} title={t("Expand")}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M10 2h4v4M6 14H2v-4M14 2 9.5 6.5M2 14l4.5-4.5" />
          </svg>
        </button>
      </div>
      <figcaption>{caption}</figcaption>
      <dialog
        ref={dialog}
        className="shot-lightbox"
        aria-label={caption}
        onClose={() => setFull(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()} // click on the backdrop closes
      >
        {full && <CreativeEditorDemo model={model.current} full />}
        <button type="button" className="shot-close" onClick={() => dialog.current.close()} aria-label={t("Close")}>×</button>
      </dialog>
    </figure>
  );
}

export default function Directions() {
  const { t } = useT();
  const rows = [
    {
      kicker: "Developer Tools & AI",
      title: t("Developer tools and artificial intelligence"),
      text: [
        t("We look for ways to raise software quality when developers and AI agents work on the same code."),
        t("We build linters, static analysis tools and integrations that automatically find bugs, redundant code and broken architecture rules."),
        t("Our tools cover several programming languages and fit into the development workflows people already use."),
      ],
      tech: ["Rust", "TypeScript", "Kotlin", "Java", t("Static analysis"), t("AI agents")],
      links: ["PfauLabs/tsuka", "PfauLabs/korsai", "PfauLabs/kotachi", "PfauLabs/jakiri", "PfauLabs/linters-agent-plugins"].map((k) => <ProjectLink k={k} key={k} />),
      visual: <LinterDemo />,
    },
    {
      kicker: "Engine & Simulation",
      title: t("Game engines and simulation"),
      text: [
        t("We study the architecture of high-performance game systems, ways to model virtual worlds and to process large amounts of data efficiently."),
        t("The main project here is mc.rs, our own implementation of Minecraft Java Edition in Rust on an ECS architecture. It brings together a server, a client and a set of standalone libraries for world data, generation, the network protocol and rendering."),
      ],
      tech: ["Rust", "Bevy", "ECS", t("Simulation"), t("World generation")],
      links: [<ProjectLink k="PfauLabs/mcrs" key="mcrs" />],
      visual: <Chunk />,
    },
    {
      kicker: "Worlds & Platforms",
      title: t("Game platforms and virtual worlds"),
      text: [
        t("PfauMC and Creative+ let us put our engineering into live game products, watch how it behaves under real load and hear back from players."),
        t("We build server infrastructure, game mechanics, management tools and systems that extend what players and content creators can do."),
      ],
      tech: ["Minecraft", t("Game design"), t("Infrastructure"), t("Creative tools")],
      links: [
        <ProjectLink k="PfauMC" key="pfaumc" />,
        // Creative+ has no page of its own yet: its developer's profile describes it
        <Link className="about-link" to="/team/noumenxn" key="creative">Creative+</Link>,
      ],
      visual: <EditorDemo caption={t("Creative+ — Visual Scripting Editor")} />,
    },
  ];
  return (
    <section className="about-section" aria-labelledby="rnd">
      <div className="container">
        <Reveal className="about-head">
          <p className="about-kicker">Research &amp; Development</p>
          <h2 id="rnd" className="about-h2">{t("What we work on")}</h2>
        </Reveal>
        {rows.map((r, i) => (
          <Reveal as="article" className={`direction${i % 2 ? " flip" : ""}`} key={r.kicker}>
            <div className="direction-text">
              <p className="direction-num">
                <span>{String(i + 1).padStart(2, "0")}</span> / {r.kicker}
              </p>
              <h3 className="direction-title">{r.title}</h3>
              {r.text.map((p) => <p className="text-secondary" key={p}>{p}</p>)}
              <ul className="chip-list" aria-label={t("Technologies")}>
                {r.tech.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <p className="direction-links">
                <span>{t("Projects")}:</span> {r.links.map((l, j) => <span key={j}>{j > 0 && " · "}{l}</span>)}
              </p>
            </div>
            <div className="direction-visual">{r.visual}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
