import { Link } from "react-router-dom";
import { useMeta } from "../components/Meta.jsx";
import { useT } from "../i18n.jsx";

export default function NotFound() {
  const { t } = useT();
  useMeta(t("Page not found"));
  return (
    <div className="container page">
      <p className="eyebrow">404</p>
      <h1 className="display-4 fw-bold">{t("This page doesn't exist.")}</h1>
      <p className="lead text-secondary">{t("It may have moved, or the link has a typo.")}</p>
      <div className="d-flex flex-wrap gap-3 mt-4">
        <Link className="btn btn-primary" to="/">{t("Home")}</Link>
        <Link className="btn btn-outline-fg" to="/blog">{t("Blog")}</Link>
      </div>
    </div>
  );
}
