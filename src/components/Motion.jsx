// Small motion helpers shared by Home and the tools: numbers that count up,
// progress rings, a soft light that follows the pointer, and a "+1" pop.
// Everything respects the visitor's "reduce motion" setting.
import { useEffect, useId, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// A number that glides to its new value instead of jumping.
export function CountUp({ value = 0, format = (n) => Math.round(n).toLocaleString("en"), duration = 900 }) {
  const [shown, setShown] = useState(reduced() ? value : 0);
  const from = useRef(shown);
  useEffect(() => {
    if (reduced()) { setShown(value); return undefined; }
    const start = performance.now();
    const a = from.current, b = Number(value) || 0;
    let raf;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / duration);
      const e = 1 - Math.pow(1 - k, 3);
      const v = a + (b - a) * e;
      from.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return <span className="mo-num">{format(shown)}</span>;
}

// A round progress ring with an emerald-to-gold stroke.
export function Ring({ value = 0, max = 1, size = 56, stroke = 6, children, className = "", label }) {
  const id = useId().replace(/:/g, "");
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const [drawn, setDrawn] = useState(reduced() ? p : 0);
  useEffect(() => { const t = requestAnimationFrame(() => setDrawn(p)); return () => cancelAnimationFrame(t); }, [p]);
  return (
    <span className={"mo-ring " + className} style={{ width: size, height: size }} role={label ? "img" : undefined} aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--ring-a, #3fbf8f)" />
            <stop offset="100%" stopColor="var(--ring-b, #e8c071)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ring-track, color-mix(in srgb, currentColor 10%, transparent))" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#g${id})`} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - drawn)} transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)" }} />
      </svg>
      {children != null && <span className="mo-ring-in">{children}</span>}
    </span>
  );
}

// Light that follows the pointer across a card. Spread the result on the element.
export function spotlight(e) {
  const el = e.currentTarget;
  const b = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - b.left}px`);
  el.style.setProperty("--my", `${e.clientY - b.top}px`);
}

// A short "+1" (or any text) that floats up from a button, with a tiny buzz on phones.
export function pop(e, text = "+1", tone = "") {
  try { navigator.vibrate?.(12); } catch { /* ignore */ }
  if (reduced() || !e?.currentTarget) return;
  const b = e.currentTarget.getBoundingClientRect();
  const s = document.createElement("span");
  s.className = "mo-pop " + tone;
  s.textContent = text;
  s.style.left = `${b.left + b.width / 2}px`;
  s.style.top = `${b.top}px`;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 900);
}
