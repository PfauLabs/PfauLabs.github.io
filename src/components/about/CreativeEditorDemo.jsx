// Interactive, self-playing recreation of the Creative+ visual scripting editor (About → Worlds & Platforms).
// Everything is drawn here (HTML nodes + SVG wires); config lives in creativeEditorConfig.js.
//
// How it runs: the scene at loop time t is a pure function stateAt(t), so t = LOOP lands exactly on t = 0
// and the loop never jumps. Each frame writes styles/attributes straight to the DOM — React only renders
// the static markup and reacts to events (selection, play/pause), never per frame.
// One `model` object is shared by the inline and the fullscreen view, so expanding keeps the demo's state.
import { useEffect, useRef, useState } from "react";
import { useT } from "../../i18n.jsx";
import { EDGES, HEADER, ICONS, LAYOUTS, LOOP, NODES, PAD, ROW, TYPED } from "./creativeEditorConfig.js";
import { useReducedMotion } from "./motion.jsx";

const IDLE_MS = 8000; // after the last user input, tidy up and resume the demo
const RESTORE_S = 0.9;
const STILL_T = 11.95; // reduced motion: a finished composition, no cursor, no playback

export const createDemoModel = () => ({ t: 0, mode: "auto", paused: false, user: {}, lastInput: 0, restore: null, disp: null, view: "inline" });

// ---------- timing helpers ----------
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const seg = (t, a, b) => ease(clamp01((t - a) / (b - a)));
const bump = (t, a, b) => (t < a || t > b ? 0 : Math.sin(Math.PI * ((t - a) / (b - a))));
const lerp = (a, b, k) => a + (b - a) * k;
const within = (t, a, b) => t >= a && t <= b;

// ---------- geometry ----------
const rowY = (y, row) => y + HEADER + PAD + row * ROW + ROW / 2;
const portAt = (pos, id, row, side) => {
  const [x, y] = pos[id];
  return [side === "out" ? x + NODES[id].w : x, rowY(y, row)];
};
const curve = ([x1, y1], [x2, y2]) => {
  // a wire running backwards (right to left) gets a short bend, so its loop stays inside the canvas
  const c = x2 < x1 ? 44 : Math.max(36, Math.abs(x2 - x1) * 0.5);
  return `M${x1} ${y1} C${x1 + c} ${y1} ${x2 - c} ${y2} ${x2} ${y2}`;
};

// ---------- the scripted scene ----------
const dragK = (t) => seg(t, 2.2, 3.4) * (1 - seg(t, 15.4, 16.6)); // Function Output: moved, later put back
function positionsAt(L, t) {
  const pos = {};
  for (const id in L.pos) pos[id] = [...L.pos[id]];
  const k = dragK(t);
  pos.fout = [L.pos.fout[0] + L.drag[0] * k, L.pos.fout[1] + L.drag[1] * k];
  return pos;
}
const head = (pos, id) => [pos[id][0] + 58, pos[id][1] + 15];
const fieldPt = (pos, id, row) => [pos[id][0] + NODES[id].w * 0.66, rowY(pos[id][1], row)];

function cursorAt(L, t) {
  const P = (time) => positionsAt(L, time);
  const keys = [
    [0, L.rest], [0.8, L.rest],
    [2.0, head(P(2.0), "fout")], [2.2, head(P(2.2), "fout")], [3.4, head(P(3.4), "fout")], [3.6, head(P(3.6), "fout")],
    [4.6, portAt(P(4.6), "swap", 0, "out")], [6.0, portAt(P(6), "call", 0, "in")], [7.2, portAt(P(7.2), "call", 0, "in")],
    [8.2, portAt(P(8.2), "swap", 1, "out")], [9.6, portAt(P(9.6), "send", 1, "in")],
    [10.6, fieldPt(P(10.6), "send", 2)], [11.9, fieldPt(P(11.9), "send", 2)],
    [13.2, L.rest], [LOOP, L.rest],
  ];
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const [ta, a] = keys[i], [tb, b] = keys[i + 1];
  const k = ta === tb ? 1 : seg(t, ta, tb);
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
}

function stateAt(L, t) {
  const pos = positionsAt(L, t);
  const sendIn = seg(t, 6.4, 7.2), sendOut = seg(t, 14.6, 15.4);
  const sendA = sendIn * (1 - sendOut);
  const cursor = cursorAt(L, t);
  const down = within(t, 2.0, 3.45) || within(t, 4.6, 6.0) || within(t, 8.2, 9.6) || within(t, 10.6, 10.75);
  let wire = null;
  if (within(t, 4.6, 6.0)) wire = { from: portAt(pos, "swap", 0, "out"), to: cursor, kind: "exec" };
  if (within(t, 8.2, 9.6)) wire = { from: portAt(pos, "swap", 1, "out"), to: cursor, kind: "data", color: EDGES.player.color };
  let text = NODES.send.rows[2].value;
  if (t >= 10.75 && t < 11) text = "";
  if (t >= 11) text = TYPED.slice(0, Math.round(TYPED.length * clamp01((t - 11) / 0.8)));
  const pan = Math.sin(Math.PI * clamp01((t - 13.6) / 1.6));
  return {
    pos,
    sendA,
    sendScale: 0.86 + 0.14 * sendIn,
    edgeA: {
      swapCall: t >= 6 ? 1 - seg(t, 15, 15.8) : 0,
      callSend: sendA,
      player: t >= 9.6 ? 1 - sendOut : 0,
    },
    flash: { swapCall: t >= 6 ? 1 - seg(t, 6, 6.8) : 0, player: t >= 9.6 ? 1 - seg(t, 9.6, 10.4) : 0 },
    glow: { "call:0:in": bump(t, 5.7, 6.8), "send:1:in": bump(t, 9.3, 10.4) },
    wire,
    cursor,
    down,
    text,
    focus: within(t, 10.6, 12),
    pulses: [
      ["swapCall", (t - 12) / 0.8], ["callSend", (t - 12.8) / 0.8], ["player", (t - 12) / 1],
      ["e1", (t - 12.4) / 0.7], ["e2", (t - 13.1) / 0.7], ["e3", (t - 13.1) / 0.8],
    ].filter(([, k]) => k > 0 && k < 1),
    cam: [L.pan[0] * pan, L.pan[1] * pan],
  };
}

// ---------- pieces ----------
function PixelIcon({ name }) {
  const icon = ICONS[name];
  if (!icon) return null;
  return (
    <svg className="ced-icon" viewBox="0 0 8 8" width="16" height="16" shapeRendering="crispEdges" aria-hidden="true">
      {icon.px.flatMap((row, y) => [...row].map((ch, x) => icon.c[ch] && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={icon.c[ch]} />))}
    </svg>
  );
}

function Port({ id, row, side, kind, color, portRefs }) {
  return (
    <span
      ref={(el) => (portRefs.current[`${id}:${row}:${side}`] = el)}
      className={`ced-port ${side} ${kind}`}
      style={kind === "data" ? { "--port": color } : undefined}
    />
  );
}

function Node({ id, n, selected, nodeRefs, portRefs, textRef }) {
  return (
    <div ref={(el) => (nodeRefs.current[id] = el)} className={`ced-node${selected ? " selected" : ""}`} data-node={id} style={{ width: n.w }}>
      <div className="ced-head" data-head={id} style={{ background: n.head }}>
        <PixelIcon name={n.icon} />
        <span>
          <b>{n.title}</b>
          <small>{n.sub}</small>
        </span>
      </div>
      <div className="ced-body">
        {n.rows.map((r, i) => (
          <div className={`ced-row${r.align === "right" ? " right" : ""}`} key={i}>
            {r.in && <Port id={id} row={i} side="in" kind={r.in} color={r.color} portRefs={portRefs} />}
            {r.label && <span className="ced-label">{r.label}</span>}
            {r.field !== undefined && (
              <>
                {r.field && <span className="ced-label">{r.field}</span>}
                <span className="ced-field" ref={r.id === "text" ? textRef : undefined}>{r.value}</span>
              </>
            )}
            {r.out && <Port id={id} row={i} side="out" kind={r.out} color={r.color} portRefs={portRefs} />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- the editor ----------
export default function CreativeEditorDemo({ model, full = false, active = true }) {
  const { t } = useT();
  const still = useReducedMotion();
  const viewport = useRef(null);
  const world = useRef(null);
  const nodeRefs = useRef({});
  const portRefs = useRef({});
  const pathRefs = useRef({});
  const pulseRefs = useRef({});
  const miniRefs = useRef({});
  const wireRef = useRef(null);
  const cursorRef = useRef(null);
  const textRef = useRef(null);
  const view = useRef({ scale: 1, tx: 0, ty: 0, zoom: 1, panX: 0, panY: 0 });
  const drag = useRef(null);
  const [layout, setLayout] = useState("wide");
  const [selected, setSelected] = useState(null); // null = the screenshot's selection
  const [paused, setPaused] = useState(model.paused);
  const L = LAYOUTS[layout];
  const baseT = still ? STILL_T : 0;

  // Compact view: narrow screens get the two-column composition so text stays readable
  useEffect(() => {
    if (full) return;
    const ro = new ResizeObserver(([e]) => setLayout(e.contentRect.width < 520 ? "narrow" : "wide"));
    ro.observe(viewport.current);
    return () => ro.disconnect();
  }, [full]);

  useEffect(() => {
    if (active) model.view = full ? "full" : "inline";
  }, [active, full, model]);

  // ---------- frame loop ----------
  useEffect(() => {
    if (!active) return;
    let raf = 0, last = performance.now(), onScreen = true;
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    io.observe(viewport.current);

    const fit = () => {
      const vw = viewport.current.clientWidth, vh = viewport.current.clientHeight;
      const v = view.current;
      const base = full ? Math.min(vw / L.w, vh / L.h) * 0.94 : vw / L.w;
      v.scale = base * v.zoom;
      v.tx = (vw - L.w * v.scale) / 2 + v.panX;
      v.ty = full ? (vh - L.h * v.scale) / 2 + v.panY : 0;
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!onScreen || document.hidden) return; // nothing advances off screen or in a hidden tab

      // advance the model
      if (still) model.t = STILL_T;
      if (model.mode === "auto" && !model.paused && !still) model.t = (model.t + dt) % LOOP;
      if (model.mode === "user" && !drag.current && !model.paused && performance.now() - model.lastInput > IDLE_MS) startRestore();
      let S;
      if (model.mode === "restore") {
        const r = model.restore;
        r.k = still ? 1 : Math.min(1, r.k + dt / RESTORE_S); // reduced motion: snap back, no glide
        const k = ease(r.k);
        const to = stateAt(L, baseT);
        S = { ...to, wire: null, pulses: [], flash: {}, glow: {} };
        S.pos = {};
        for (const id in to.pos) S.pos[id] = [lerp(r.from.pos[id][0], to.pos[id][0], k), lerp(r.from.pos[id][1], to.pos[id][1], k)];
        S.sendA = lerp(r.from.sendA, to.sendA, k);
        for (const e in to.edgeA) S.edgeA[e] = lerp(r.from.edgeA[e], to.edgeA[e], k);
        S.cam = [lerp(r.from.cam[0], 0, k), lerp(r.from.cam[1], 0, k)];
        if (r.k >= 1) {
          model.mode = "auto";
          model.t = baseT;
          model.user = {};
          model.restore = null;
        }
      } else {
        S = stateAt(L, model.t);
        if (model.mode === "user") {
          const user = model.user[layout] ?? {};
          for (const id in user) S.pos[id] = user[id];
          S.wire = null;
          S.pulses = [];
          S.cam = model.disp?.cam ?? S.cam;
        }
      }
      model.disp = { pos: S.pos, sendA: S.sendA, edgeA: S.edgeA, cam: S.cam };
      apply(S);
    };

    const startRestore = () => {
      model.mode = "restore";
      model.restore = { k: 0, from: model.disp ?? stateAt(L, model.t) };
      setSelected(null);
    };
    model.startRestore = startRestore;

    const apply = (S) => {
      fit();
      const v = view.current;
      const tx = v.tx + S.cam[0] * v.scale, ty = v.ty + S.cam[1] * v.scale;
      world.current.style.transform = `translate(${tx}px, ${ty}px) scale(${v.scale})`;
      const vp = viewport.current.style;
      vp.backgroundSize = `${24 * v.scale}px ${24 * v.scale}px`;
      vp.backgroundPosition = `${tx}px ${ty}px`;
      for (const id in NODES) {
        const el = nodeRefs.current[id];
        if (!el) continue;
        const [x, y] = S.pos[id];
        const demo = NODES[id].demo;
        el.style.transform = `translate(${x}px, ${y}px)${demo ? ` scale(${S.sendScale ?? 1})` : ""}`;
        if (demo) {
          el.style.opacity = S.sendA;
          el.style.pointerEvents = S.sendA > 0.5 ? "" : "none";
        }
        const m = miniRefs.current[id];
        if (m) {
          m.setAttribute("x", x);
          m.setAttribute("y", y);
          m.style.opacity = demo ? S.sendA : 1;
        }
      }
      for (const e in EDGES) {
        const p = pathRefs.current[e];
        if (!p) continue;
        const { from, to } = EDGES[e];
        p.setAttribute("d", curve(portAt(S.pos, from[0], from[1], "out"), portAt(S.pos, to[0], to[1], "in")));
        p.style.opacity = EDGES[e].demo ? S.edgeA[e] : 1;
        p.style.strokeWidth = 2 + 2 * (S.flash[e] ?? 0);
      }
      for (const key in portRefs.current) portRefs.current[key]?.style.setProperty("--glow", S.glow[key] ?? 0);
      const w = wireRef.current;
      if (S.wire) {
        w.setAttribute("d", curve(S.wire.from, S.wire.to));
        w.style.opacity = 1;
        w.style.stroke = S.wire.kind === "exec" ? "#e9edf1" : S.wire.color;
      } else w.style.opacity = 0;
      for (const e in EDGES) {
        const dot = pulseRefs.current[e];
        const p = S.pulses.find(([id]) => id === e);
        if (!dot) continue;
        if (!p) {
          dot.style.opacity = 0;
          continue;
        }
        const path = pathRefs.current[e];
        const pt = path.getPointAtLength(path.getTotalLength() * p[1]);
        dot.setAttribute("cx", pt.x);
        dot.setAttribute("cy", pt.y);
        dot.style.opacity = Math.sin(Math.PI * p[1]);
      }
      const c = cursorRef.current;
      c.style.opacity = model.mode === "auto" && !still ? 1 : 0;
      c.style.transform = `translate(${S.cursor[0]}px, ${S.cursor[1]}px) scale(${S.down ? 0.85 : 1})`;
      if (textRef.current) {
        if (textRef.current.textContent !== S.text) textRef.current.textContent = S.text;
        textRef.current.classList.toggle("focus", !!S.focus && model.mode === "auto");
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [active, full, layout, L, still, baseT, model]);

  // ---------- user input ----------
  const toWorld = (e) => {
    const r = viewport.current.getBoundingClientRect();
    const v = view.current;
    const cam = model.disp?.cam ?? [0, 0];
    return [(e.clientX - r.left - v.tx) / v.scale - cam[0], (e.clientY - r.top - v.ty) / v.scale - cam[1]];
  };
  const takeOver = () => {
    if (model.mode !== "user") {
      // freeze what is on screen as the user's starting point
      const user = (model.user[layout] = {});
      for (const id in model.disp?.pos ?? {}) user[id] = [...model.disp.pos[id]];
      model.mode = "user";
    }
    model.lastInput = performance.now();
  };
  const onPointerDown = (e) => {
    const nodeEl = e.target.closest("[data-node]");
    if (nodeEl) setSelected(nodeEl.dataset.node);
    // On touch screens the compact view only selects: it never captures the gesture, so the page keeps scrolling
    if (!full && e.pointerType === "touch") {
      if (nodeEl) takeOver();
      return;
    }
    const headEl = e.target.closest("[data-head]");
    if (headEl) {
      takeOver();
      const id = headEl.dataset.head;
      const [wx, wy] = toWorld(e);
      const [nx, ny] = model.user[layout][id];
      drag.current = { kind: "node", id, dx: wx - nx, dy: wy - ny };
    } else if (full && !nodeEl) {
      takeOver();
      drag.current = { kind: "pan", x: e.clientX - view.current.panX, y: e.clientY - view.current.panY };
    } else if (nodeEl) takeOver();
    if (drag.current) {
      e.currentTarget.setPointerCapture(e.pointerId);
      e.preventDefault();
    }
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    model.lastInput = performance.now();
    if (d.kind === "node") {
      const [wx, wy] = toWorld(e);
      model.user[layout][d.id] = [wx - d.dx, wy - d.dy];
    } else {
      view.current.panX = e.clientX - d.x;
      view.current.panY = e.clientY - d.y;
    }
  };
  const onPointerUp = () => {
    drag.current = null;
    model.lastInput = performance.now();
  };

  // Fullscreen: wheel zooms around the pointer (non-passive listener, so the dialog doesn't scroll)
  useEffect(() => {
    if (!full || !active) return;
    const el = viewport.current;
    const wheel = (e) => {
      e.preventDefault();
      takeOver();
      const v = view.current;
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      const zoom = Math.min(3, Math.max(0.5, v.zoom * Math.exp(-e.deltaY * 0.0015)));
      const k = zoom / v.zoom;
      // keep the point under the pointer still: shift the pan by how far that point moves
      v.panX = px - (px - v.tx) * k - (el.clientWidth - L.w * v.scale * k) / 2;
      v.panY = py - (py - v.ty) * k - (el.clientHeight - L.h * v.scale * k) / 2;
      v.zoom = zoom;
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  });

  const reset = () => {
    view.current.zoom = 1;
    view.current.panX = view.current.panY = 0;
    model.startRestore?.();
  };
  const togglePlay = () => {
    model.paused = !model.paused;
    setPaused(model.paused);
    if (!model.paused && model.mode === "user") model.startRestore?.();
  };

  const isSelected = (id) => (selected ? selected === id : !!NODES[id].selected);
  const mini = 1 / 4.5; // minimap scale

  return (
    <div
      ref={viewport}
      className={`ced${full ? " ced-full" : ""}`}
      style={full ? undefined : { aspectRatio: `${L.w} / ${L.h}` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="group"
      aria-label={t("Creative+ — Visual Scripting Editor")}
    >
      <div ref={world} className="ced-world" style={{ width: L.w, height: L.h }}>
        <svg className="ced-wires" width={L.w} height={L.h} aria-hidden="true">
          <defs>
            <filter id={`ced-glow-${full ? "f" : "i"}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {Object.entries(EDGES).map(([id, e]) => (
            <path key={id} ref={(el) => (pathRefs.current[id] = el)} className={`ced-edge ${e.kind}`} style={e.color ? { stroke: e.color } : undefined} />
          ))}
          <path ref={wireRef} className="ced-edge ced-wire" />
          {Object.entries(EDGES).map(([id, e]) => (
            <circle key={id} ref={(el) => (pulseRefs.current[id] = el)} r="4" className="ced-pulse" fill={e.kind === "exec" ? "#ffffff" : e.color} filter={`url(#ced-glow-${full ? "f" : "i"})`} />
          ))}
        </svg>
        {Object.entries(NODES).map(([id, n]) => (
          <Node key={id} id={id} n={n} selected={isSelected(id)} nodeRefs={nodeRefs} portRefs={portRefs} textRef={id === "send" ? textRef : undefined} />
        ))}
        <svg ref={cursorRef} className="ced-cursor" width="18" height="22" viewBox="0 0 18 22" aria-hidden="true">
          <path d="M1 1 L1 17 L5.5 13 L8.5 20 L11.5 18.6 L8.6 12 L14.5 12 Z" fill="#fff" stroke="#111" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>

      <svg className="ced-minimap" viewBox={`0 0 ${L.w * mini + 8} ${L.h * mini + 8}`} aria-hidden="true">
        <g transform={`translate(4 4) scale(${mini})`}>
          <rect width={L.w} height={L.h} className="ced-mini-frame" />
          {Object.entries(NODES).map(([id, n]) => (
            <rect key={id} ref={(el) => (miniRefs.current[id] = el)} width={n.w} height={HEADER + PAD * 2 + n.rows.length * ROW} rx="6" fill={n.head} />
          ))}
        </g>
      </svg>

      {full && (
        <div className="ced-toolbar" onPointerDown={(e) => e.stopPropagation()}>
          <button type="button" onClick={togglePlay} aria-label={paused ? t("Play") : t("Pause")} title={paused ? t("Play") : t("Pause")}>
            {paused ? "▶" : "❚❚"}
          </button>
          <button type="button" onClick={reset} aria-label={t("Reset layout")} title={t("Reset layout")}>↺</button>
        </div>
      )}
    </div>
  );
}
