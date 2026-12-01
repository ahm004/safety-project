import { useParams } from "react-router-dom";
import { PageBanner, ProductCard } from "../components/Bits.jsx";
import GloveExplorer from "../components/GloveExplorer.jsx";
import NotFound from "./NotFound.jsx";
import { categoryBySlug } from "../data/site.js";

export default function Category() {
  const { slug } = useParams();
  const c = categoryBySlug(slug);
  if (!c) return <NotFound />;
  const gloves = c.name === "Safety Gloves";
  return (
    <>
      <PageBanner title={c.name} crumbs={[{ label: "Products", to: "/products" }, { label: c.name }]} lead={c.blurb} />
      <section className="section">
        <div className="wrap wrap--wide">
          <h2 className="h3">{c.items.length} {c.items.length === 1 ? "product" : "products"}</h2>
          <div className="pgrid">{c.items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
        </div>
      </section>
      {gloves && (
        <section className="glovesband glovesband--block" id="gloves">
          <div className="wrap wrap--wide">
            <h2 className="h2">Compare the gloves</h2>
            <GloveExplorer />
          </div>
        </section>
      )}
    </>
  );
}
