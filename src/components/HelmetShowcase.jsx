import { useRef } from "react";
import { Link } from "react-router-dom";
import { CONCORD_HELMETS, CONCORD_HELMET_PAGE } from "../data/concord.js";
import { asset } from "../data/site.js";
import { Rise } from "./Motion.jsx";
import { useInView } from "../lib/motion.js";

/* One helmet. Links out to the same helmet on Concord's own site. */
export function HelmetCard({ h, i = 0 }) {
  return (
    <article className="hcard" style={{ "--i": i }}>
      <a className="hcard__img" href={`${CONCORD_HELMET_PAGE}#${h.id}`} target="_blank" rel="noopener noreferrer" aria-label={`${h.name} on Concord's website`}>
        <img src={asset(`img/helmets/${h.img}`)} alt={h.name} loading="lazy" />
      </a>
      <div className="hcard__txt">
        <h3>{h.name}</h3>
        <ul className="hcard__chips">
          {h.specs.map(([k, v]) => <li key={k}><span>{k}</span> {v}</li>)}
        </ul>
        <a className="hcard__link" href={`${CONCORD_HELMET_PAGE}#${h.id}`} target="_blank" rel="noopener noreferrer">View on Concord&apos;s site</a>
      </div>
    </article>
  );
}

/* Home page section: helmets drop in on a shelf you can scroll sideways. */
export default function HelmetShowcase() {
  const track = useRef(null);
  const [ref, seen] = useInView({ threshold: 0.12 });
  const go = (d) => {
    const t = track.current;
    t.scrollBy({ left: d * Math.max(260, t.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="hlm" ref={ref} aria-label="Concord helmets">
      <div className="wrap wrap--wide">
        <div className="hlm__head">
          <div>
            <Rise cls="h2">Helmets from our partner Concord.</Rise>
            <p className="lead">Concord makes industrial, mining and fire helmets, and more. Here are some of them. Open any helmet to see it on Concord&apos;s own website.</p>
          </div>
          <div className="hlm__logo">
            <img src={asset("img/concord.png")} alt="Concord: Protecting your future" />
          </div>
        </div>

        <div className={"hlm__shelf" + (seen ? " in" : "")}>
          <ul className="hlm__track" ref={track} tabIndex={0} aria-label="Concord helmets, scroll sideways">
            {CONCORD_HELMETS.map((h, i) => (
              <li key={h.id}><HelmetCard h={h} i={i} /></li>
            ))}
          </ul>
          <div className="hlm__bar">
            <p>Photos and details from concordsafetyproducts.in</p>
            <div className="hlm__arrows">
              <button onClick={() => go(-1)} aria-label="Previous helmets">&#8592;</button>
              <button onClick={() => go(1)} aria-label="Next helmets">&#8594;</button>
            </div>
          </div>
        </div>

        <div className="hlm__cta">
          <a className="btn btn--dark btn--lg" href={CONCORD_HELMET_PAGE} target="_blank" rel="noopener noreferrer">See all helmets on Concord&apos;s site</a>
          <Link className="btn btn--line btn--lg" to="/concord">About Concord helmets</Link>
        </div>
      </div>
    </section>
  );
}
