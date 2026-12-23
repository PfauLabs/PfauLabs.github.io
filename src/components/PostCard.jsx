import { Link } from "react-router-dom";
import { member, slugify } from "../content.js";
import { useT } from "../i18n.jsx";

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

export function PostMeta({ post }) {
  const { t, date } = useT();
  return (
    <>
      {date(post.date)} · <Authors ids={post.authors} /> · {t("{n} min read", { n: post.readingTime })}
      {post.draft && <span className="badge text-bg-warning ms-2">{t("Draft")}</span>}
    </>
  );
}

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

