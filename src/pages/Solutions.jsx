import { PageBanner, SolutionCard } from "../components/Bits.jsx";
import { SITUATIONS } from "../data/products.js";

export default function Solutions() {
  return (
    <>
      <PageBanner title="Solutions" crumbs={[{ label: "Solutions" }]} lead="Start with what you are trying to prevent. Each area groups the products that deal with it." />
      <section className="section">
        <div className="wrap wrap--wide sgrid">
          {SITUATIONS.map((s) => <SolutionCard key={s.id} s={s} />)}
        </div>
      </section>
    </>
  );
}
