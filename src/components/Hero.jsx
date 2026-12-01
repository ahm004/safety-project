import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { heroImg, asset } from "../data/site.js";

/* h = cone height as a share of the cone row, so the set looks like a real mix of sizes. */
const CONES = [
  { n: "fsp01", h: 100, fall: -78 },
  { n: "tc750", h: 74, fall: 84 },
  { n: "tc750m", h: 88, fall: -82 },
  { n: "psp01", h: 96, fall: 80 },
  { n: "tc750r", h: 84, fall: -86 },
];

/* Outer element drops in once. Inner image wobbles on hover and topples when clicked. */
function Cone({ n, h, fall, i }) {
  const [down, setDown] = useState(false);
  const t = useRef(null);
  function knock() {
    if (down) return;
    setDown(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => setDown(false), 1500);
  }
  return (
    <div className="cone" style={{ "--i": i, height: `${h}%` }} aria-hidden="true" onClick={knock}>
      <img className={down ? "is-down" : ""} style={{ "--fall": `${fall}deg` }} src={heroImg(n)} alt="" draggable="false" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="heroTitle">
      <div className="hero__grid">
        <div className="hero__text">
          <h1 id="heroTitle" className="hero__title">
            {["Reliable.", "Resilient.", "Redefining", "Industrial safety."].map((l, k) => (
              <span className="hl" key={l}><span style={{ "--n": k }}>{l}</span></span>
            ))}
          </h1>
          <div className="hero__copy">
            <p>Over forty safety products for roads, car parks, sites, water, workshops and hands, with plain guidance on where each one goes and how to use it.</p>
            <div className="hero__actions">
              <Link className="btn btn--dark" to="/products">Find the right product</Link>
              <Link className="btn btn--line" to="/solutions">Browse by situation</Link>
            </div>
            <Link to="/concord" className="hero__partner">
              <span>In partnership with</span>
              <img src={asset("img/concord.png")} alt="Concord: Protecting your future" />
            </Link>
          </div>
        </div>

        <div className="scene" aria-hidden="true">
          <div className="scene__disc" />
          <div className="cones">
            {CONES.map((c, i) => <Cone key={c.n} {...c} i={i} />)}
          </div>
          <div className="scene__road"><div className="road__line" /></div>
        </div>
      </div>
    </section>
  );
}
