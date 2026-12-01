import { useEffect, useRef, useState } from "react";

export const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Calls fn on scroll and resize, at most once per frame. Returns an unsubscribe function. */
export function onScroll(fn) {
  let queued = false;
  const h = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; fn(); });
  };
  window.addEventListener("scroll", h, { passive: true });
  window.addEventListener("resize", h);
  fn();
  return () => {
    window.removeEventListener("scroll", h);
    window.removeEventListener("resize", h);
  };
}

/* True once the element has entered the viewport. */
export function useInView(options) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (reduced() || !("IntersectionObserver" in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, options || { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, seen];
}
