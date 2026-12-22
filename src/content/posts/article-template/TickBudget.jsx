import { useState } from "react";

// Example of an article-local interactive chart: plain React + SVG, no chart library.
// Illustrative numbers, not a benchmark.
const W = 640;
const H = 260;
const PAD = 36;
const MAX_N = 20000;
const BUDGET = 50; // ms per tick at 20 TPS

export default function TickBudget() {
  const [cost, setCost] = useState(2); // µs per entity
  const base = 1;
  const t = (n) => base + (n * cost) / 1000;
  const maxT = Math.max(BUDGET * 1.4, t(MAX_N));
  const x = (n) => PAD + (n / MAX_N) * (W - 2 * PAD);
  const y = (ms) => H - PAD - (ms / maxT) * (H - 2 * PAD);
  const fits = Math.floor(((BUDGET - base) * 1000) / cost);

  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tick time versus entity count" style={{ width: "100%" }}>
        <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="currentColor" opacity="0.3" />
        <line x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} stroke="currentColor" opacity="0.3" />
        <line x1={PAD} x2={W - PAD} y1={y(BUDGET)} y2={y(BUDGET)} stroke="#ff318c" strokeDasharray="6 4" />
        <text x={W - PAD} y={y(BUDGET) - 6} textAnchor="end" fontSize="12" fill="#ff318c">50 ms budget</text>
        <line x1={x(0)} y1={y(t(0))} x2={x(MAX_N)} y2={y(t(MAX_N))} stroke="#21d789" strokeWidth="3" />
        <text x={PAD} y={H - 10} fontSize="12" fill="currentColor" opacity="0.6">0</text>
        <text x={W - PAD} y={H - 10} fontSize="12" fill="currentColor" opacity="0.6" textAnchor="end">
          {MAX_N.toLocaleString("en")} entities
        </text>
      </svg>
      <label className="d-flex gap-3 align-items-center small">
        <span className="text-nowrap">Cost per entity: <strong>{cost.toFixed(1)} µs</strong></span>
        <input type="range" className="form-range flex-grow-1" min="0.5" max="6" step="0.1" value={cost}
          onChange={(e) => setCost(Number(e.target.value))} />
      </label>
      <figcaption>About {fits.toLocaleString("en")} entities fit in one tick.</figcaption>
    </figure>
  );
}
