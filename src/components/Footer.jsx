import { Link } from "react-router-dom";
import { apiEnabled } from "../data/api.js";
import { ADDRESS, CATEGORIES, COMPANY, EMAIL, WEB, asset } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__road" aria-hidden="true" />
      <div className="wrap wrap--wide foot__grid">
        <div>
          <img src={asset("unxt-logo-light.png")} alt="UNXT" className="foot__logo" width="594" height="900" />
          <p className="foot__tag">Reliable. Resilient. Redefining industrial safety.</p>
          <p className="foot__small">In partnership with Concord Helmets and Safety Products Pvt. Ltd.</p>
        </div>

        <nav aria-label="Site">
          <h2 className="foot__h">Site</h2>
          <ul>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/solutions">Solutions</Link></li>
            <li><Link to="/awareness">Safety awareness</Link></li>
            <li><Link to="/concord">Concord helmets</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/catalogues">Catalogues</Link></li>
            {apiEnabled && <li><Link to="/blog">Blog</Link></li>}
            {apiEnabled && <li><Link to="/news">News &amp; events</Link></li>}
            <li><Link to="/faqs">FAQs</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h2 className="foot__h">Categories</h2>
          <ul>
            {CATEGORIES.slice(0, 7).map((c) => (
              <li key={c.slug}><Link to={`/products/${c.slug}`}>{c.name}</Link></li>
            ))}
            <li><Link to="/products">All categories</Link></li>
          </ul>
        </nav>

        <address className="foot__addr">
          <h2 className="foot__h">Find us</h2>
          <p>{COMPANY}<br />{ADDRESS.map((l) => <span key={l}>{l}<br /></span>)}</p>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a href={`https://${WEB}`} target="_blank" rel="noopener noreferrer">{WEB}</a></p>
        </address>
      </div>
      <p className="foot__mark" aria-hidden="true">UNXT</p>
      <div className="foot__bar">
        <div className="wrap wrap--wide">
          <p>&copy; {new Date().getFullYear()} {COMPANY}. All rights reserved. <Link to="/privacy" className="foot__legal">Privacy policy</Link>{apiEnabled && <> <Link to="/terms" className="foot__legal">Terms and conditions</Link></>}</p>
        </div>
      </div>
    </footer>
  );
}
