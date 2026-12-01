import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageBanner, ProductCard } from "../components/Bits.jsx";
import NotFound from "./NotFound.jsx";
import { GLOVE_SCALE } from "../data/products.js";
import { apiEnabled } from "../data/api.js";
import { catalogueFor, categoryOf, mailto, productById, productImg, situationById } from "../data/site.js";

export default function ProductDetail() {
  const { id } = useParams();
  const p = productById(id);
  const [tab, setTab] = useState("overview");
  if (!p) return <NotFound />;

  const cat = categoryOf(p);
  const sit = situationById(p.sit);
  const cata = catalogueFor(p);
  const related = cat.items.filter((x) => x.id !== p.id).slice(0, 4);
  const tabs = [
    ["overview", "Overview"],
    ["how", "How to use"],
    ["specs", "Specifications"],
    ...(p.meter ? [["rating", "Resistance"]] : []),
    ["sheet", "Catalogue page"],
  ];
  const subj = `Enquiry: ${p.code} ${p.name}`;

  return (
    <>
      <PageBanner
        title={p.name}
        crumbs={[{ label: "Products", to: "/products" }, { label: cat.name, to: `/products/${cat.slug}` }, { label: p.name }]}
      />
      <section className="section">
        <div className="wrap wrap--wide pd">
          <div className="pd__pic" key={p.id}><img src={productImg(p)} alt={p.name} /></div>

          <div className="pd__info">
            <p className="pd__code">{p.code}</p>
            <p className="pd__does">{p.does}</p>
            <p className="meta">Solution area: <Link to={`/solutions/${sit.id}`}>{sit.name}</Link></p>
            <div className="pd__cta">
              {apiEnabled ? (
                <Link className="btn btn--dark" to={`/contact?product=${p.id}`}>Enquire now</Link>
              ) : (
                <>
                  <a className="btn btn--dark" href={mailto(subj, `Hello,\n\nI would like a quote for ${p.code} (${p.name}).\n\nQuantity:\nDelivery location:\n\nThank you.`)}>Enquire now</a>
                  <Link className="btn btn--line" to={`/contact?product=${p.id}`}>Use the enquiry form</Link>
                </>
              )}
            </div>

            <div className="tabs2" role="tablist" aria-label="Product information">
              {tabs.map(([k, l]) => (
                <button key={k} role="tab" id={`t-${k}`} aria-selected={tab === k} aria-controls={`pn-${k}`} onClick={() => setTab(k)}>{l}</button>
              ))}
            </div>

            <div className="panel" role="tabpanel" id={`pn-${tab}`} aria-labelledby={`t-${tab}`}>
              {tab === "overview" && (
                <>
                  <h3 className="h4">Where it is used</h3>
                  <ul className="where">{p.where.map((w, k) => <li key={w} style={{ "--k": k }}>{w}</li>)}</ul>
                </>
              )}
              {tab === "how" && (
                <ol className="steps">{p.how.map((s, k) => <li key={s} style={{ "--k": k }}>{s}</li>)}</ol>
              )}
              {tab === "specs" && (
                <dl className="spec2">
                  {p.specs.map(([k, v], n) => (<div key={k} className="spec2__row" style={{ "--k": n }}><dt>{k}</dt><dd>{v}</dd></div>))}
                </dl>
              )}
              {tab === "rating" && p.meter && (
                <div className="meter meter--light">
                  {GLOVE_SCALE.map((s) => (
                    <div key={s.key} className="meter__row" role="img" aria-label={`${s.label} level ${p.meter[s.key]} out of ${s.max}`}>
                      <div className="meter__lab"><span>{s.label}</span><span>{p.meter[s.key]} / {s.max}</span></div>
                      <div className="meter__bars" style={{ gridTemplateColumns: `repeat(${s.max}, 1fr)` }}>
                        {Array.from({ length: s.max }, (_, k) => <i key={k} className={k < p.meter[s.key] ? "on" : ""} style={{ "--b": k }} />)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {tab === "sheet" && cata && (
                <a className="pdfcard" href={`${cata.file}#page=${cata.page}`} target="_blank" rel="noopener noreferrer">
                  <span className="pdfcard__ico" aria-hidden="true">PDF</span>
                  <span>
                    <strong>{p.name}</strong>
                    <span>Printed catalogue, page {p.page}</span>
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--paper">
          <div className="wrap wrap--wide">
            <h2 className="h3">More in {cat.name}</h2>
            <div className="pgrid">{related.map((r, i) => <ProductCard key={r.id} p={r} i={i} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
