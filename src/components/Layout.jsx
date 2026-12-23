import logoLight from "../assets/logo-light.svg";
import logo from "../assets/logo.svg";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { LANGS, useT } from "../i18n.jsx";

const nav = [
  ["/", "Home"],
  ["/blog", "Blog"],
  ["/projects", "Projects"],
  ["/team", "Team"],
  ["/about", "About"],
];

export default function Layout() {
  const { pathname } = useLocation();
  const { t, lang, setLang } = useT();
  const [theme, setTheme] = useState(document.documentElement.dataset.bsTheme);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.bsTheme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {} // storage blocked: theme still switches, just isn't remembered
  };
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0); // keep #heading deep links
  }, [pathname]);

  return (
    <>
      <nav className="navbar navbar-expand-md sticky-top site-nav">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src={logo} alt="Pfau Labs" height="28" className="logo-dark" />
            <img src={logoLight} alt="Pfau Labs" height="28" className="logo-light" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label={t("Toggle navigation")}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto gap-md-3">
              {nav.map(([to, label]) => (
                <li className="nav-item" key={to}>
                  <NavLink className="nav-link" to={to} end={to === "/"}>
                    {t(label)}
                  </NavLink>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="theme-toggle ms-md-4 mt-2 mt-md-0"
              onClick={toggleTheme}
              aria-label={t(theme === "dark" ? "Switch to light theme" : "Switch to dark theme")}
              title={t("Toggle theme")}
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <a
              className="btn btn-fg btn-sm ms-md-3 mt-2 mt-md-0"
              href="https://github.com/PfauLabs"
              target="_blank"
              rel="noopener"
            >
              GitHub
            </a>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer py-5 mt-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-5">
              <img src={logo} alt="Pfau Labs" height="32" className="logo-dark mb-3" />
              <img src={logoLight} alt="Pfau Labs" height="32" className="logo-light mb-3" />
              <p className="text-secondary mb-0">
                {t("Independent engineering. Open foundations. Creative freedom.")}
              </p>
            </div>
            <div className="col-6 col-md-2 offset-md-1">
              <h6 className="footer-h">{t("Lab")}</h6>
              <ul className="list-unstyled">
                <li><Link to="/blog">{t("Blog")}</Link></li>
                <li><Link to="/projects">{t("Projects")}</Link></li>
                <li><Link to="/team">{t("Team")}</Link></li>
                <li><Link to="/about">{t("About")}</Link></li>
                <li><a href="/rss.xml">RSS</a></li>
              </ul>
            </div>
            <div className="col-6 col-md-2">
              <h6 className="footer-h">{t("Projects")}</h6>
              <ul className="list-unstyled">
                <li><a href="https://mc.rs/">mc.rs</a></li>
                <li><a href="https://pfaumc.io/">PfauMC</a></li>
              </ul>
            </div>
            <div className="col-6 col-md-2">
              <h6 className="footer-h">{t("Code")}</h6>
              <ul className="list-unstyled">
                <li><a href="https://github.com/PfauLabs">Pfau Labs</a></li>
                <li><a href="https://github.com/PfauMC">PfauMC</a></li>
              </ul>
            </div>
          </div>
          <hr className="my-4" />
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <p className="small text-secondary mb-0">© {new Date().getFullYear()} Pfau Labs</p>
            <div className="lang-switch small" role="group" aria-label={t("Language")}>
              {Object.entries(LANGS).map(([code, name]) => (
                <button key={code} type="button" lang={code} aria-pressed={lang === code} onClick={() => setLang(code)}>
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
