import { useSearchParams } from "react-router-dom";
import { PageBanner } from "../components/Bits.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import { ADDRESS, COMPANY, EMAIL, WEB, productById } from "../data/site.js";

export default function Contact() {
  const [params] = useSearchParams();
  const p = productById(params.get("product"));
  const pre = p ? `${p.code} ${p.name}`.trim() : params.get("need") || "";
  return (
    <>
      <PageBanner title="Contact us" crumbs={[{ label: "Contact us" }]} lead="Send the product, the quantity and where you will use it. We will reply with availability and a quote." />
      <section className="section">
        <div className="wrap wrap--wide contact">
          <div>
            <h2 className="h3">{COMPANY}</h2>
            <address className="addr">
              <p>{ADDRESS.map((l) => <span key={l}>{l}<br /></span>)}</p>
              <p>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br />
                <a href={`https://${WEB}`} target="_blank" rel="noopener noreferrer">{WEB}</a>
              </p>
            </address>
          </div>
          <EnquiryForm key={pre} productId={pre} />
        </div>
      </section>
    </>
  );
}
