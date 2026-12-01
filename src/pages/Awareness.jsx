import { PageBanner, SectionHead, ColourBands } from "../components/Bits.jsx";
import GloveExplorer from "../components/GloveExplorer.jsx";

const CHECKS = [
  ["Pick the product for the hazard", "Match the product to what could go wrong, not just to what is in stock."],
  ["Put it where people will see it", "Safety equipment only helps if it is visible, reachable and not blocked."],
  ["Check it before every shift", "Look for cracks, worn coating, peeling reflective bands and loose fixings."],
  ["Replace what is damaged", "A damaged cone, glove or guard gives a false sense of safety."],
  ["Train the people who use it", "Everyone on site should know where the equipment is and how to use it."],
];

export default function Awareness() {
  return (
    <>
      <PageBanner title="Safety awareness" crumbs={[{ label: "Safety awareness" }]} lead="Short guides to help your team choose, place and use safety equipment well." />

      <section className="section">
        <div className="wrap wrap--wide">
          <SectionHead title="Read the colours before you read the sign." lead="Safety colours are a shared language. A worker or a driver understands them in a second." />
        </div>
        <div className="wrap wrap--wide"><ColourBands /></div>
      </section>

      <section className="section section--paper">
        <div className="wrap wrap--wide">
          <SectionHead title="Five checks for any safety product" />
          <ol className="checks">
            {CHECKS.map(([h, t]) => (
              <li key={h}><h3>{h}</h3><p>{t}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="glovesband glovesband--block" id="gloves">
        <div className="wrap wrap--wide">
          <h2 className="h2">Choose a glove by what your hands will meet.</h2>
          <p className="lead">Every UNXT glove is rated on four tests. Each bar is one level, and more bars mean more protection.</p>
          <GloveExplorer />
        </div>
      </section>
    </>
  );
}
