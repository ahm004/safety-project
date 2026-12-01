import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SITUATIONS } from "../data/products.js";
import { productImg, productsForSituation, sitCover } from "../data/site.js";
import { clamp, onScroll } from "../lib/motion.js";

/* The page changes colour, product and message as you scroll through nine situations. */
const THEME = {
  traffic:   { bg: "#F7C21B", fg: "#12161A" },
  barriers:  { bg: "#E4402F", fg: "#FFFFFF" },
  speed:     { bg: "#12161A", fg: "#F7C21B" },
  corners:   { bg: "#F7C21B", fg: "#12161A" },
  screening: { bg: "#2B45C8", fg: "#FFFFFF" },
  loads:     { bg: "#E3E6E3", fg: "#12161A" },
  water:     { bg: "#0B6FA4", fg: "#FFFFFF" },
  emergency: { bg: "#1F8A57", fg: "#FFFFFF" },
  hands:     { bg: "#141E5A", fg: "#FFFFFF" },
};
const N = SITUATIONS.length;

function Scene({ s }) {
  const items = productsForSituation(s.id);
  const main = sitCover(s.id);
  const others = items.filter((p) => p.id !== main.id).slice(0, 2);
  return (
    <>
      <div className="walk__copy">
        <h3 className="walk__title">
          {s.name.split(" ").map((w, k) => (
            <span className="wline" key={k}><span style={{ "--w": k }}>{w}</span></span>
          ))}
        </h3>
        <p className="walk__risk">{s.risk}</p>
        <ul className="walk__chips">
          {items.slice(0, 4).map((p) => (
            <li key={p.id}><Link to={`/product/${p.id}`}>{p.name}</Link></li>
          ))}
          {items.length > 4 && <li className="more-n">+{items.length - 4} more</li>}
        </ul>
        <Link className="btn btn--walk" to={`/solutions/${s.id}`}>See all {items.length} products</Link>
      </div>
      <div className="walk__stage" aria-hidden="true">
        <div className="wcard wcard--main"><img src={productImg(main)} alt="" /></div>
        {others.map((p, k) => (
          <div key={p.id} className={`wcard wcard--s${k + 1}`}><img src={productImg(p)} alt="" /></div>
        ))}
      </div>
    </>
  );
}

export default function HazardWalk() {
  const ref = useRef(null);
  const [i, setI] = useState(0);

  useEffect(() => onScroll(() => {
    const el = ref.current;
    if (!el || window.innerWidth <= 900) return;
    const r = el.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const p = clamp(-r.top / total);
    setI(Math.min(N - 1, Math.floor(p * N)));
  }), []);

  function jump(k) {
    const el = ref.current;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (total * (k + 0.5)) / N, behavior: "smooth" });
  }

  const s = SITUATIONS[i];
  const th = THEME[s.id];

  return (
    <section className="walk" ref={ref} style={{ "--n": N }} aria-label="Situations on site">
      {/* Pinned version for large screens */}
      <div className="walk__pin" style={{ "--bg": th.bg, "--fg": th.fg }}>
        <p className="walk__count" aria-live="polite">
          <span>{String(i + 1).padStart(2, "0")}</span> of {String(N).padStart(2, "0")}
        </p>
        <div className="walk__scene" key={s.id}><Scene s={s} /></div>
        <ol className="walk__ticks" aria-label="Choose a situation">
          {SITUATIONS.map((x, k) => (
            <li key={x.id}>
              <button aria-label={x.name} aria-current={k === i} onClick={() => jump(k)} />
            </li>
          ))}
        </ol>
      </div>

      {/* Simple stacked version for small screens */}
      <div className="walk__stack">
        {SITUATIONS.map((x) => (
          <article key={x.id} className="walk__item" style={{ "--bg": THEME[x.id].bg, "--fg": THEME[x.id].fg }}>
            <div className="walk__scene"><Scene s={x} /></div>
          </article>
        ))}
      </div>
    </section>
  );
}
