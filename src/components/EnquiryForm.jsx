import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PRODUCTS, SITUATIONS } from "../data/products.js";
import { EMAIL, mailto } from "../data/site.js";
import { apiEnabled, sendEnquiry } from "../data/api.js";

export default function EnquiryForm({ productId = "" }) {
  const [err, setErr] = useState({});
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(null); // { ref } once the server has stored the enquiry
  const doneRef = useRef(null);

  // The form is replaced by a shorter thank-you box, so the page shrinks. Bring the box into view
  // (and move keyboard / screen-reader focus to it) so the visitor sees the confirmation.
  useEffect(() => {
    if (!sent || !doneRef.current) return;
    doneRef.current.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    doneRef.current.focus({ preventScroll: true });
  }, [sent]);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const bad = {};
    if (!String(f.get("name")).trim()) bad.name = true;
    if (!String(f.get("contact")).trim()) bad.contact = true;
    if (apiEnabled && String(f.get("message")).trim().length < 5) bad.message = true;
    setErr(bad);
    if (Object.keys(bad).length) {
      setNote(bad.message && !bad.name && !bad.contact ? "Tell us a little about what you need." : "Add your name, a phone number or email, and a short message so we can reply.");
      return;
    }
    if (apiEnabled) {
      const need = String(f.get("need"));
      const product = PRODUCTS.find((p) => `${p.code} ${p.name}`.trim() === need);
      setBusy(true);
      setNote("");
      try {
        const r = await sendEnquiry({
          name: f.get("name"), company: f.get("company"), contact: f.get("contact"), need, message: f.get("message"),
          productId: product?.id || null, website: f.get("website"),
        });
        setSent({ ref: r.ref || "" });
        form.reset();
      } catch (x) {
        const fe = x.fields || {};
        setErr({ name: !!fe.name, contact: !!fe.contact, message: !!fe.message });
        setNote(fe.contact || fe.name || fe.message || x.message);
      }
      setBusy(false);
      return;
    }
    setNote(`Your email app should open now. If it does not, write to ${EMAIL}.`);
    const need = f.get("need");
    const body = `Name: ${f.get("name")}\nCompany: ${f.get("company")}\nContact: ${f.get("contact")}\nNeed: ${need}\n\n${f.get("message")}`;
    window.location.href = mailto(`UNXT enquiry: ${need}`, body);
  }

  if (sent) {
    return (
      <div className="form form--done" role="status" ref={doneRef} tabIndex={-1}>
        <h2 className="h3">Thank you. We have your message.</h2>
        <p>{sent.ref ? <>Your reference is <strong>{sent.ref}</strong>. </> : null}Our team will reply to the phone number or email you gave, usually within one working day.</p>
        <button className="btn btn--line" type="button" onClick={() => setSent(null)}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      {/* Hidden from people. Bots fill it in and are quietly ignored. */}
      <div className="hp" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" autoComplete="name" className={err.name ? "err" : ""} aria-invalid={!!err.name} />
      </div>
      <div className="field">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" name="company" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="f-contact">Phone or email</label>
        <input id="f-contact" name="contact" autoComplete="tel" className={err.contact ? "err" : ""} aria-invalid={!!err.contact} />
      </div>
      <div className="field">
        <label htmlFor="f-need">What do you need?</label>
        <select id="f-need" name="need" defaultValue={productId || "General enquiry"}>
          <option value="General enquiry">Not sure yet, I need advice</option>
          <option value="Concord helmets enquiry">Concord helmets</option>
          <optgroup label="A specific product">
            {PRODUCTS.map((p) => <option key={p.id} value={`${p.code} ${p.name}`.trim()} >{p.name}</option>)}
          </optgroup>
          <optgroup label="A situation">
            {SITUATIONS.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
          </optgroup>
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-msg">Quantity, location and anything else we should know</label>
        <textarea id="f-msg" name="message" rows={5} className={err.message ? "err" : ""} aria-invalid={!!err.message} />
      </div>
      <button className="btn btn--dark btn--lg" type="submit" disabled={busy}>{apiEnabled ? (busy ? "Sending..." : "Send enquiry") : "Send enquiry by email"}</button>
      <p className={"form__note" + (Object.keys(err).length ? " is-error" : "")} role="status">
        {note || (apiEnabled ? "We will reply by phone or email." : "This opens your email app with the enquiry filled in, ready to send.")}
      </p>
      <p className="form__note">How we use your details: <Link to="/privacy">privacy policy</Link>.</p>
    </form>
  );
}
