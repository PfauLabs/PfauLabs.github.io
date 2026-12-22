import logoLight from "../assets/logo-light.svg";
import logo from "../assets/logo.svg";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

const nav = [
  ["/", "Home"],
  ["/blog", "Blog"],
  ["/projects", "Projects"],
  ["/team", "Team"],
  ["/about", "About"],
];

export default function Layout() {
  const { pathname } = useLocation();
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
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav ms-auto gap-md-3">
              {nav.map(([to, label]) => (
                <li className="nav-item" key={to}>
                  <NavLink className="nav-link" to={to} end={to === "/"}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="theme-toggle ms-md-4 mt-2 mt-md-0"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title="Toggle theme"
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
                Independent engineering. Open foundations. Creative freedom.
              </p>
            </div>
            <div className="col-6 col-md-2 offset-md-1">
              <h6 className="footer-h">Lab</h6>
              <ul className="list-unstyled">
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/team">Team</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><a href="/rss.xml">RSS</a></li>
              </ul>
            </div>
            <div className="col-6 col-md-2">
              <h6 className="footer-h">Projects</h6>
              <ul className="list-unstyled">
                <li><a href="https://mc.rs/">mc.rs</a></li>
                <li><a href="https://pfaumc.io/">PfauMC</a></li>
              </ul>
            </div>
            <div className="col-6 col-md-2">
              <h6 className="footer-h">Code</h6>
              <ul className="list-unstyled">
                <li><a href="https://github.com/PfauLabs">Pfau Labs</a></li>
                <li><a href="https://github.com/PfauMC">PfauMC</a></li>
              </ul>
            </div>
          </div>
          <hr className="my-4" />
          <p className="small text-secondary mb-0">© {new Date().getFullYear()} Pfau Labs</p>
        </div>
      </footer>
    </>
  );
}
