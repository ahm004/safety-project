import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageBanner, ProductCard } from "../components/Bits.jsx";
import { CATEGORIES, productImg } from "../data/site.js";
import { PRODUCTS } from "../data/products.js";

export default function Products() {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const hits = useMemo(
    () => (term ? PRODUCTS.filter((p) => `${p.name} ${p.code} ${p.cat}`.toLowerCase().includes(term)) : []),
    [term]
  );

  return (
    <>
      <PageBanner title="Products" crumbs={[{ label: "Products" }]} lead="Explore through categories, or search by name or code." />
      <section className="section">
        <div className="wrap wrap--wide">
          <div className="search search--wide">
            <label htmlFor="q" className="sr">Search products by name or code</label>
            <input id="q" type="search" placeholder="Search by name or code" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
          </div>

          {term ? (
            <>
              <h2 className="h3">{hits.length} {hits.length === 1 ? "product matches" : "products match"} &ldquo;{q.trim()}&rdquo;</h2>
              {hits.length ? (
                <div className="pgrid">{hits.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}</div>
              ) : (
                <p className="empty">No product matches that search. Try a shorter word, or browse the categories.</p>
              )}
            </>
          ) : (
            <div className="cgrid">
              {CATEGORIES.map((c) => (
                <article key={c.slug} className="ccard">
                  <Link to={`/products/${c.slug}`} className="ccard__img" tabIndex={-1} aria-hidden="true">
                    <img src={productImg(c.cover)} alt="" loading="lazy" />
                  </Link>
                  <h3><Link to={`/products/${c.slug}`}>{c.name}</Link></h3>
                  <p>{c.blurb}</p>
                  <Link className="btn btn--line btn--sm" to={`/products/${c.slug}`}>View ({c.items.length})</Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
