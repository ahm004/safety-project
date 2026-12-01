import { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, productImg } from "../data/site.js";

const ROW = 40; // height of one category row, in px (matches the CSS)

/* Category index on the left, one product in the spotlight, a strip of the rest below it. */
export default function Showroom() {
  const [ci, setCi] = useState(0);
  const [pi, setPi] = useState(0);
  const cat = CATEGORIES[ci];
  const items = cat.items;
  const p = items[pi];

  const pickCat = (k) => { setCi(k); setPi(0); };
  const step = (d) => setPi((pi + d + items.length) % items.length);
  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  return (
    <div className="rng">
      <nav className="rng__cats" aria-label="Product categories">
        <ul>
          <span className="rng__mark" style={{ transform: `translateY(${ci * ROW}px)` }} aria-hidden="true" />
          {CATEGORIES.map((c, k) => (
            <li key={c.slug}>
              <button aria-current={k === ci} onClick={() => pickCat(k)}>
                <span>{c.name}</span>
                <small>{c.items.length}</small>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="rng__spot" onKeyDown={onKey}>
        <div className="rng__wipe" key={`${cat.slug}-${p.id}`} aria-hidden="true" />

        <div className="rng__body" key={p.id}>
          <div className="rng__text">
            <h3 className="rng__name"><span><span>{p.name}</span></span></h3>
            <p className="rng__code">{p.code}</p>
            <p className="rng__does">{p.does}</p>
            <div className="rng__cta">
              <Link className="btn btn--dark" to={`/product/${p.id}`}>View product</Link>
              <Link className="btn btn--line" to={`/products/${cat.slug}`}>See all {cat.name.toLowerCase()}</Link>
            </div>
          </div>
          <div className="rng__plate">
            <img src={productImg(p)} alt={p.name} />
          </div>
        </div>

        <div className="rng__bar">
          <p aria-live="polite">{pi + 1} of {items.length} in {cat.name.toLowerCase()}</p>
          <div className="rng__arrows">
            <button onClick={() => step(-1)} aria-label="Previous product">&#8592;</button>
            <button onClick={() => step(1)} aria-label="Next product">&#8594;</button>
          </div>
        </div>

        <ul className="rng__thumbs" key={cat.slug} aria-label={`Products in ${cat.name}`}>
          {items.map((x, k) => (
            <li key={x.id} style={{ "--n": k }}>
              <button aria-current={k === pi} aria-label={x.name} onClick={() => setPi(k)}>
                <img src={productImg(x)} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
