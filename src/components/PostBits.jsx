import { useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "../data/site.js";

/* Small pieces shared by the blog and news pages. */

export const fmtDate = (iso, opts = { day: "numeric", month: "long", year: "numeric" }) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-IN", opts);
};

/** About 200 words a minute. Used for the "4 min read" note on articles. */
export const readTime = (text = "") => Math.max(1, Math.round(String(text).split(/\s+/).filter(Boolean).length / 200));

const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

/* An article with no cover picture still gets one: a cut-out photo from the site on a soft tint.
   The tint and photo are picked from the article's slug, so they stay the same on every visit. */
const TINTS = ["slate", "stone", "sage", "mist", "blush"];
const ROAD = ["hero/tc750m", "hero/fsp01", "hero/psp01", "hero/tc750r", "hero/cmp01", "hero/tc750"];
const HELMETS = ["helmets/hdpe-blue-safety-helmet", "helmets/frp-mining-helmet", "helmets/fireman-safety-helmet", "helmets/hdpe-white-safety-helmet", "helmets/frp-steel-industry-safety-helmet", "helmets/red-frp-fire-fighter-helmet"];

export function Cover({ post, ratio = "3 / 2", className = "", priority = false }) {
  const [broken, setBroken] = useState(false);
  const style = { aspectRatio: ratio };
  if (post.cover && !broken) {
    return (
      <div className={`cv ${className}`} style={style}>
        <img src={post.cover} alt="" loading={priority ? "eager" : "lazy"} decoding="async" onError={() => setBroken(true)} />
      </div>
    );
  }
  const h = hash(post.slug || post.title);
  const text = `${post.title} ${(post.tags || []).join(" ")}`.toLowerCase();
  const pool = /helmet|concord|head protection/.test(text) ? HELMETS : ROAD;
  return (
    <div className={`cv cv--fallback cv--${TINTS[h % TINTS.length]} ${className}`} style={style} aria-hidden="true">
      <img src={asset(`img/${pool[(h >>> 3) % pool.length]}.webp`)} alt="" loading={priority ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}

export const Tags = ({ tags = [], max = 3 }) =>
  tags.length ? <ul className="tagrow">{tags.slice(0, max).map((t) => <li key={t} className="tg">{t}</li>)}</ul> : null;

export const Meta = ({ post }) => (
  <p className="meta2">
    <span>{fmtDate(post.publishAt)}</span>
    {post.readMinutes || post.body ? <span>{post.readMinutes || readTime(post.body)} min read</span> : null}
  </p>
);

/** Closing band at the bottom of the blog and news pages. */
export function PageCta({ title, text }) {
  return (
    <section className="pg-cta">
      <div className="wrap wrap--wide pg-cta__in">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="pg-btn" to="/contact">Talk to our team</Link>
      </div>
    </section>
  );
}

export function Skeletons({ n = 3, className = "" }) {
  return (
    <div className={className} aria-busy="true" aria-live="polite">
      <span className="sr">Loading</span>
      {Array.from({ length: n }, (_, i) => (
        <div className="sk" key={i}><i className="sk__img" /><i className="sk__l" /><i className="sk__l sk__l--s" /></div>
      ))}
    </div>
  );
}

/* ---- Events ---- */
// "2031-03-10" is a calendar day, not a moment in time. Reading it as local time avoids showing the day before.
const dayOf = (s) => { const [y, m, d] = String(s).split("-").map(Number); return new Date(y, (m || 1) - 1, d || 1); };
export const todayKey = () => new Date().toLocaleDateString("en-CA");
export const isUpcoming = (e) => (e.eventEnd || e.eventDate) >= todayKey();
const L = (s, o) => dayOf(s).toLocaleDateString("en-IN", o);

/** "10 March 2031", "10 to 12 March 2031" or "30 March to 2 April 2031". */
export function fmtRange(start, end) {
  if (!start) return "";
  if (!end || end === start) return L(start, { day: "numeric", month: "long", year: "numeric" });
  const a = dayOf(start), b = dayOf(end);
  if (a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()) return `${a.getDate()} to ${L(end, { day: "numeric", month: "long", year: "numeric" })}`;
  if (a.getFullYear() === b.getFullYear()) return `${L(start, { day: "numeric", month: "long" })} to ${L(end, { day: "numeric", month: "long", year: "numeric" })}`;
  return `${L(start, { day: "numeric", month: "long", year: "numeric" })} to ${L(end, { day: "numeric", month: "long", year: "numeric" })}`;
}

export const Pin = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
);

/** Small white date badge that sits on a picture. */
export const DateBadge = ({ date }) => (
  <time className="ev-date" dateTime={date}><b>{L(date, { day: "numeric" })}</b><span>{L(date, { month: "short" })}</span></time>
);

export function EventCard({ ev }) {
  return (
    <article className="ev-card">
      <div className="ev-card__pic">
        <Cover post={ev} ratio="3 / 2" />
        <DateBadge date={ev.eventDate} />
      </div>
      <div className="ev-card__body">
        {ev.location && <p className="ev-where"><Pin />{ev.location}</p>}
        <h3 className="ev-card__t"><Link to={`/events/${ev.slug}`}>{ev.title}</Link></h3>
        <p className="ev-card__x">{ev.excerpt}</p>
        <p className="ev-when">{fmtRange(ev.eventDate, ev.eventEnd)}</p>
      </div>
    </article>
  );
}
