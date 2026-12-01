import { useEffect, useState } from "react";
import { PageBanner } from "../components/Bits.jsx";
import { Markdown } from "../lib/markdown.jsx";
import { apiEnabled, fetchTerms } from "../data/api.js";
import NotFound from "./NotFound.jsx";

const fmt = (d) => {
  const x = new Date(d);
  return Number.isNaN(x.getTime()) ? d : x.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
};

/* The current version of the terms and conditions, managed in the admin. */
export default function Terms() {
  const [state, setState] = useState({ status: "loading", doc: null });

  useEffect(() => {
    if (!apiEnabled) return undefined;
    let live = true;
    fetchTerms()
      .then((doc) => { if (live) setState({ status: "ready", doc }); })
      .catch((e) => { if (live) setState({ status: e.status === 404 ? "missing" : "error", doc: null }); });
    return () => { live = false; };
  }, []);

  if (!apiEnabled || state.status === "missing") return <NotFound />;
  const d = state.doc;
  return (
    <>
      <PageBanner title="Terms and conditions" crumbs={[{ label: "Terms and conditions" }]} lead={d ? `Version ${d.version}. In effect from ${fmt(d.effectiveDate)}.` : ""} />
      <section className="section">
        <div className="wrap article">
          {state.status === "loading" && <p className="muted" role="status">Loading...</p>}
          {state.status === "error" && <p role="alert">We could not load this page right now. Please try again in a moment.</p>}
          {d && <Markdown source={d.body} />}
        </div>
      </section>
    </>
  );
}
