import { useMeta } from "../components/Meta.jsx";
import { TeamGrid } from "./Team.jsx";
import { useT } from "../i18n.jsx";

const values = [
  ["Understand deeply", "Measure, read the source, write down why. Numbers always come with a method."],
  ["Build deliberately", "Take the chosen work to a working state and keep supporting it."],
  ["Performance as possibility", "Speed matters when it means bigger worlds and more things to simulate."],
  ["Open foundations", "Libraries, plugins and tools others can study, extend and reuse."],
];

export default function About() {
  const { t } = useT();
  useMeta(t("About"));
  return (
    <>
      <section className="container page">
        <p className="eyebrow">{t("About")}</p>
        <h1 className="display-4 fw-bold col-lg-9">
          {t("An independent engineering lab building simulation engines, creative tools and")}{" "}
          <span className="text-grad">{t("interactive virtual worlds.")}</span>
        </h1>
        <p className="lead text-secondary col-lg-8 mt-4">
          {t("Pfau Labs grew out of the PfauMC Minecraft server and community. Today it also makes its own engine, tools and plugins. PfauMC stays its own product with its own community.")}
        </p>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="display-6 fw-bold">{t("Team")}</h2>
            <p className="text-secondary">{t("Who works on what.")}</p>
          </div>
          <TeamGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="display-6 fw-bold section-head">{t("How we work")}</h2>
          <div className="row g-4">
            {values.map(([title, d]) => (
              <div className="col-md-6 col-lg-3" key={title}>
                <h3 className="h5 fw-bold">{t(title)}</h3>
                <p className="text-secondary">{t(d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
