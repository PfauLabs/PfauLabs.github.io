import { Link } from "react-router-dom";
import PostCard from "../components/PostCard.jsx";
import { useMeta } from "../components/Meta.jsx";
import { posts } from "../content.js";
import { useT } from "../i18n.jsx";

export default function Home() {
  useMeta();
  const { t } = useT();
  return (
    <>
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container position-relative">
          <p className="eyebrow">{t("Systems · Simulation · Creativity")}</p>
          <h1 className="display-hero">
            {t("Engineered for")} <span className="text-grad">{t("imagination.")}</span>
          </h1>
          <p className="lead hero-lead">
            {t("Building the technology behind the next generation of virtual worlds.")}
          </p>
          <div className="d-flex flex-wrap gap-3 mt-4">
            <Link className="btn btn-primary btn-lg" to="/blog">{t("Read the blog")}</Link>
            <Link className="btn btn-outline-fg btn-lg" to="/about">{t("About us")}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="band">
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <h2 className="display-6 fw-bold">{t("The engine and the product, together.")}</h2>
                <p className="mb-0 opacity-75">
                  {t("The engine makes complex worlds possible, the editor makes them buildable, and Creative is where people build them together. Real players show us what to fix next.")}
                </p>
              </div>
              <div className="col-lg-5 text-lg-end">
                <Link className="btn btn-light btn-lg" to="/about">{t("About the lab")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head d-flex justify-content-between align-items-end">
            <h2 className="display-6 fw-bold mb-0">{t("From the blog")}</h2>
            <Link to="/blog" className="link-arrow">{t("All posts →")}</Link>
          </div>
          <div className="row g-4">
            {posts.slice(0, 3).map((p) => (
              <div className="col-md-4" key={p.slug}>
                <PostCard post={p} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
