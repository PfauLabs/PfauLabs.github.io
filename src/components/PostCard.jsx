import { Link } from "react-router-dom";
import { fmtDate, member, slugify } from "../content.js";

export const TagPill = ({ name }) => (
  <Link className="tag-pill" to={`/blog/tags/${slugify(name)}`}>#{name}</Link>
);

export const Authors = ({ ids }) =>
  ids.map((id, i) => (
    <span key={id}>
      {i > 0 && ", "}
      <Link className="author-link" to={`/team/${id}`}>{member(id)?.name ?? id}</Link>
    </span>
  ));

export const PostMeta = ({ post }) => (
  <>
    {fmtDate(post.date)} · <Authors ids={post.authors} /> · {post.readingTime} min read
    {post.draft && <span className="badge text-bg-warning ms-2">Draft</span>}
  </>
);

export default function PostCard({ post }) {
  return (
    <article className="post-card h-100">
      {post.cover ? (
        <img className="post-cover" src={post.cover} alt="" loading="lazy" />
      ) : (
        <div className="post-cover" aria-hidden="true" />
      )}
      <div className="p-4 d-flex flex-column flex-grow-1">
        <small className="text-secondary"><PostMeta post={post} /></small>
        <h3 className="h5 fw-bold mt-2">
          <Link className="stretched-link-title" to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="text-secondary flex-grow-1">{post.description}</p>
        <div className="d-flex flex-wrap gap-2">
          {post.tags.map((t) => <TagPill key={t} name={t} />)}
        </div>
      </div>
    </article>
  );
}

// Catalog row: denser than a card, reads like an index of articles
export const PostRow = ({ post }) => (
  <article className="post-row">
    <div className="post-row-date text-secondary small">{fmtDate(post.date)}</div>
    <div>
      <h2 className="h5 fw-bold mb-1">
        <Link className="stretched-link-title" to={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="text-secondary mb-2">{post.description}</p>
      <div className="d-flex flex-wrap gap-2 align-items-center small text-secondary">
        <span><Authors ids={post.authors} /> · {post.readingTime} min read</span>
        {post.draft && <span className="badge text-bg-warning">Draft</span>}
        {post.tags.map((t) => <TagPill key={t} name={t} />)}
      </div>
    </div>
  </article>
);
