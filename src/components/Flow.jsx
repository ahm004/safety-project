import { useEffect, useRef, useState } from "react";
import { clamp, onScroll, reduced } from "../lib/motion.js";

/* Numbered steps with a line that fills down them as you scroll past. */
export default function Flow({ steps }) {
  const ref = useRef(null);
  const [p, setP] = useState(reduced() ? 1 : 0);
  useEffect(() => {
    if (reduced()) return undefined;
    return onScroll(() => {
      const r = ref.current.getBoundingClientRect();
      setP(clamp((window.innerHeight * 0.72 - r.top) / r.height));
    });
  }, []);
  return (
    <ol className="flow" ref={ref} style={{ "--p": p }}>
      {steps.map((s, i) => (
        <li key={s.h} className={p > (i + 0.25) / steps.length ? "on" : ""}>
          <h3>{s.h}</h3>
          <p>{s.t}</p>
        </li>
      ))}
    </ol>
  );
}
