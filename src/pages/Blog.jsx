import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Avatar from "../components/Avatar.jsx";
import { useMeta } from "../components/Meta.jsx";
import { mdxComponents } from "../components/Mdx.jsx";
import PostCard, { PostMeta, TagPill } from "../components/PostCard.jsx";
import { authorsUsed, member, posts, tags, usage } from "../content.js";
import { useT } from "../i18n.jsx";
import NotFound from "./NotFound.jsx";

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
  const { t } = useT();
  useMeta(t("Blog"), t("Technical articles, research and experiments from the Pfau Labs engineering team."));
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase();
  const tag = params.get("tag") ?? "";
  const author = params.get("author") ?? "";
  const oldest = params.get("sort") === "oldest";
  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  let shown = posts.filter(
    (p) =>
      (!q || `${p.title} ${p.description} ${p.text}`.toLowerCase().includes(q)) &&
      (!tag || p.tags.includes(tag)) &&
      (!author || p.authors.includes(author)),
  );
  if (oldest) shown = shown.toReversed();

  return (
    <div className="container page">
      <h1 className="display-4 fw-bold">{t("Blog")}</h1>
      <p className="lead text-secondary">{t("Notes from the lab: engine, tools, worlds.")}</p>

      <form
        className="row g-2 my-4"
        role="search"
        onSubmit={(e) => {
          // A native GET submit would drop the other filters
          e.preventDefault();
          set("q", new FormData(e.currentTarget).get("q").trim());
        }}
      >
        <div className="col-12 col-lg-6">
          <input
            className="form-control search"
            type="search"
            name="q"
            key={q}
            defaultValue={q}
            placeholder={t("Search titles, descriptions and text")}
            aria-label={t("Search posts")}
          />
        </div>
        <div className="col-4 col-lg-2">
          <select className="form-select search" value={tag} onChange={(e) => set("tag", e.target.value)} aria-label={t("Tag")}>
            <option value="">{t("All tags")}</option>
            {tags.map((t) => <option key={t.name} value={t.name}>#{t.name}</option>)}
          </select>
        </div>
        <div className="col-4 col-lg-2">
          <select className="form-select search" value={author} onChange={(e) => set("author", e.target.value)} aria-label={t("Author")}>
            <option value="">{t("All authors")}</option>
            {authorsUsed.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div className="col-4 col-lg-2">
          <select className="form-select search" value={oldest ? "oldest" : ""} onChange={(e) => set("sort", e.target.value)} aria-label={t("Sort")}>
            <option value="">{t("Newest first")}</option>
            <option value="oldest">{t("Oldest first")}</option>
          </select>
        </div>
      </form>

      <div className="d-flex flex-wrap gap-2 mb-5" aria-label={t("Tags")}>
        {tags.map((t) => (
          <Link key={t.slug} className="tag-chip" to={`/blog/tags/${t.slug}`}>
            #{t.name}
            <span>{t.tagged.length}{t.mentioned.length > 0 && ` +${t.mentioned.length}`}</span>
          </Link>
        ))}
      </div>

      {shown.length ? (
        <Grid items={shown} />
      ) : (
        <p className="text-secondary">{t("Nothing found.")}</p>
      )}
    </div>
  );
}

export function Post() {
  const post = posts.find((p) => p.slug === useParams().slug);
  useMeta(post?.title, post?.description);
  const { t, date } = useT();
  const [Content, setContent] = useState(null);
  const [toc, setToc] = useState([]);
  const body = useRef(null);

  useEffect(() => {
    if (!post) return;
    let live = true;
    setContent(null);
    post.load().then((m) => live && setContent(() => m.default));
    return () => {
      live = false;
    };
  }, [post]);

  // Table of contents from the rendered headings (ids come from rehype-slug)
  useEffect(() => {
    if (!Content) return;
    setToc([...body.current.querySelectorAll("h2[id], h3[id]")].map((h) => ({
      id: h.id,
      text: h.textContent,
      level: h.tagName === "H3" ? 3 : 2,
    })));
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [Content]);

  if (!post) return <NotFound />;
  return (
    <div className="container page">
      <div className="post-layout">
        <article className="post">
          <Link to="/blog" className="link-arrow">← {t("Blog")}</Link>
          <h1 className="display-5 fw-bold mt-3">{post.title}</h1>
          <p className="lead text-secondary">{post.description}</p>
          <p className="text-secondary small">
            <PostMeta post={post} />
            {post.updated && <> · {t("Updated {date}", { date: date(post.updated) })}</>}
          </p>
          <div className="d-flex flex-wrap gap-2 mb-5">
            {post.tags.map((t) => <TagPill key={t} name={t} />)}
          </div>
          {post.cover && <img className="post-hero" src={post.cover} alt="" />}
          <div className="prose" ref={body}>
            {Content ? <Content components={mdxComponents} /> : <p className="text-secondary">{t("Loading…")}</p>}
          </div>
          <div className="post-authors mt-5 pt-4">
            {post.authors.map(member).filter(Boolean).map((m) => (
              <Link key={m.id} to={`/team/${m.id}`} className="d-flex gap-3 align-items-center mb-3">
                <Avatar m={m} size={48} />
                <span>
                  <strong className="d-block">{m.name}</strong>
                  <span className="text-secondary small">{m.role}</span>
                </span>
              </Link>
            ))}
          </div>
        </article>
        {toc.length > 1 && (
          <nav className="toc" aria-label={t("Contents")}>
            <p className="footer-h">{t("On this page")}</p>
            {toc.map((h) => (
              <a key={h.id} href={`#${h.id}`} className={`toc-${h.level}`} onClick={(e) => {
                // Router owns the URL; just scroll
                e.preventDefault();
                document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" });
                history.replaceState(history.state, "", `#${h.id}`);
              }}>
                {h.text}
              </a>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}

export function Tag() {
  const tag = tags.find((t) => t.slug === useParams().tag);
  const { t } = useT();
  useMeta(tag && `#${tag.name}`, tag && t("Pfau Labs articles about {tag}.", { tag: tag.name }));
  if (!tag) return <NotFound />;
  const { tagged, mentioned } = usage(tag.name);
  return (
    <div className="container page">
      <Link to="/blog" className="link-arrow">← {t("Blog")}</Link>
      <h1 className="display-4 fw-bold mt-3"><span className="text-grad">#</span>{tag.name}</h1>

      <h2 className="h5 text-secondary mt-5 mb-3">{t("Tagged · {n}", { n: tagged.length })}</h2>
      <Grid items={tagged} />

      {mentioned.length > 0 && (
        <>
          <h2 className="h5 text-secondary mt-5 mb-1">{t("Also mentioned in · {n}", { n: mentioned.length })}</h2>
          <p className="small text-secondary mb-3">
            {t("These posts name “{tag}” but don't have the tag. Add it to their front matter if it fits.", { tag: tag.name })}
          </p>
          <Grid items={mentioned} />
        </>
      )}
    </div>
  );
}
