// "Lab in numbers": counts come from build-time data (projects.yml, team/, github.json), never fetched live
import { useEffect, useRef, useState } from "react";
import { labStats } from "../../content.js";
import { useT } from "../../i18n.jsx";
import { useInView, useReducedMotion } from "./motion.jsx";

function Counter({ to, run }) {
  const [n, setN] = useState(0);
  const still = useReducedMotion();
  const done = useRef(null); // the target already shown in full: never count it up again
  useEffect(() => {
    if (!run) return;
    if (still || done.current === to) {
      done.current = to;
      return setN(to);
    }
    const start = performance.now();
    let raf = requestAnimationFrame(function step(now) {
      const k = Math.min(1, (now - start) / 1200);
      setN(Math.round(to * (1 - (1 - k) ** 3))); // ease-out
      if (k < 1) raf = requestAnimationFrame(step);
      else done.current = to;
    });
    return () => cancelAnimationFrame(raf);
  }, [to, run, still]);
  return n.toLocaleString();
}

export default function Stats() {
  const { t } = useT();
  const [ref, seen] = useInView({ once: true });
  const items = [
    [labStats.projects, t("Projects")],
    [labStats.members, t("Team members")],
    [labStats.stars, t("GitHub stars")],
    [labStats.languages, t("Languages")],
  ].filter(([v]) => v > 0);
  if (!items.length) return null;
  return (
    <section className="about-stats" aria-label={t("Lab in numbers")}>
      <div className="container">
        <p className="about-kicker">{t("Lab in numbers")}</p>
        <dl ref={ref} className="about-stats-row">
          {items.map(([v, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><Counter to={v} run={seen} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
