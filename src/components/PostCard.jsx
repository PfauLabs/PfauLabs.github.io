import { Link } from "react-router-dom";
import { fmtDate, slugify } from "../posts.js";

export const TagPill = ({ name }) => (
  <Link className="tag-pill" to={`/blog/tags/${slugify(name)}`}>#{name}</Link>
);

export default function PostCard({ post }) {
  return (
    <article className="post-card h-100">
      <div className="post-cover" aria-hidden="true" />
      <div className="p-4 d-flex flex-column flex-grow-1">
        <small className="text-secondary">{fmtDate(post.date)} · {post.author}</small>
        <h3 className="h5 fw-bold mt-2">
          <Link className="stretched-link-title" to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="text-secondary flex-grow-1">{post.excerpt}</p>
        <div className="d-flex flex-wrap gap-2">
          {post.tags.map((t) => <TagPill key={t} name={t} />)}
        </div>
      </div>
    </article>
  );
}
