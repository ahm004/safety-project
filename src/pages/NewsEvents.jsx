import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { apiEnabled, fetchPosts } from "../data/api.js";
import { PageCta, Skeletons } from "../components/PostBits.jsx";
import { News } from "./Posts.jsx";
import { EventsBlock } from "./Events.jsx";
import NotFound from "./NotFound.jsx";

/* One page for both: announcements and events. The chips switch between everything, news only
   and events only, and the choice lives in the address (?show=events) so it can be linked. */
const SHOWS = [["all", "All"], ["news", "News"], ["events", "Events"]];

export default function NewsEvents() {
  const [sp, setSp] = useSearchParams();
  const show = ["news", "events"].includes(sp.get("show")) ? sp.get("show") : "all";
  const [state, setState] = useState({ status: "loading", news: [], events: [] });

  const load = useCallback(() => {
    setState((s) => ({ ...s, status: "loading" }));
    let live = true;
    Promise.allSettled([fetchPosts("news", 1, 24), fetchPosts("events", 1, 50)]).then(([n, e]) => {
      if (!live) return;
      if (n.status === "rejected" && e.status === "rejected") return setState({ status: "error", news: [], events: [] });
      setState({ status: "ready", news: n.value?.items || [], events: e.value?.items || [] });
    });
    return () => { live = false; };
  }, []);
  useEffect(() => load(), [load]);
  useEffect(() => { document.title = "News and events | UNXT Industrial Solutions"; }, []);

  if (!apiEnabled) return <NotFound />;
  const choose = (v) => setSp(v === "all" ? {} : { show: v }, { replace: true });
  const { news, events } = state;
  const both = show === "all";
  const nothing = state.status === "ready" && ((both && !news.length && !events.length) || (show === "news" && !news.length));

  return (
    <div className="pg">
      <header className="pg-head">
        <div className="wrap wrap--wide pg-head__in">
          <h1 className="pg-title pg-title--long">News &amp; events</h1>
          <p className="pg-lead">Announcements, exhibitions, product demonstrations and safety days from UNXT.</p>
        </div>
      </header>

      <div className="wrap wrap--wide pg-main">
        <div className="chips" role="group" aria-label="Show">
          {SHOWS.map(([v, label]) => <button key={v} className="chip" aria-pressed={show === v} onClick={() => choose(v)}>{label}</button>)}
        </div>

        {state.status === "loading" && <Skeletons n={2} className="nw-skel" />}

        {state.status === "error" && (
          <div className="pg-state" role="alert">
            <h2>We could not load this page</h2>
            <p>Check your connection and try again.</p>
            <button className="pg-btn pg-btn--ink" onClick={load}>Try again</button>
          </div>
        )}

        {nothing && (
          <div className="pg-state">
            <h2>Nothing here yet</h2>
            <p>New announcements and events will appear here as soon as they are published.</p>
          </div>
        )}

        {state.status === "ready" && show !== "events" && news.length > 0 && (
          <section aria-label="News">
            {both && events.length > 0 && <h2 className="ev-title">News</h2>}
            <News items={news} />
          </section>
        )}

        {state.status === "ready" && show !== "news" && (events.length > 0 || show === "events") && (
          <EventsBlock items={events} showEmpty={show === "events"} heading={both ? "Events" : ""} />
        )}
      </div>

      <PageCta title="Want to know more, or meet us?" text="Ask about a product we announced, or invite us to visit your site. We will reply with availability and a quote." />
    </div>
  );
}
