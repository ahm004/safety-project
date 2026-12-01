import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PageBanner } from "../components/Bits.jsx";
import { Rise, Reveal } from "../components/Motion.jsx";
import { SITUATIONS } from "../data/products.js";
import { SIT_SHORT, asset } from "../data/site.js";
import { clamp, onScroll, reduced } from "../lib/motion.js";

const PILLARS = [
  { w: "Reliable.", t: "Products you can count on, shift after shift. We design for reliability, precision and durability, and keep to the quality and performance standards industry expects." },
  { w: "Resilient.", t: "Made for roads, yards, mines and plants. Spring posts bend and recover, rubber bases shrug off knocks, and coated gloves are rated against abrasion, cut, tear and puncture." },
  { w: "Redefining.", t: "Engineering and R&D drive every design. We keep improving the safety technology that makes industrial and mining sites safer and smarter." },
];

const PLACES = [
  "Road works and lane closures", "Car parks and loading bays", "Building sites", "Factories and warehouses",
  "Mines and industrial yards", "Airports, ports and depots", "Hospitals and clinics", "Banks and offices",
  "Hotels and event venues", "Schools and campuses", "Laboratories and chemical stores", "Docks, jetties and boats",
  "Gates and checkpoints",
];

const STEPS = [
  { h: "Tell us the hazard", t: "Say where you work and what could go wrong: vehicles, a blind corner, a chemical splash, a long queue." },
  { h: "We match products to it", t: "We suggest the products that deal with that hazard, from the same range, so they work together." },
  { h: "You get a clear quote", t: "Specifications, sizes and quantities, written out plainly so you can compare and decide." },
  { h: "Your team knows how to use it", t: "Every product comes with guidance on where it goes and how to use it, so the equipment actually gets used well." },
];

/* A line fills down the steps as you scroll past them. */
function Flow() {
  const ref = useRef(null);
  const [p, setP] = useState(reduced() ? 1 : 0);
  useEffect(() => {
    if (reduced()) return undefined;
    return onScroll(() => {
      const r = ref.current.getBoundingClientRect();
      setP(clamp((window.innerHeight * 0.72 - r.top) / r.height));
    });
  }, []);
  return (
    <ol className="flow" ref={ref} style={{ "--p": p }}>
      {STEPS.map((s, i) => (
        <li key={s.h} className={p > (i + 0.25) / STEPS.length ? "on" : ""}>
          <h3>{s.h}</h3>
          <p>{s.t}</p>
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  return (
    <>
      <PageBanner title="About us" crumbs={[{ label: "About us" }]} lead="Reliable. Resilient. Redefining industrial safety." />

      {/* Story + mission */}
      <section className="section">
        <div className="wrap wrap--wide split split--top">
          <div>
            <Rise>Safety built on engineering, tested in industry.</Rise>
            <p className="para">UNXT Industrial Solutions LLP is a pioneering force in industrial safety innovation. We provide a comprehensive range of products designed to protect people, assets and operations.</p>
            <p className="para">Built on a foundation of engineering excellence and R&amp;D-driven design, we specialise in advanced safety solutions that meet the highest quality and performance standards. Leading industries trust our products for their reliability, precision and durability.</p>
            <p className="para">We are committed to improving the safety technologies that make industrial and mining environments safer and smarter, and we proudly partner with Concord Helmets and Safety Products Pvt. Ltd.</p>
          </div>
          <aside className="sign" aria-labelledby="mission">
            <div className="sign__stripe" aria-hidden="true" />
            <h2 id="mission">Mission statement</h2>
            <p>To engineer superior-quality safety products through continuous research, innovation and technology-driven manufacturing. We aim to be a trusted partner for industries by delivering products that improve operational safety, sustainability and efficiency, so that every workplace stays protected, productive and progressive.</p>
          </aside>
        </div>
      </section>

      {/* Tagline explained */}
      <section className="section section--paper">
        <div className="wrap wrap--wide">
          <Rise cls="h2 h2--wide">Three words we build to.</Rise>
          <Reveal className="pillars">
            {PILLARS.map((x, k) => (
              <article key={x.w} className="pillar" style={{ "--k": k }}>
                <h3>{x.w}</h3>
                <p>{x.t}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What we supply */}
      <section className="section">
        <div className="wrap wrap--wide">
          <Rise>What we supply</Rise>
          <p className="lead">Over forty products in nine situations. Pick one to see what is in it.</p>
          <Reveal as="ul" className="sup">
            {SITUATIONS.map((s, k) => (
              <li key={s.id} style={{ "--k": k }}>
                <Link to={`/solutions/${s.id}`}>
                  <span className="sup__n">{s.name}</span>
                  <span className="sup__d">{SIT_SHORT[s.id]}</span>
                  <span className="sup__a" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Where products are used */}
      <section className="section section--paper">
        <div className="wrap wrap--wide">
          <Rise>Where our products are used</Rise>
          <p className="lead">From a building site to a hotel lobby, the places our products are made for.</p>
          <Reveal as="ul" className="places">
            {PLACES.map((x, k) => <li key={x} style={{ "--k": k }}>{x}</li>)}
          </Reveal>
        </div>
      </section>

      {/* How we work with you */}
      <section className="section">
        <div className="wrap wrap--wide flowwrap">
          <div>
            <Rise>How we work with you</Rise>
            <p className="lead">Four steps from a hazard on your site to the right equipment in your hands.</p>
            <Link className="btn btn--dark flowwrap__cta" to="/contact">Start with your hazard</Link>
          </div>
          <Flow />
        </div>
      </section>

      {/* Partnership */}
      <section className="pband">
        <div className="wrap wrap--wide pband__in">
          <div className="pband__logos">
            <img src={asset("unxt-logo-dark.png")} alt="UNXT" className="partner__unxt" />
            <span aria-hidden="true">with</span>
            <img src={asset("img/concord.png")} alt="Concord: Protecting your future" className="partner__concord" />
          </div>
          <div>
            <Rise cls="h3">In partnership with Concord</Rise>
            <p className="para">UNXT works with Concord Helmets and Safety Products Pvt. Ltd. to bring industrial safety products to the industries that depend on them.</p>
          </div>
        </div>
      </section>

      <figure className="quote">
        <blockquote><p>At the end of the day, the goals are simple: safety and security.</p></blockquote>
        <figcaption>Jodi Rell</figcaption>
      </figure>

      <section className="cta">
        <div className="wrap wrap--wide cta__in">
          <Rise cls="h2 h2--xl">Talk to our team.</Rise>
          <p className="lead">Tell us what needs protecting, or download the catalogues to browse at your own pace.</p>
          <div className="center-cta" style={{ justifyContent: "flex-start" }}>
            <Link className="btn btn--dark btn--lg" to="/contact">Get a quote</Link>
            <Link className="btn btn--line btn--lg" to="/catalogues">Download catalogues</Link>
          </div>
        </div>
      </section>
    </>
  );
}
