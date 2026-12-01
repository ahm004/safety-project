import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PageBanner } from "../components/Bits.jsx";
import { FAQ_GROUPS } from "../data/faqs.js";

export default function Faqs() {
  const [group, setGroup] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null); // "groupId-index"

  const term = q.trim().toLowerCase();
  const shown = useMemo(
    () =>
      FAQ_GROUPS.filter((g) => group === "all" || g.id === group)
        .map((g) => ({
          ...g,
          items: g.items.filter((it) => !term || `${it.q} ${it.a}`.toLowerCase().includes(term)),
        }))
        .filter((g) => g.items.length),
    [group, term]
  );
  const count = shown.reduce((n, g) => n + g.items.length, 0);

  return (
    <>
      <PageBanner title="FAQs" crumbs={[{ label: "FAQs" }]} lead="Quick answers about quotes, choosing products, gloves, helmets and safety equipment." />

      <section className="section">
        <div className="wrap wrap--wide faq">
          <div className="faq__main">
            <div className="search search--wide">
              <label htmlFor="faq-q" className="sr">Search the questions</label>
              <input id="faq-q" type="search" placeholder="Search the questions" value={q} onChange={(e) => { setQ(e.target.value); setOpen(null); }} autoComplete="off" />
            </div>

            <div className="pills" role="tablist" aria-label="Question topics">
              <button role="tab" aria-selected={group === "all"} onClick={() => { setGroup("all"); setOpen(null); }}>All questions</button>
              {FAQ_GROUPS.map((g) => (
                <button key={g.id} role="tab" aria-selected={group === g.id} onClick={() => { setGroup(g.id); setOpen(null); }}>{g.name}</button>
              ))}
            </div>

            <div key={`${group}-${term}`}>
              {count === 0 && (
                <p className="empty">No question matches that search. Try a shorter word, or ask us directly using the button on this page.</p>
              )}
              {shown.map((g) => (
                <section key={g.id} className="faq__group" aria-labelledby={`fg-${g.id}`}>
                  <h2 className="h3" id={`fg-${g.id}`}>{g.name}</h2>
                  <ul>
                    {g.items.map((it, k) => {
                      const id = `${g.id}-${k}`;
                      const isOpen = open === id;
                      return (
                        <li key={id} className={"faq__item" + (isOpen ? " is-open" : "")} style={{ "--k": k }}>
                          <h3>
                            <button aria-expanded={isOpen} aria-controls={`fa-${id}`} id={`fq-${id}`} onClick={() => setOpen(isOpen ? null : id)}>
                              <span>{it.q}</span>
                              <i aria-hidden="true" />
                            </button>
                          </h3>
                          <div className="faq__p" id={`fa-${id}`} role="region" aria-labelledby={`fq-${id}`}>
                            <div>
                              <p>{it.a}</p>
                              {it.link && <Link className="more" to={it.link.to}>{it.link.label}</Link>}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </div>

          <aside className="faq__ask">
            <h2 className="h3">Still have a question?</h2>
            <p>Tell us what you need to protect and we will reply with advice and a quote.</p>
            <Link className="btn btn--dark" to="/contact">Ask us</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
