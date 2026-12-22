import { Link } from "react-router-dom";
import { useMeta } from "../components/Meta.jsx";

export default function NotFound() {
  useMeta("Page not found");
  return (
    <div className="container page">
      <p className="eyebrow">404</p>
      <h1 className="display-4 fw-bold">This page doesn't exist.</h1>
      <p className="lead text-secondary">It may have moved, or the link has a typo.</p>
      <div className="d-flex flex-wrap gap-3 mt-4">
        <Link className="btn btn-primary" to="/">Home</Link>
        <Link className="btn btn-outline-fg" to="/blog">Blog</Link>
      </div>
    </div>
  );
}
