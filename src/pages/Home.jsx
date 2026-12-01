import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import HazardWalk from "../components/HazardWalk.jsx";
import Showroom from "../components/Showroom.jsx";
import HelmetShowcase from "../components/HelmetShowcase.jsx";
import GloveExplorer from "../components/GloveExplorer.jsx";
import { TapeMarquee, Rise } from "../components/Motion.jsx";
import { SectionHead, Counter, ColourBands } from "../components/Bits.jsx";
import { CATEGORIES } from "../data/site.js";
import { PRODUCTS, SITUATIONS } from "../data/products.js";

export default function Home() {
  return (
    <>
      <Hero />
      <TapeMarquee />
      <HazardWalk />

      <section className="section colours">
        <div className="wrap wrap--wide">
          <SectionHead title="Read the colours before you read the sign." lead="Safety colours are a shared language. These are the four you will see across the UNXT range. Pick one to see what it means and which products use it." />
          <ColourBands />
        </div>
      </section>

      <section className="statement">
        <div className="wrap wrap--wide">
          <Rise cls="h2 h2--w">Everything a worksite needs, in one catalogue.</Rise>
          <p className="lead">Cones, barriers, mirrors, gloves, eyewash stations and more, with plain guidance on where each one goes and how to use it.</p>
          <div className="stats">
            <Counter to={PRODUCTS.length} label="Products" />
            <Counter to={CATEGORIES.length} label="Categories" />
            <Counter to={SITUATIONS.length} label="Situations covered" />
            <Counter to={4} label="Glove models" />
          </div>
        </div>
      </section>

      <section className="section explore">
        <div className="wrap wrap--wide">
          <SectionHead title="Explore the range" lead="Pick a category, then flip through what is in it." />
          <Showroom />
        </div>
      </section>

      <HelmetShowcase />

      <section className="glovesband">
        <div className="wrap wrap--wide">
          <Rise cls="h2 h2--w">Choose a glove by what your hands will meet.</Rise>
          <p className="lead">Every UNXT glove is rated on four tests. Pick one to see its bars fill.</p>
          <GloveExplorer />
        </div>
      </section>

      <section className="cta">
        <div className="wrap wrap--wide cta__in">
          <Rise cls="h2 h2--xl">Tell us what needs protecting.</Rise>
          <p className="lead">Share where you work and what could go wrong. We will suggest the right products and send a quote.</p>
          <Link className="btn btn--dark btn--lg" to="/contact">Get a quote</Link>
        </div>
      </section>
    </>
  );
}
