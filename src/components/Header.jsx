import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { asset } from "../data/site.js";
import { apiEnabled } from "../data/api.js";
import { onScroll } from "../lib/motion.js";

const LINKS = [
  ["/about", "About"],
  ["/products", "Products"],
  ["/solutions", "Solutions"],
  ["/awareness", "Safety awareness"],
  ["/concord", "Concord helmets"],
];

/* "Media" groups everything the company publishes. Blog, news and events need the UNXT API,
   so they are listed only when the site is connected to it; the catalogues are always there. */
const MEDIA = [
  ...(apiEnabled ? [
    ["/blog", "Blog"],
    ["/news", "News & Events"],
  ] : []),
  ["/catalogues", "Catalogue"],
];
const MEDIA_PATHS = [...MEDIA.map(([to]) => to), "/events"]; // events live on the News & Events page

function MediaMenu() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const timer = useRef(0);
  const loc = useLocation();
  const active = MEDIA_PATHS.some((p) => loc.pathname === p || loc.pathname.startsWith(`${p}/`));

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") { setOpen(false); box.current?.querySelector("button")?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open]);

  // Opens on hover with a short grace period so moving the pointer down to the panel does not close it.
  const hover = (on) => (e) => {
    if (e.pointerType === "touch") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(on), on ? 0 : 140);
  };

  return (
    <div className="mnav" ref={box} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <button type="button" className={"lnk mnav__btn" + (active ? " is-active" : "")} aria-expanded={open} aria-controls="media-menu" onClick={() => setOpen((o) => !o)}>
        Media
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <ul id="media-menu" className={"mnav__panel" + (open ? " is-open" : "")} hidden={!open}>
        {MEDIA.map(([to, label]) => (
          <li key={to}>
            <NavLink to={to} className={({ isActive }) => "mnav__item" + (isActive ? " is-active" : "")}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  const last = useRef(0);
  const loc = useLocation();

  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => onScroll(() => {
    const y = window.scrollY;
    setSolid(y > 60);
    if (y > 420 && y > last.current + 4) setHide(true);
    else if (y < last.current - 4 || y < 420) setHide(false);
    last.current = y;
  }), []);

  const dark = solid || open;
  const mobile = [["/", "Home"], ...LINKS, { group: "Media" }, ...MEDIA.map(([to, label]) => [to, label, true]), ["/contact", "Get a quote"]];
  return (
    <header className={"head" + (dark ? " is-solid" : "") + (hide && !open ? " is-hidden" : "")}>
      <div className="head__in">
        <Link to="/" className="brand" aria-label="UNXT home">
          <img src={asset(dark ? "unxt-mark-light.png" : "unxt-mark-dark.png")} alt="" width="40" height="43" />
          <span className="brand__name">UNXT</span>
        </Link>

        <nav className="head__nav" aria-label="Main">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => "lnk" + (isActive ? " is-active" : "")}>{label}</NavLink>
          ))}
          <MediaMenu />
        </nav>

        <Link to="/contact" className="btn btn--quote">Get a quote</Link>

        <button className={"burger" + (open ? " is-open" : "")} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="sr">Menu</span><i /><i />
        </button>
      </div>

      <div id="menu" className={"menu" + (open ? " is-open" : "")} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {mobile.map((item, k) => item.group ? (
            <p key="media" className="menu__group" style={{ "--k": k }}>{item.group}</p>
          ) : (
            <Link key={item[0]} to={item[0]} className={item[2] ? "menu__sub" : ""} style={{ "--k": k }} tabIndex={open ? 0 : -1}>{item[1]}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
