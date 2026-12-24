// "From problem to solution": real problems and the projects that solve them; links from projects.yml
import { Link } from "react-router-dom";
import { project } from "../../content.js";
import { useT } from "../../i18n.jsx";
import { Reveal } from "./motion.jsx";

export default function Practice() {
  const { t } = useT();
  const rows = [
    [t("Restoring griefed builds and tracking where stolen items went."), ["PfauLabs/PfauProtect"]],
    [t("Voice chat between players who use different voice mods."), ["PfauLabs/voice-bridge"]],
    [t("Viewing 3D models of Minecraft builds right in the browser."), ["deadlysunset/pfaumcmodel"]],
    [t("Catching bugs and redundant code automatically when working with AI agents."), ["PfauLabs/tsuka", "PfauLabs/korsai", "PfauLabs/kotachi", "PfauLabs/jakiri"]],
    [t("Reusing Java and Kotlin analysis logic."), ["PfauLabs/deslop-jvm-core"]],
  ].map(([task, keys]) => [task, keys.map(project).filter(Boolean)]);

  return (
    <section className="about-section" aria-labelledby="practice">
      <div className="container">
        <Reveal className="about-head">
          <p className="about-kicker">Engineering in Practice</p>
          <h2 id="practice" className="about-h2">{t("From problem to solution")}</h2>
        </Reveal>
        <ol className="practice">
          {rows.map(([task, ps], i) => {
            const single = ps.length === 1 && ps[0];
            const href = single ? single.url || single.repoUrl : null;
            const preview = ps.find((p) => p.preview)?.preview;
            return (
              <Reveal as="li" className="practice-row" key={task} delay={i * 60}>
                <span className="practice-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="practice-task">
                  <span className="practice-label">{t("Problem")}</span>
                  <p>{task}</p>
                </div>
                <div className="practice-solution">
                  <span className="practice-label">{t("Solution")}</span>
                  <p>
                    {ps.map((p, j) => (
                      <span key={p.key}>
                        {j > 0 && ", "}
                        <a className={`practice-name${single ? " stretched" : ""}`} href={p.url || p.repoUrl} target="_blank" rel="noopener">{p.name}</a>
                      </span>
                    ))}
                  </p>
                </div>
                {preview && <img className="practice-preview" src={preview} alt="" loading="lazy" aria-hidden="true" />}
                {href ? (
                  <span className="practice-arrow" aria-hidden="true">→</span>
                ) : (
                  <Link className="practice-arrow" to="/projects?category=Developer+Tools" aria-label={t("All developer tools")}>→</Link>
                )}
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
