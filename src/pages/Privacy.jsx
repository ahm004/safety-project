import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageBanner } from "../components/Bits.jsx";
import { ADDRESS, COMPANY, EMAIL } from "../data/site.js";
import { apiEnabled } from "../data/api.js";

const UPDATED = "30 November 2026";

/* Plain-language policy. It describes what this website actually does. If the site later adds
   analytics, cookies, a server-side form or any third-party script or font, update the matching sections. */
const SECTIONS = [
  { id: "who", title: "Who we are", body: () => (
    <>
      <p>This website belongs to {COMPANY}. Our address is {ADDRESS.join(" ")}</p>
      <p>You can write to us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a> about anything in this policy.</p>
    </>
  ) },
  { id: "covers", title: "What this policy covers", body: () => (
    <p>It covers this website. It does not cover other websites we link to, such as Concord&apos;s own website. Those sites have their own policies.</p>
  ) },
  { id: "collect", title: "What we collect", body: () => (
    <>
      <p>Only what you choose to send us. If you use the enquiry form, that is your name, your company, your phone or email, what you need, and your message. If you email us directly, we receive your email address and what you write.</p>
      {apiEnabled ? (
        <>
          <p>When you press send, the enquiry form sends these details to our server, where our team can read them and reply. We also keep a scrambled (hashed) version of your internet address with the enquiry. We use it only to spot and block spam and abuse, and it cannot be turned back into your address.</p>
          <p>Our server may also keep short technical logs, such as the time of a request, to keep the website running and secure.</p>
        </>
      ) : (
        <p>The enquiry form does not send anything to our servers. It opens your own email program with the details filled in, and nothing is sent until you press send there.</p>
      )}
    </>
  ) },
  { id: "site", title: "What the website records", body: () => (
    <>
      <p>We do not set cookies, and we do not run analytics or advertising trackers on this website.</p>
      <p>Your browser keeps one small note in its session storage, so the opening animation plays only once per visit. It is deleted when you close the tab.</p>
    </>
  ) },
  { id: "third", title: "Other companies involved", body: () => (
    <>
      <p>This website does not load anything from other companies. Its fonts, images and catalogues all come from our own site{apiEnabled ? " and our own server" : ""}.</p>
      <p>Links to Concord&apos;s website and other sites open those sites. What they collect is covered by their policies, not this one.</p>
    </>
  ) },
  { id: "use", title: "How we use your details", body: () => (
    <p>To answer your enquiry, prepare a quote and follow up on your request. We do not sell your details.</p>
  ) },
  { id: "keep", title: "How long we keep them", body: () => (
    <p>We keep enquiries for as long as we need them to deal with your request and for our business records. {apiEnabled ? "Enquiries marked as spam are deleted from time to time." : ""}</p>
  ) },
  { id: "choices", title: "Your choices", body: () => (
    <p>You can ask us what details of yours we hold, ask us to correct them, or ask us to delete them. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and tell us what you would like.</p>
  ) },
  { id: "safe", title: "Keeping your details safe", body: () => (
    <p>We take reasonable care of the details you send us. Email is not fully private, so please do not put bank details, identity numbers or passwords in an enquiry.</p>
  ) },
  { id: "changes", title: "Changes to this policy", body: () => (
    <p>If we change how this website handles your details, we will update this page and the date at the top.</p>
  ) },
];

export default function Privacy() {
  const [active, setActive] = useState(SECTIONS[0].id);

  // highlight the contents entry for the section being read
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (es) => { es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <PageBanner title="Privacy policy" crumbs={[{ label: "Privacy policy" }]} lead="How we handle the details you send us. Last updated: 30 November 2026." />

      <section className="section">
        <div className="wrap wrap--wide pv">
          <nav className="pv__toc" aria-label="On this page">
            <p className="pv__toch">On this page</p>
            <ol>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button aria-current={active === s.id} onClick={() => go(s.id)}>{s.title}</button>
                </li>
              ))}
            </ol>
          </nav>

          <div className="pv__body">
            <p className="pv__intro">We keep this short and plain. If something here is unclear, write to us and we will explain it. Updated {UPDATED}.</p>
            {SECTIONS.map((s, k) => (
              <section key={s.id} id={s.id} className="pv__sec">
                <h2 className="h3"><span>{String(k + 1).padStart(2, "0")}</span>{s.title}</h2>
                {s.body()}
              </section>
            ))}
            <p className="pv__end">Questions about your details? <Link to="/contact">Contact us</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
