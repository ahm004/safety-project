import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Markdown } from "../lib/markdown.jsx";
import { apiEnabled, fetchPost, fetchPosts } from "../data/api.js";
import { Cover, EventCard, Meta, PageCta, Pin, Skeletons, Tags, fmtDate, fmtRange, isUpcoming } from "../components/PostBits.jsx";
import NotFound from "./NotFound.jsx";

/* A single blog article or news item, with a few more to read at the end. */
export default function Post({ kind }) {
  const { slug } = useParams();
  const [state, setState] = useState({ status: "loading", post: null });
  const [more, setMore] = useState([]);
  const label = kind === "news" ? "News" : kind === "events" ? "Events" : "Blog";

  useEffect(() => {
    if (!apiEnabled) return undefined;
    let live = true;
    setState({ status: "loading", post: null });
    setMore([]);
    fetchPost(kind, slug)
      .then((post) => {
        if (!live) return;
        setState({ status: "ready", post });
        document.title = `${post.title} | UNXT Industrial Solutions`;
        fetchPosts(kind, 1, kind === "events" ? 20 : 4).then((r) => { if (live) setMore(r.items.filter((p) => p.slug !== slug && (kind !== "events" || isUpcoming(p))).slice(0, 3)); }).catch(() => {});
      })
      .catch((e) => { if (live) setState({ status: e.status === 404 ? "missing" : "error", post: null }); });
    return () => { live = false; };
  }, [kind, slug]);

  if (!apiEnabled || state.status === "missing") return <NotFound />;
  const p = state.post;

  return (
    <div className="pg">
      <header className="ar-head">
        <div className="wrap ar-wrap">
          <nav className="ar-crumbs" aria-label="Breadcrumb">
            <Link to={`/${kind}`}>{label}</Link>
          </nav>
          {p && (
            <>
              <Tags tags={p.tags} max={4} />
              <h1 className="ar-title">{p.title}</h1>
              {p.excerpt && <p className="ar-lead">{p.excerpt}</p>}
              {kind === "events" ? (
                <p className="ar-when"><strong>{fmtRange(p.eventDate, p.eventEnd)}</strong>{p.location && <span><Pin />{p.location}</span>}</p>
              ) : (
                <p className="ar-by">
                  {p.author && <span>By {p.author}</span>}
                  <span>{fmtDate(p.publishAt)}</span>
                  <span>{Math.max(1, Math.round(p.body.split(/\s+/).filter(Boolean).length / 200))} min read</span>
                </p>
              )}
            </>
          )}
        </div>
      </header>

      <div className="wrap ar-wrap">
        {state.status === "loading" && <Skeletons n={1} className="ar-skel" />}
        {state.status === "error" && (
          <div className="pg-state" role="alert">
            <h2>We could not load this page</h2>
            <p>Check your connection and try again.</p>
            <Link className="pg-btn pg-btn--ink" to={`/${kind}`}>Back to {label.toLowerCase()}</Link>
          </div>
        )}
        {p && (
          <>
            <Cover post={p} ratio="16 / 8" className="ar-cover" priority />
            <div className="ar-body"><Markdown source={p.body} /></div>
            <p className="ar-end"><Link className="pg-btn pg-btn--ink" to={`/${kind}`}>Back to {label.toLowerCase()}</Link></p>
          </>
        )}
      </div>

      {more.length > 0 && (
        <section className="ar-more">
          <div className="wrap wrap--wide">
            <h2 className="ar-more__h">{kind === "news" ? "More news" : kind === "events" ? "More events" : "More to read"}</h2>
            <div className="bl-grid">
              {more.map((x) => kind === "events" ? <EventCard ev={x} key={x.id} /> : (
                <article className="bl-card" key={x.id}>
                  <Cover post={x} />
                  <div className="bl-card__body">
                    <Tags tags={x.tags} max={2} />
                    <h3 className="bl-card__t"><Link to={`/${kind}/${x.slug}`}>{x.title}</Link></h3>
                    <p>{x.excerpt}</p>
                    <Meta post={x} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <PageCta
        title={kind === "news" ? "Want to know more about this?" : kind === "events" ? "Want to meet us there?" : "Need help choosing a product?"}
        text="Tell us where it will be used and how many you need. We will reply with availability and a quote."
      />
    </div>
  );
}
