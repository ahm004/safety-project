import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS, GLOVE_SCALE } from "../data/products.js";
import { productImg } from "../data/site.js";

const GLOVES = PRODUCTS.filter((p) => p.glove);

export default function GloveExplorer() {
  const [id, setId] = useState(GLOVES[0].id);
  const [on, setOn] = useState(false);
  const g = GLOVES.find((x) => x.id === id);

  // Bars fill after each change so the movement answers the click.
  useEffect(() => {
    setOn(false);
    const a = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)));
    return () => cancelAnimationFrame(a);
  }, [id]);

  return (
    <div className="gx">
      <div className="gx__intro">
        <dl className="legend">
          {GLOVE_SCALE.map((s) => (
            <div key={s.key}><dt>{s.label}</dt><dd>{s.plain}. Scored out of {s.max}.</dd></div>
          ))}
        </dl>
        <p className="gx__note">All four gloves are rated level 1 or 2 for blade cut. They suit handling and gripping. For sharp blades or sheet-metal edges, ask us for a higher-rated glove.</p>
      </div>

      <div className="gx__stage">
        <div className="tabs" role="tablist" aria-label="Gloves">
          {GLOVES.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === id} onClick={() => setId(x.id)}>{x.name}</button>
          ))}
        </div>
        <div className="gx__panel" role="tabpanel">
          <div className="gx__pic"><img src={productImg(g)} alt={`${g.name} gloves, front and back`} /></div>
          <div>
            <h3>{g.name}</h3>
            <p className="gx__does">{g.does}</p>
            <div className="meter">
              {GLOVE_SCALE.map((s) => {
                const v = g.meter[s.key];
                return (
                  <div key={s.key} className="meter__row" role="img" aria-label={`${s.label} level ${v} out of ${s.max}`}>
                    <div className="meter__lab"><span>{s.label}</span><span>{v} / {s.max}</span></div>
                    <div className="meter__bars" style={{ gridTemplateColumns: `repeat(${s.max}, 1fr)` }}>
                      {Array.from({ length: s.max }, (_, k) => (
                        <i key={k} className={on && k < v ? "on" : ""} style={{ "--b": k }} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <h4>Where it is used</h4>
            <ul className="chips">{g.where.map((w) => <li key={w}>{w}</li>)}</ul>
            <Link className="btn gx__more" to={`/product/${g.id}`}>Specifications and care</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
