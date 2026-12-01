import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { apiEnabled, fetchPosts } from "../data/api.js";
import { Cover, Meta, PageCta, Skeletons, Tags, fmtDate } from "../components/PostBits.jsx";
import NotFound from "./NotFound.jsx";

export { fmtDate };

const COPY = {
  blog: {
    title: "Blog",
    lead: "Practical guides on choosing, placing and looking after safety products.",
    empty: ["No articles yet", "New guides will appear here as soon as they are published."],
    cta: ["Not sure which product fits your site?", "Tell us where it will be used and how many you need. We will suggest what works."],
  },
  news: {
    title: "News",
    lead: "New products, partners and announcements from UNXT.",
    empty: ["No news yet", "Announcements will appear here as soon as they are published."],
    cta: ["Want to know more about something we announced?", "Ask about availability, specifications or a quote."],
  },
};

/* One page, two designs. The blog is a magazine: one large story, then a grid.
   The news page is a bulletin: the latest story in a dark panel, then a dated list grouped by month. */
export default function Posts({ kind }) {
  const [state, setState] = useState({ status: "loading", items: [], pages: 1 });
  const [page, setPage] = useState(1);
  const [tag, setTag] = useState("");
  const t = COPY[kind];

  const load = useCallback(() => {
    setState((s) => ({ ...s, status: "loading" }));
    let live = true;
    fetchPosts(kind, page, 24)
      .then((r) => { if (live) setState({ status: "ready", items: r.items, pages: r.pages }); })
      .catch(() => { if (live) setState((s) => ({ ...s, status: "error" })); });
    return () => { live = false; };
  }, [kind, page]);

  useEffect(() => { setTag(""); setPage(1); }, [kind]);
  useEffect(() => load(), [load]);
  useEffect(() => { document.title = `${t.title} | UNXT Industrial Solutions`; }, [t.title]);

  const tags = useMemo(() => [...new Set(state.items.flatMap((p) => p.tags || []))].sort(), [state.items]);
  const shown = tag ? state.items.filter((p) => p.tags?.includes(tag)) : state.items;

  if (!apiEnabled) return <NotFound />;

  return (
    <div className="pg">
      <header className="pg-head">
        <div className="wrap wrap--wide pg-head__in">
          <h1 className="pg-title">{t.title}</h1>
          <p className="pg-lead">{t.lead}</p>
        </div>
      </header>

      <div className="wrap wrap--wide pg-main">
        {kind === "blog" && tags.length > 1 && (
          <div className="chips" role="group" aria-label="Filter articles by topic">
            <button className="chip" aria-pressed={!tag} onClick={() => setTag("")}>All</button>
            {tags.map((x) => <button key={x} className="chip" aria-pressed={tag === x} onClick={() => setTag(x)}>{x}</button>)}
          </div>
        )}

        {state.status === "loading" && <Skeletons n={kind === "blog" ? 3 : 2} className={kind === "blog" ? "bl-grid" : "nw-skel"} />}

        {state.status === "error" && (
          <div className="pg-state" role="alert">
            <h2>We could not load this page</h2>
            <p>Check your connection and try again.</p>
            <button className="pg-btn pg-btn--ink" onClick={load}>Try again</button>
          </div>
        )}

        {state.status === "ready" && shown.length === 0 && (
          <div className="pg-state">
            <h2>{tag ? `Nothing tagged "${tag}"` : t.empty[0]}</h2>
            <p>{tag ? "Try another topic." : t.empty[1]}</p>
            {tag && <button className="pg-btn pg-btn--ink" onClick={() => setTag("")}>Show everything</button>}
          </div>
        )}

        {state.status === "ready" && shown.length > 0 && (kind === "blog" ? <Blog items={shown} /> : <News items={shown} />)}

        {state.pages > 1 && (
          <nav className="pager" aria-label="Pages">
            <button className="chip" disabled={page <= 1} onClick={() => setPage((n) => n - 1)}>Newer</button>
            <span>Page {page} of {state.pages}</span>
            <button className="chip" disabled={page >= state.pages} onClick={() => setPage((n) => n + 1)}>Older</button>
          </nav>
        )}
      </div>

      <PageCta title={t.cta[0]} text={t.cta[1]} />
    </div>
  );
}

function Blog({ items }) {
  const [first, ...rest] = items;
  return (
    <>
      <article className="bl-feat">
        <Cover post={first} ratio="16 / 10" priority />
        <div className="bl-feat__body">
          <Tags tags={first.tags} />
          <h2 className="bl-feat__t"><Link to={`/blog/${first.slug}`}>{first.title}</Link></h2>
          <p className="bl-feat__x">{first.excerpt}</p>
          <Meta post={first} />
          <span className="bl-more" aria-hidden="true">Read the article</span>
        </div>
      </article>

      {rest.length > 0 && (
        <div className="bl-grid">
          {rest.map((p) => (
            <article className="bl-card" key={p.id}>
              <Cover post={p} />
              <div className="bl-card__body">
                <Tags tags={p.tags} max={2} />
                <h2 className="bl-card__t"><Link to={`/blog/${p.slug}`}>{p.title}</Link></h2>
                <p>{p.excerpt}</p>
                <Meta post={p} />
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

const monthOf = (iso) => ({ key: fmtDate(iso, { month: "long", year: "numeric" }), month: fmtDate(iso, { month: "long" }), year: fmtDate(iso, { year: "numeric" }) });

export function News({ items }) {
  const [lead, ...rest] = items;
  const groups = [];
  for (const p of rest) {
    const m = monthOf(p.publishAt);
    const g = groups.find((x) => x.key === m.key);
    if (g) g.items.push(p); else groups.push({ ...m, items: [p] });
  }
  return (
    <>
      <article className="nw-lead">
        <div className="nw-lead__body">
          <p className="nw-new">Latest</p>
          <h2 className="nw-lead__t"><Link to={`/news/${lead.slug}`}>{lead.title}</Link></h2>
          <p className="nw-lead__x">{lead.excerpt}</p>
          <p className="nw-lead__d">{fmtDate(lead.publishAt)}</p>
        </div>
        <Cover post={lead} ratio="4 / 3" className="nw-lead__img" priority />
      </article>

      {groups.map((g) => (
        <section className="nw-group" key={g.key} aria-label={g.key}>
          <h2 className="nw-month">{g.month}<small>{g.year}</small></h2>
          <ul className="nw-list">
            {g.items.map((p) => (
              <li className="nw-item" key={p.id}>
                <time className="nw-day" dateTime={p.publishAt}>{fmtDate(p.publishAt, { day: "numeric" })}</time>
                <div className="nw-item__body">
                  <h3><Link to={`/news/${p.slug}`}>{p.title}</Link></h3>
                  <p>{p.excerpt}</p>
                </div>
                <Cover post={p} ratio="1 / 1" className="nw-item__img" />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
