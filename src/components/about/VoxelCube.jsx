// Hero visual: a slowly turning wireframe cube made of N³ voxels, a few lit in Pfau green.
// Canvas 2D, ~400 line segments per frame; the loop runs only while the canvas is on screen.
import { useEffect, useRef } from "react";
import { useInView, useReducedMotion, useThemeColors } from "./motion.jsx";

const N = 6;
// Lit voxels (grid coords 0..N-1); a short diagonal "path" plus a few strays
const LIT = [[0, 5, 0], [1, 5, 0], [2, 5, 0], [2, 4, 0], [3, 3, 1], [5, 0, 5], [5, 1, 5], [4, 2, 3]];

function project([x, y, z], yaw, pitch, size) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
  const y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
  // mild perspective; scale keeps the corner (√3 from centre, nearest k ≈ 1.33) inside the canvas
  const k = 7 / (7 + z2);
  return [size / 2 + x1 * k * size * 0.205, size / 2 + y1 * k * size * 0.205, z2];
}

export default function VoxelCube() {
  const canvas = useRef(null);
  const [wrap, visible] = useInView({ margin: "0px" });
  const colors = useThemeColors();
  const still = useReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });
  const angle = useRef({ yaw: 0.7, pitch: -0.5, tx: 0, ty: 0 });

  useEffect(() => {
    const move = (e) => {
      const r = canvas.current?.getBoundingClientRect();
      if (!r) return;
      // -1..1 relative to the canvas centre, clamped so far-away cursors don't flip the cube
      pointer.current.x = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / r.width));
      pointer.current.y = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / r.height));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const c = canvas.current;
    const ctx = c.getContext("2d");
    let raf = 0;
    const s = (v) => (v / (N / 2)) - 1; // grid coord 0..N → -1..1

    const draw = () => {
      const size = c.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (c.width !== Math.round(size * dpr)) {
        c.width = c.height = Math.round(size * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      const a = angle.current;
      const P = (p) => project(p, a.yaw + a.tx, a.pitch + a.ty, size);
      const line = (p, q, alpha) => {
        const [x1, y1] = P(p), [x2, y2] = P(q);
        ctx.strokeStyle = `rgb(${colors.fg} / ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      };
      ctx.lineWidth = 1;
      // Grid on all six faces
      for (const axis of [0, 1, 2]) {
        for (const side of [-1, 1]) {
          for (let i = 0; i <= N; i++) {
            const t = s(i);
            const u = [0, 0, 0], v = [0, 0, 0], w = [0, 0, 0], q = [0, 0, 0];
            const [b, c2] = [0, 1, 2].filter((k) => k !== axis);
            u[axis] = v[axis] = w[axis] = q[axis] = side;
            u[b] = t; u[c2] = -1; v[b] = t; v[c2] = 1;
            w[c2] = t; w[b] = -1; q[c2] = t; q[b] = 1;
            const edge = i === 0 || i === N;
            const depth = P(u)[2] + P(v)[2] > 0 ? 0.06 : 0.16; // back faces fainter
            line(u, v, edge ? 0.45 : depth);
            line(w, q, edge ? 0.45 : depth);
          }
        }
      }
      // Voxel centres inside, very faint, so the volume reads as voxels
      ctx.fillStyle = `rgb(${colors.fg} / 0.18)`;
      for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) for (let z = 0; z < N; z++) {
        const [px, py] = P([s(x + 0.5), s(y + 0.5), s(z + 0.5)]);
        ctx.fillRect(px - 0.75, py - 0.75, 1.5, 1.5);
      }
      // Lit voxels: small accent cubes
      ctx.strokeStyle = colors.accent;
      ctx.fillStyle = colors.accent;
      for (const [x, y, z] of LIT) {
        const corners = [0, 1].flatMap((i) => [0, 1].flatMap((j) => [0, 1].map((k) => [s(x + i), s(y + j), s(z + k)])));
        const pts = corners.map(P);
        ctx.globalAlpha = 0.16;
        for (const f of [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]]) {
          ctx.beginPath();
          f.forEach((i, n) => (n ? ctx.lineTo : ctx.moveTo).call(ctx, pts[i][0], pts[i][1]));
          ctx.closePath();
          ctx.fill();
        }
        ctx.globalAlpha = 0.9;
        for (const [i, j] of [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]]) {
          ctx.beginPath();
          ctx.moveTo(pts[i][0], pts[i][1]);
          ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    };

    const tick = () => {
      const a = angle.current;
      a.yaw += 0.0025;
      // ease toward the cursor tilt
      a.tx += (pointer.current.x * 0.6 - a.tx) * 0.05;
      a.ty += (pointer.current.y * 0.4 - a.ty) * 0.05;
      draw();
      raf = requestAnimationFrame(tick);
    };
    if (still || !visible) draw();
    else raf = requestAnimationFrame(tick);
    const resize = () => draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [visible, colors, still]);

  return (
    <div ref={wrap} className="voxel-cube" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
