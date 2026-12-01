import { useMemo } from "react";
import { Link, Navigate } from "react-router-dom";
import { Cover, EventCard, Pin, fmtRange, isUpcoming } from "../components/PostBits.jsx";

/* The events part of the "News and events" page: the next event large, the rest of the upcoming
   ones as cards with a date badge, and past events as a quiet list. `items` come from the admin's Events module. */
export function EventsBlock({ items, showEmpty = false, heading = "" }) {
  const { upcoming, past } = useMemo(() => ({
    upcoming: items.filter(isUpcoming).sort((a, b) => a.eventDate.localeCompare(b.eventDate)),
    past: items.filter((e) => !isUpcoming(e)).sort((a, b) => b.eventDate.localeCompare(a.eventDate)),
  }), [items]);
  const [next, ...more] = upcoming;

  return (
    <section className="ev-block" id="events" aria-label="Events">
      {heading && <h2 className="ev-title">{heading}</h2>}

      {upcoming.length === 0 && showEmpty && (
        <div className="pg-state pg-state--wide">
          <h2>No events are scheduled right now</h2>
          <p>When we announce an exhibition or a demonstration, it will be listed here. To hear about one first, or to ask for a visit to your site, write to us.</p>
          <div className="pg-actions"><Link className="pg-btn pg-btn--ink" to="/contact">Contact us</Link></div>
        </div>
      )}

      {next && (
        <article className="ev-next">
          <Cover post={next} ratio="3 / 2" />
          <div className="ev-next__body">
            <p className="ev-flag">Next event</p>
            <p className="ev-next__when">{fmtRange(next.eventDate, next.eventEnd)}</p>
            <h3 className="ev-next__t"><Link to={`/events/${next.slug}`}>{next.title}</Link></h3>
            {next.location && <p className="ev-where"><Pin />{next.location}</p>}
            <p className="ev-next__x">{next.excerpt}</p>
            <span className="bl-more" aria-hidden="true">See the details</span>
          </div>
        </article>
      )}

      {more.length > 0 && (
        <>
          <h3 className="ev-h">Coming up</h3>
          <div className="bl-grid ev-grid">{more.map((e) => <EventCard ev={e} key={e.id} />)}</div>
        </>
      )}

      {past.length > 0 && (
        <div className="ev-past">
          <h3 className="ev-h">Past events</h3>
          <ul>
            {past.map((e) => (
              <li key={e.id}>
                <time dateTime={e.eventDate}>{fmtRange(e.eventDate, e.eventEnd)}</time>
                <Link to={`/events/${e.slug}`}>{e.title}</Link>
                <span>{e.location}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* Old address. Events now live on the combined page. */
export default function Events() {
  return <Navigate to="/news?show=events" replace />;
}
