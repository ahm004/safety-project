import { useState } from "react";
import { useInView } from "../lib/motion.js";

const PARTS = [
  { id: "shell", name: "Shell", dx: 0, dy: -16,
    text: "The hard outer dome. It spreads the force of a falling object over a wide area and deflects glancing blows, so less of the impact reaches your head." },
  { id: "peak", name: "Peak", dx: 14, dy: 0,
    text: "The brim at the front. It shades your eyes from glare and helps knock falling dust and small debris away from your face." },
  { id: "suspension", name: "Suspension", dx: 0, dy: 0,
    text: "The webbing cradle inside. It holds the shell away from your head, leaving a gap that absorbs shock. Without it the shell would sit directly on your skull." },
  { id: "headband", name: "Headband adjuster", dx: -14, dy: 0,
    text: "The ratchet or pin lock at the back. It sets the helmet to your head size, so it stays put when you bend, look up or move." },
  { id: "strap", name: "Chin strap", dx: 0, dy: 16,
    text: "Keeps the helmet on if you bend over, climb, or are hit by wind or a fall. Fasten it whenever the job calls for it." },
];

const INK = "#12161A";

/* A side view of a helmet. Pick a part and it lifts away from the rest. */
export default function HelmetAnatomy() {
  const [on, setOn] = useState("shell");
  const [ref, seen] = useInView({ threshold: 0.3 });
  const part = PARTS.find((p) => p.id === on);
  const g = (id) => ({
    className: "hm__g" + (on === id ? " on" : ""),
    style: { "--dx": `${PARTS.find((p) => p.id === id).dx}px`, "--dy": `${PARTS.find((p) => p.id === id).dy}px` },
  });

  return (
    <div className={"hm" + (seen ? " in" : "")} ref={ref}>
      <div className="hm__stage">
        <svg viewBox="0 0 440 330" className="hm__svg" role="img" aria-label="Side view of a safety helmet showing its main parts">
          <g {...g("strap")}>
            <path d="M126 214 C126 282 170 304 216 304 C262 304 306 282 306 214" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
            <rect x="198" y="292" width="36" height="24" rx="6" fill="#fff" stroke={INK} strokeWidth="5" />
          </g>
          <g {...g("shell")}>
            <path d="M58 200 C58 96 134 40 214 40 C294 40 362 100 362 200 Z" fill="#F7C21B" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
            <path d="M118 78 C170 56 262 56 312 82" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <rect x="40" y="194" width="324" height="18" rx="8" fill="#E5AE0C" stroke={INK} strokeWidth="6" />
          </g>
          <g {...g("suspension")}>
            <path d="M112 196 C112 132 160 100 214 100 C268 100 318 132 318 196" fill="none" stroke={INK} strokeWidth="5" strokeDasharray="11 8" strokeLinecap="round" />
            <path d="M214 100 V194" fill="none" stroke={INK} strokeWidth="5" strokeDasharray="11 8" strokeLinecap="round" />
            <path d="M150 196 C158 150 188 118 214 112 C240 118 272 150 280 196" fill="none" stroke={INK} strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" />
          </g>
          <g {...g("peak")}>
            <path d="M344 198 Q404 198 428 222 L336 222 Z" fill="#E5AE0C" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
          </g>
          <g {...g("headband")}>
            <rect x="18" y="200" width="38" height="34" rx="9" fill="#fff" stroke={INK} strokeWidth="6" />
            <circle cx="37" cy="217" r="8" fill={INK} />
          </g>
        </svg>
      </div>

      <div className="hm__panel">
        <div className="hm__tabs" role="tablist" aria-label="Helmet parts">
          {PARTS.map((p) => (
            <button key={p.id} role="tab" aria-selected={p.id === on} onClick={() => setOn(p.id)} onMouseEnter={() => setOn(p.id)}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="hm__text" key={on} role="tabpanel">
          <h3>{part.name}</h3>
          <p>{part.text}</p>
        </div>
      </div>
    </div>
  );
}
