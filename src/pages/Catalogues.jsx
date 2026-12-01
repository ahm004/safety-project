import { PageBanner } from "../components/Bits.jsx";
import { Rise, Reveal } from "../components/Motion.jsx";
import { asset } from "../data/site.js";

const CATALOGUES = [
  {
    id: "safety",
    title: "Safety products catalogue",
    blurb: "Road safety, barriers, mirrors, parking protection, queue control, marine, site, screening and eyewash equipment.",
    file: "catalogues/UNXT-Safety-Products-Catalogue.pdf",
    pages: "18 pages",
    size: "about 4 MB",
    previews: ["safety-1", "safety-2", "safety-3"],
    inside: [
      ["Road safety: cones, message plates, chains", 3],
      ["Barriers", 5],
      ["Batons and delineators", 6],
      ["Posts and bollards", 7],
      ["Speed breakers and cable protectors", 8],
      ["Mirrors", 9],
      ["Parking and protection", 10],
      ["Queue management", 12],
      ["Marine safety and reflective tape", 13],
      ["Construction", 14],
      ["Handheld detectors", 15],
      ["Showers and eyewashers", 16],
    ],
  },
  {
    id: "gloves",
    title: "Safety gloves catalogue",
    blurb: "Four coated gloves with resistance ratings, specifications and the work each one suits.",
    file: "catalogues/UNXT-Gloves-Catalogue.pdf",
    pages: "7 pages",
    size: "about 3 MB",
    previews: ["gloves-1", "gloves-2", "gloves-3"],
    inside: [
      ["About UNXT", 2],
      ["UNXT U3 Pro", 3],
      ["UNXT Grip NXT", 4],
      ["UNXT Unite Pro", 5],
      ["UNXT Pro Nxt", 6],
    ],
  },
];

export default function Catalogues() {
  return (
    <>
      <PageBanner title="Catalogues" crumbs={[{ label: "Catalogues" }]} lead="Download the printed catalogues as PDF, or open them in your browser and jump to the page you need." />

      {CATALOGUES.map((c, n) => (
        <section key={c.id} className={"section" + (n % 2 ? " section--paper" : "")}>
          <div className={"wrap wrap--wide cat" + (n % 2 ? " cat--flip" : "")}>
            <Reveal className="cat__fan">
              {c.previews.map((p, k) => (
                <img key={p} className={`cat__pg cat__pg--${k + 1}`} src={asset(`img/catalogue/${p}.webp`)} alt={k === 0 ? `Cover of the ${c.title}` : ""} loading="lazy" />
              ))}
            </Reveal>

            <div className="cat__info">
              <Rise cls="h2">{c.title}</Rise>
              <p className="lead">{c.blurb}</p>
              <ul className="cat__facts">
                <li>{c.pages}</li>
                <li>PDF, {c.size}</li>
              </ul>
              <div className="cat__btns">
                <a className="btn btn--dark btn--lg" href={asset(c.file)} download>Download PDF</a>
                <a className="btn btn--line btn--lg" href={asset(c.file)} target="_blank" rel="noopener noreferrer">Open in browser</a>
              </div>

              <h3 className="cat__h">What is inside</h3>
              <Reveal as="ul" className="cat__inside">
                {c.inside.map(([name, page], k) => (
                  <li key={name} style={{ "--k": k }}>
                    <a href={`${asset(c.file)}#page=${page}`} target="_blank" rel="noopener noreferrer">
                      <span>{name}</span>
                      <small>Page {page}</small>
                    </a>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
