import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { productImg, sitCover, SIT_SHORT, COLOUR_BANDS, productById } from "../data/site.js";
import { Rise } from "./Motion.jsx";
import { reduced, useInView } from "../lib/motion.js";

/* Yellow title field at the top of every inner page. */
export function PageBanner({ title, crumbs = [], lead }) {
  useEffect(() => { document.title = `${title} | UNXT Industrial Solutions`; }, [title]);
  return (
    <section className="banner">
      <div className="wrap wrap--wide">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i aria-hidden="true">/</i>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="banner__title">
          <span className="hl"><span>{title}</span></span>
        </h1>
        {lead && <p className="banner__lead">{lead}</p>}
      </div>
      <div className="banner__road" aria-hidden="true" />
    </section>
  );
}

export function SectionHead({ title, lead }) {
  return (
    <div className="sechead">
      <Rise>{title}</Rise>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/* Card tilts toward the pointer and catches a light sweep. */
export function ProductCard({ p, i = 0 }) {
  const ref = useRef(null);
  function move(e) {
    if (reduced() || e.pointerType === "touch") return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 11).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  }
  function leave() {
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }
  return (
    <Link ref={ref} to={`/product/${p.id}`} className="pcard" style={{ "--k": Math.min(i, 12) }} onPointerMove={move} onPointerLeave={leave}>
      <span className="pcard__img"><img src={productImg(p)} alt="" loading="lazy" /></span>
      <span className="pcard__txt">
        <span className="pcard__name">{p.name}</span>
        <span className="pcard__code">{p.code}</span>
        <span className="pcard__btn">View product</span>
      </span>
    </Link>
  );
}

export function SolutionCard({ s }) {
  const p = sitCover(s.id);
  return (
    <article className="scard">
      <Link to={`/solutions/${s.id}`} className="scard__img" aria-hidden="true" tabIndex={-1}>
        <img src={productImg(p)} alt="" loading="lazy" />
      </Link>
      <h3><Link to={`/solutions/${s.id}`}>{s.name}</Link></h3>
      <p>{SIT_SHORT[s.id]}</p>
      <Link className="more" to={`/solutions/${s.id}`}>Learn more</Link>
    </article>
  );
}

/* Counts up once when scrolled into view, and draws its top line. */
export function Counter({ to, label }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduced() || !("IntersectionObserver" in window)) { setN(to); setOn(true); return undefined; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setOn(true);
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1500);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return (
    <div className={"stat" + (on ? " on" : "")} ref={ref}>
      <strong aria-label={`${to}`}>{n}</strong>
      <span>{label}</span>
    </div>
  );
}

/* Four safety-sign shapes, each carrying a product. Shapes follow real sign conventions. */
function SignShape({ kind, href, id }) {
  const win = (cx, cy, r) => (
    <>
      <clipPath id={`${id}-c`}><circle cx={cx} cy={cy} r={r} /></clipPath>
      <circle cx={cx} cy={cy} r={r} fill="#fff" />
      <image href={href} x={cx - r} y={cy - r} width={r * 2} height={r * 2} clipPath={`url(#${id}-c)`} preserveAspectRatio="xMidYMid slice" />
    </>
  );
  return (
    <svg viewBox="0 0 200 200" role="img" aria-hidden="true" focusable="false">
      {kind === "red" && (
        <>
          <circle cx="100" cy="100" r="92" fill="#fff" stroke="#E4402F" strokeWidth="16" />
          {win(100, 100, 80)}
          <line x1="42" y1="42" x2="158" y2="158" stroke="#E4402F" strokeWidth="16" />
        </>
      )}
      {kind === "yellow" && (
        <>
          <path d="M100 12 L190 168 Q196 180 182 180 L18 180 Q4 180 10 168 Z" fill="#F7C21B" stroke="#12161A" strokeWidth="9" strokeLinejoin="round" />
          {win(100, 124, 44)}
          <circle cx="100" cy="124" r="44" fill="none" stroke="#12161A" strokeWidth="5" />
        </>
      )}
      {kind === "blue" && (
        <>
          <circle cx="100" cy="100" r="94" fill="#2B45C8" />
          <circle cx="100" cy="100" r="84" fill="none" stroke="#fff" strokeWidth="4" />
          {win(100, 100, 62)}
        </>
      )}
      {kind === "green" && (
        <>
          <rect x="8" y="8" width="184" height="184" rx="26" fill="#1F8A57" />
          <rect x="18" y="18" width="164" height="164" rx="18" fill="none" stroke="#fff" strokeWidth="4" />
          {win(100, 100, 62)}
        </>
      )}
    </svg>
  );
}

export function ColourBands() {
  const [st, setSt] = useState({ cur: 0, prev: null, ox: "0px", oy: "50%" });
  const [paused, setPaused] = useState(false);
  const [ref, seen] = useInView({ threshold: 0.3 });
  const stageRef = useRef(null);
  const tabRefs = useRef([]);
  const auto = seen && !paused && !reduced();

  function go(n) {
    setSt((s) => {
      if (n === s.cur) return s;
      let ox = "0px", oy = "50%";
      const stage = stageRef.current, tab = tabRefs.current[n];
      if (stage && tab) {
        const a = stage.getBoundingClientRect(), t = tab.getBoundingClientRect();
        ox = `${Math.max(0, Math.min(a.width, t.left + t.width / 2 - a.left))}px`;
        oy = `${Math.max(0, Math.min(a.height, t.top + t.height / 2 - a.top))}px`;
      }
      return { cur: n, prev: s.cur, ox, oy };
    });
  }

  return (
    <div
      className="cs" ref={ref}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
    >
      <div className="cs__tabs" role="tablist" aria-label="Safety colours">
        {COLOUR_BANDS.map((b, k) => (
          <button
            key={b.key} role="tab" ref={(el) => { tabRefs.current[k] = el; }}
            id={`cs-tab-${b.key}`} aria-selected={k === st.cur} aria-controls={`cs-pane-${b.key}`}
            className={`cs__tab cs__tab--${b.key}` + (k === st.cur ? " is-on" : "")}
            onClick={() => go(k)}
          >
            <span className="cs__dot" aria-hidden="true" />
            <span className="cs__tt">
              <strong>{b.title}</strong>
              <em>{b.meaning}</em>
            </span>
            {k === st.cur && (
              <i
                key={st.cur} className={"cs__bar" + (auto ? " run" : "") + (!reduced() ? "" : " full")}
                onAnimationEnd={() => go((st.cur + 1) % COLOUR_BANDS.length)}
              />
            )}
          </button>
        ))}
      </div>

      <div className="cs__stage" ref={stageRef} style={{ "--ox": st.ox, "--oy": st.oy }}>
        {COLOUR_BANDS.map((b, k) => {
          const on = k === st.cur;
          const sp = productById(b.sign);
          return (
            <article
              key={b.key} role="tabpanel" id={`cs-pane-${b.key}`} aria-labelledby={`cs-tab-${b.key}`}
              className={`cs__pane cs__pane--${b.key}` + (on ? " is-cur" : k === st.prev ? " is-prev" : "")}
              aria-hidden={!on}
            >
              <div className="cs__text">
                <h3><span><span>{b.title}</span></span></h3>
                <p className="cs__meaning">{b.meaning}</p>
                <p className="cs__desc">{b.text}</p>
              </div>
              <div className="cs__plate" aria-hidden="true">
                <SignShape kind={b.key} href={productImg(sp)} id={`cs-${b.key}`} />
              </div>
              <ul className="cs__items">
                {b.items.map((id, n) => {
                  const p = productById(id);
                  return (
                    <li key={id} style={{ "--n": n }}>
                      <Link to={`/product/${id}`} tabIndex={on ? 0 : -1}>
                        <span className="cs__thumb"><img src={productImg(p)} alt="" loading="lazy" /></span>
                        <span className="cs__nm">{p.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
