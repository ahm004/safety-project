import { useEffect } from "react";
import { Link } from "react-router-dom";
import { PageBanner } from "../components/Bits.jsx";

export default function NotFound() {
  useEffect(() => {
    const m = document.createElement("meta");
    m.name = "robots";
    m.content = "noindex";
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
  return (
    <>
      <PageBanner title="Page not found" lead="That page does not exist. Check the address, or use one of the links below." />
      <section className="section">
        <div className="wrap wrap--wide center-cta">
          <Link className="btn btn--dark" to="/products">Browse products</Link>
          <Link className="btn btn--line" to="/">Go to home</Link>
        </div>
      </section>
    </>
  );
}
