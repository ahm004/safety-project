import { useEffect, useRef, useState } from "react";
import { asset, heroImg, CATEGORIES } from "../data/site.js";
import { clamp, onScroll, reduced, useInView } from "../lib/motion.js";

/* Hazard-tape rows that slide away. Used for the first load and between pages. */
export function Curtain({ rows = 6, plain = false, children, onDone }) {
  return (
    <div className={"curtain" + (plain ? " curtain--plain" : "")} aria-hidden="true">
      {Array.from({ length: rows }, (_, k) => (
        <i key={k} style={{ "--k": k }} className={!plain && k % 2 ? "alt" : ""}
           onAnimationEnd={k === rows - 1 ? onDone : undefined} />
      ))}
      {children}
    </div>
  );
}

export function Intro() {
  const [on, setOn] = useState(() => {
    if (reduced()) return false;
    try { if (sessionStorage.getItem("unxt-intro")) return false; sessionStorage.setItem("unxt-intro", "1"); } catch (e) { /* ignore */ }
    return true;
  });
  if (!on) return null;
  return (
    <Curtain plain onDone={() => setOn(false)}>
      <img className="curtain__mark" src={asset("unxt-mark-dark.png")} alt="" />
    </Curtain>
  );
}

export function RouteWipe({ pathname }) {
  const first = useRef(true);
  const [k, setK] = useState(0);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!reduced()) setK((n) => n + 1);
  }, [pathname]);
  return k ? <Curtain key={k} rows={5} /> : null;
}

/* A cone that travels down the right edge as you scroll. */
export function RoadRail() {
  const cone = useRef(null);
  useEffect(() => onScroll(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? clamp(window.scrollY / max) : 0;
    if (cone.current) cone.current.style.transform = `translateY(${p * 100}%)`;
  }), []);
  return (
    <div className="rail" aria-hidden="true">
      <div className="rail__track"><img ref={cone} src={heroImg("tc750")} alt="" /></div>
    </div>
  );
}

/* Two crossing tapes of category names. They speed up when you scroll quickly. */
export function TapeMarquee() {
  const a = useRef(null);
  const b = useRef(null);
  const names = CATEGORIES.map((c) => c.name);
  const loop = [...names, ...names];

  useEffect(() => {
    if (reduced()) return undefined;
    let x = 0, last = window.scrollY, vel = 0, raf;
    const tick = () => {
      const y = window.scrollY;
      vel = vel * 0.9 + (y - last) * 0.1;
      last = y;
      x -= 0.7 + Math.abs(vel) * 0.55;
      if (a.current && b.current) {
        const w = a.current.scrollWidth / 2;
        const m = x % w;
        a.current.style.transform = `translate3d(${m}px,0,0)`;
        b.current.style.transform = `translate3d(${-w - m}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const strip = (ref, cls) => (
    <div className={"tape2 " + cls} aria-hidden={cls === "tape2--b"}>
      <ul ref={ref}>{loop.map((n, i) => <li key={i}>{n}</li>)}</ul>
    </div>
  );
  return (
    <section className="tapes" aria-label="Product categories">
      {strip(a, "tape2--a")}
      {strip(b, "tape2--b")}
    </section>
  );
}

/* Words go from faint to solid as the paragraph scrolls through the viewport. */
export function ScrollWords({ text }) {
  const ref = useRef(null);
  const words = text.split(" ");
  useEffect(() => {
    if (reduced()) return undefined;
    const el = ref.current;
    const spans = [...el.querySelectorAll("span")];
    return onScroll(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.88 - r.top) / (vh * 0.43 + r.height));
      const f = p * (spans.length + 6);
      spans.forEach((s, k) => { s.style.opacity = String(0.16 + 0.84 * clamp(f - k)); });
    });
  }, []);
  return (
    <p className="swords" ref={ref}>
      {words.map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}

/* Heading that rises out of a mask when scrolled into view. */
export function Rise({ tag: Tag = "h2", cls = "h2", children }) {
  const [ref, seen] = useInView({ threshold: 0.35 });
  return (
    <div className={"rise" + (seen ? " in" : "")} ref={ref}>
      <Tag className={"rise__in " + cls}>{children}</Tag>
    </div>
  );
}

/* Wrapper that gains an "in" class once it scrolls into view. Children animate off that class. */
export function Reveal({ as: Tag = "div", className = "", children }) {
  const [ref, seen] = useInView({ threshold: 0.2 });
  return <Tag ref={ref} className={className + (seen ? " in" : "")}>{children}</Tag>;
}
