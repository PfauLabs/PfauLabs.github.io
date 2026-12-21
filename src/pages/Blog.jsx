import { Link, useParams, useSearchParams } from "react-router-dom";
import PostCard, { TagPill } from "../components/PostCard.jsx";
import { fmtDate, posts, tags, usage } from "../posts.js";

const Grid = ({ items }) => (
  <div className="row g-4">
    {items.map((p) => (
      <div className="col-md-6 col-lg-4" key={p.slug}>
        <PostCard post={p} />
      </div>
    ))}
  </div>
);

export function Blog() {
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase();
  const shown = q ? posts.filter((p) => `${p.title} ${p.body}`.toLowerCase().includes(q)) : posts;

  return (
    <div className="container page">
      <h1 className="display-4 fw-bold">Blog</h1>
      <p className="lead text-secondary">Notes from the lab: engine, tools, worlds.</p>

      <form
        className="my-4"
        role="search"
        onSubmit={(e) => {
          // HashRouter: a native GET submit would drop the #/blog fragment
          e.preventDefault();
          const q = new FormData(e.currentTarget).get("q").trim();
          setParams(q ? { q } : {});
        }}
      >
        <input
          className="form-control form-control-lg search"
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search posts — find where we mentioned something"
          aria-label="Search posts"
        />
      </form>

      <div className="d-flex flex-wrap gap-2 mb-5" aria-label="Tags">
        {tags.map((t) => (
          <Link key={t.slug} className="tag-chip" to={`/blog/tags/${t.slug}`}>
            #{t.name}
            <span>{t.tagged.length}{t.mentioned.length > 0 && ` +${t.mentioned.length}`}</span>
          </Link>
        ))}
      </div>

      {shown.length ? <Grid items={shown} /> : <p className="text-secondary">Nothing found.</p>}
    </div>
  );
}

export function Post() {
  const post = posts.find((p) => p.slug === useParams().slug);
  if (!post) return <NotFound />;
  return (
    <article className="container page post">
      <Link to="/blog" className="link-arrow">← Blog</Link>
      <h1 className="display-5 fw-bold mt-3">{post.title}</h1>
      <p className="text-secondary">{fmtDate(post.date)} · {post.author}</p>
      <div className="d-flex flex-wrap gap-2 mb-5">
        {post.tags.map((t) => <TagPill key={t} name={t} />)}
      </div>
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}

export function Tag() {
  const tag = tags.find((t) => t.slug === useParams().tag);
  if (!tag) return <NotFound />;
  const { tagged, mentioned } = usage(tag.name);
  return (
    <div className="container page">
      <Link to="/blog" className="link-arrow">← Blog</Link>
      <h1 className="display-4 fw-bold mt-3"><span className="text-grad">#</span>{tag.name}</h1>

      <h2 className="h5 text-secondary mt-5 mb-3">Tagged · {tagged.length}</h2>
      <Grid items={tagged} />

      {mentioned.length > 0 && (
        <>
          <h2 className="h5 text-secondary mt-5 mb-1">Also mentioned in · {mentioned.length}</h2>
          <p className="small text-secondary mb-3">
            These posts name “{tag.name}” but don't have the tag. Add it to their front matter if it fits.
          </p>
          <Grid items={mentioned} />
        </>
      )}
    </div>
  );
}

const NotFound = () => (
  <div className="container page">
    <h1 className="display-5 fw-bold">Not found</h1>
    <Link to="/blog">Back to the blog</Link>
  </div>
);

