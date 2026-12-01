import { Link, useParams } from "react-router-dom";
import { PageBanner, ProductCard } from "../components/Bits.jsx";
import NotFound from "./NotFound.jsx";
import { productsForSituation, situationById } from "../data/site.js";

export default function SolutionDetail() {
  const { id } = useParams();
  const s = situationById(id);
  if (!s) return <NotFound />;
  const items = productsForSituation(id);
  return (
    <>
      <PageBanner title={s.name} crumbs={[{ label: "Solutions", to: "/solutions" }, { label: s.name }]} lead={s.lead} />
      <section className="section">
        <div className="wrap wrap--wide">
          <div className="risk">
            <h2 className="h4">What can go wrong</h2>
            <p>{s.risk}</p>
          </div>
          <h2 className="h3">{items.length} products for this situation</h2>
          <div className="pgrid">{items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
          <div className="center-cta">
            <Link className="btn btn--dark" to="/contact">Ask for advice on {s.name.toLowerCase()}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
