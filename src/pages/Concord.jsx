import { Link } from "react-router-dom";
import { PageBanner } from "../components/Bits.jsx";
import { Rise, Reveal } from "../components/Motion.jsx";
import HelmetAnatomy from "../components/Helmet.jsx";
import Flow from "../components/Flow.jsx";
import { CONCORD_HELMETS, CONCORD_SITE, CONCORD_HELMET_PAGE } from "../data/concord.js";
import { HelmetCard } from "../components/HelmetShowcase.jsx";
import { asset } from "../data/site.js";

const FACTS = [
  { h: "Based in Tiruchirappalli", t: "Concord Helmet & Safety Products Private Limited is in Tiruchirappalli, Tamil Nadu. It makes safety helmets, motorbike helmets, welding hand shields, riot shields and protective footwear." },
  { h: "Established in 2008", t: "Concord states that it was established in 2008 and works as a manufacturer." },
  { h: "BIS licences listed", t: "Concord lists BIS licences for industrial safety helmets (IS 2925), fire and civil defence helmets (IS 2745) and police force helmets (IS 9562)." },
  { h: "A wide helmet range", t: "More than 35 safety helmet models are listed, from industrial and mining helmets to fire fighter and police helmets, plus visors, chin straps and head bands." },
];

const CHOOSE = [
  { h: "Start with the hazard", t: "Falling objects, knocks against fixed things, electrical work and heat each ask for different features. Tell us the hazard and we match the helmet to it." },
  { h: "Check the standard", t: "In India, industrial safety helmets are covered by IS 2925. Ask for the test certificate for the model you are buying and check the marking on the shell." },
  { h: "Get the fit right", t: "The headband should adjust to the wearer. A helmet that tilts, wobbles or slides over the eyes will not protect the way it should." },
  { h: "Add what the job needs", t: "A chin strap for climbing or bending, a lamp bracket for dark sites, slots for ear defenders or a face shield. Choose these before you order." },
];

const WEAR = [
  { h: "Inspect it first", t: "Look for cracks, dents, a faded or chalky shell, and frayed or loose suspension straps. A damaged helmet should not be worn." },
  { h: "Adjust the headband", t: "Set it snug, so the helmet stays put when you nod your head, but does not press or give you a headache." },
  { h: "Sit it level", t: "Wear it square on your head with the peak at the front, low enough to cover your forehead." },
  { h: "Fasten the chin strap", t: "Use it whenever you bend, climb, or work somewhere that wind or a fall could knock the helmet off." },
  { h: "Keep it as it was made", t: "Do not drill, cut or paint it, and avoid solvent-based stickers unless the maker says they are safe." },
];

const REPLACE = [
  "It has taken a heavy blow, even if you cannot see any damage.",
  "The shell is cracked, dented, chalky or badly faded.",
  "The suspension is torn or stretched and no longer holds the gap.",
  "It is past the replacement date the maker gives.",
  "It has been drilled, painted over or altered in any way.",
];

export default function Concord() {
  const hasRange = CONCORD_HELMETS.length > 0;
  return (
    <>
      <PageBanner
        title="Concord helmets"
        crumbs={[{ label: "Concord helmets" }]}
        lead="Head protection from our partner, Concord Helmets and Safety Products Pvt. Ltd."
      />

      {/* Partner intro */}
      <section className="section">
        <div className="wrap wrap--wide split">
          <div>
            <Rise>Protecting your future, starting with your head.</Rise>
            <p className="para">UNXT works in partnership with Concord Helmets and Safety Products Pvt. Ltd. Together we bring head protection and industrial safety products to the industries that depend on them.</p>
            <p className="para">Not sure which helmet your site needs? Use the guide on this page to understand how a helmet works and how to choose one, then ask us for the Concord models that fit.</p>
            <div className="cc__cta">
              <Link className="btn btn--dark" to="/contact?need=Concord%20helmets%20enquiry">Ask for the helmet range</Link>
              <Link className="btn btn--line" to="/catalogues">Download catalogues</Link>
            </div>
          </div>
          <div className="cc__logo">
            <img src={asset("img/concord.png")} alt="Concord: Protecting your future" />
          </div>
        </div>
      </section>

      {/* What Concord says about itself */}
      <section className="section">
        <div className="wrap wrap--wide">
          <Rise>What Concord says about itself</Rise>
          <p className="lead">From Concord&apos;s own website, concordsafetyproducts.in. Always ask for the current certificate for the model you buy.</p>
          <Reveal className="choose">
            {FACTS.map((c, k) => (
              <article key={c.h} className="choose__c" style={{ "--k": k }}>
                <h3>{c.h}</h3>
                <p>{c.t}</p>
              </article>
            ))}
          </Reveal>
          <p className="cc__src"><a href={CONCORD_SITE} target="_blank" rel="noopener noreferrer">Visit concordsafetyproducts.in</a></p>
        </div>
      </section>

      {/* Anatomy */}
      <section className="section section--paper">
        <div className="wrap wrap--wide">
          <Rise>What a safety helmet is made of</Rise>
          <p className="lead">Five parts do the work. Pick one to see what it does.</p>
          <HelmetAnatomy />
        </div>
      </section>

      {/* Choosing */}
      <section className="section">
        <div className="wrap wrap--wide">
          <Rise>How to choose a helmet</Rise>
          <Reveal className="choose">
            {CHOOSE.map((c, k) => (
              <article key={c.h} className="choose__c" style={{ "--k": k }}>
                <h3>{c.h}</h3>
                <p>{c.t}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Wearing */}
      <section className="section section--paper">
        <div className="wrap wrap--wide flowwrap">
          <div>
            <Rise>Wear it right</Rise>
            <p className="lead">Five habits that make a helmet do its job.</p>
          </div>
          <Flow steps={WEAR} />
        </div>
      </section>

      {/* Replace */}
      <section className="section">
        <div className="wrap wrap--wide cc__replace">
          <div>
            <Rise>When to replace it</Rise>
            <p className="lead">A helmet protects once. Replace it if any of these is true.</p>
          </div>
          <Reveal as="ul" className="checkl">
            {REPLACE.map((r, k) => (
              <li key={r} style={{ "--k": k }}>{r}</li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Range */}
      <section className="section section--paper">
        <div className="wrap wrap--wide">
          <Rise>Concord helmets</Rise>
          <p className="lead">A selection from Concord&apos;s range. Open any helmet to see it on Concord&apos;s website, or ask us for a quote.</p>
          {hasRange ? (
            <Reveal className="hgrid">
              {CONCORD_HELMETS.map((h, i) => <HelmetCard key={h.id} h={h} i={i} />)}
            </Reveal>
          ) : (
            <div className="cc__ask">
              <div>
                <h3 className="h3">Ask us for the helmet range.</h3>
                <p className="para">Tell us where your people work and what could fall on them. We will share the Concord helmet models that suit your site, with specifications and a quote.</p>
              </div>
            </div>
          )}
          <div className="cc__cta">
            <a className="btn btn--dark btn--lg" href={CONCORD_HELMET_PAGE} target="_blank" rel="noopener noreferrer">See all helmets on Concord&apos;s site</a>
            <Link className="btn btn--line btn--lg" to="/contact?need=Concord%20helmets%20enquiry">Ask us for a quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
