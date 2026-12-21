const team = [
  {
    name: "Andrey Pfau",
    role: "Founder",
    focus: "mc.rs engine, infrastructure, PfauMC",
    projects: ["mc.rs", "PfauMC", "PfauProtect"],
  },
];

const values = [
  ["Understand deeply", "Measure, read the source, write down why. Numbers always come with a method."],
  ["Build deliberately", "Take the chosen work to a working state and keep supporting it."],
  ["Performance as possibility", "Speed matters when it means bigger worlds and more things to simulate."],
  ["Open foundations", "Libraries, plugins and tools others can study, extend and reuse."],
];

const initials = (n) => n.split(" ").map((w) => w[0]).join("");

export default function About() {
  return (
    <>
      <section className="container page">
        <p className="eyebrow">About</p>
        <h1 className="display-4 fw-bold col-lg-9">
          An independent engineering lab building simulation engines, creative tools and{" "}
          <span className="text-grad">interactive virtual worlds.</span>
        </h1>
        <p className="lead text-secondary col-lg-8 mt-4">
          Pfau Labs grew out of the PfauMC Minecraft server and community. Today it also makes its own
          engine, tools and plugins. PfauMC stays its own product with its own community.
        </p>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 className="display-6 fw-bold">Team</h2>
            <p className="text-secondary">Who works on what.</p>
          </div>
          <div className="row g-4">
            {team.map((m, i) => (
              <div className="col-sm-6 col-lg-4" key={i}>
                <div className="person h-100">
                  <span className={`avatar grad-${["green", "violet", "orange", "blue"][i % 4]}`}>
                    {initials(m.name)}
                  </span>
                  <h3 className="h5 fw-bold mb-0 mt-3">
                    {m.name}
                  </h3>
                  <p className="text-primary mb-2">{m.role}</p>
                  <p className="text-secondary small">{m.focus}</p>
                  <div className="d-flex flex-wrap gap-2">
                    {m.projects.map((p) => <span className="tag-pill" key={p}>{p}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="display-6 fw-bold section-head">How we work</h2>
          <div className="row g-4">
            {values.map(([t, d]) => (
              <div className="col-md-6 col-lg-3" key={t}>
                <h3 className="h5 fw-bold">{t}</h3>
                <p className="text-secondary">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
