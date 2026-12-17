import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { api } from "./api.js";
import "./arena.css";
import { BRAND } from "../brand.js";
import PageHero from "../components/PageHero.jsx";
import certLogo from "./certLogo.js";

// Certificate Vault: every certificate the user has earned. Each one is drawn
// as an A4 landscape picture (SVG), so it looks the same on screen, when
// printed / saved as PDF, and when downloaded as an image.
export default function Certificates() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [printing, setPrinting] = useState(null);
  useEffect(() => {
    api("/api/me/certificates").then(setData).catch((e) => setError(e.message));
  }, []);

  // Print one certificate: it's put in a print-only sheet, everything else is hidden.
  useEffect(() => {
    if (!printing) return;
    const done = () => setPrinting(null);
    window.addEventListener("afterprint", done);
    const t = setTimeout(async () => {
      try { await document.fonts?.ready; } catch { /* print anyway */ }
      window.print();
    }, 150);
    return () => { clearTimeout(t); window.removeEventListener("afterprint", done); };
  }, [printing]);

  return (
    <section className="arena">
      <PageHero kicker="Certificate Vault" title="Your certificates">
        Earned by taking part fairly in a competition, placing in its top 3, or passing the Fiqh Academy exam. Print one, save it as a PDF, or download it as a picture.
      </PageHero>
      {error && <div className="notice" role="alert">{error}</div>}
      {data && data.certificates.length === 0 && <div className="card center"><p className="arena-empty-icon">📜</p><p className="muted">No certificates yet. Win a competition in the Arena or pass the Fiqh Academy exam to earn one.</p></div>}
      <div className="certs">
        {data?.certificates.map((c, i) => (
          <article key={c.id} className="cert anim-up" style={{ "--d": `${i * 80}ms` }}>
            <div className="cert-frame"><CertificateArt cert={c} name={data.name} /></div>
            <div className="cert-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setPrinting({ cert: c, name: data.name })}>🖨️ Print / Save PDF</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => downloadPng(c, data.name)}>⬇️ Download image</button>
            </div>
          </article>
        ))}
      </div>
      {printing && createPortal(
        <div className="cert-print-sheet"><CertificateArt cert={printing.cert} name={printing.name} /></div>,
        document.body,
      )}
    </section>
  );
}

const W = 1123, H = 794; // A4 landscape at 96 dpi

function kindOf(c) {
  if (c.kind === "competition") {
    const place = ["First Place", "Second Place", "Third Place"][c.rank - 1] || "Winner";
    return { head: "Certificate of Excellence", sub: place, seal: ["1st", "2nd", "3rd"][c.rank - 1] || "★", line: "for outstanding achievement in" };
  }
  if (c.kind === "level") return { head: "Certificate of Dedication", sub: "Master · 25,000 XP", seal: "★", line: "for steadfast dedication on the path of knowledge, reaching" };
  if (c.kind === "course") return { head: "Certificate of Completion", sub: "Course", seal: "✓", line: "for successfully completing" };
  if (c.kind === "academy") return { head: "Certificate of Completion", sub: "Academy", seal: "✓", line: "for successfully completing" };
  return { head: "Certificate of Participation", sub: "Arena", seal: "★", line: "for taking part with honesty in" };
}

const fit = (text, base, max) => (text.length > max ? Math.max(base * 0.55, (base * max) / text.length) : base);
const issued = (c) => new Date(c.issued_at.replace(" ", "T") + "Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

// An 8-point Islamic star, used in the corners and the seal.
function star(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.72 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(" ");
}

export function CertificateArt({ cert, name }) {
  const k = kindOf(cert);
  // Each copy needs its own ids, or a hidden copy's gradients break printing.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gold = cert.kind === "competition" || cert.kind === "level";
  const ink = "#1d2a24", emerald = "#1f6f50", g1 = "#b8862b", g2 = "#e9c873";
  const title = cert.title || "";
  const who = name || "";
  const corners = [[70, 70], [W - 70, 70], [70, H - 70], [W - 70, H - 70]];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`${k.head} for ${who}: ${title}`} className="cert-svg">
      <defs>
        <linearGradient id={`cg-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={g1} /><stop offset="0.5" stopColor={g2} /><stop offset="1" stopColor={g1} />
        </linearGradient>
        <radialGradient id={`cg-paper-${uid}`} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#fffdf6" /><stop offset="1" stopColor="#f3e8cf" />
        </radialGradient>
        <pattern id={`cg-geo-${uid}`} width="56" height="56" patternUnits="userSpaceOnUse">
          <polygon points={star(28, 28, 14)} fill="none" stroke={g1} strokeOpacity="0.09" strokeWidth="1" />
          <rect x="18" y="18" width="20" height="20" transform="rotate(45 28 28)" fill="none" stroke={emerald} strokeOpacity="0.05" />
        </pattern>
      </defs>

      <rect width={W} height={H} fill={`url(#cg-paper-${uid})`} />
      <rect width={W} height={H} fill={`url(#cg-geo-${uid})`} />
      {/* Borders: emerald band, then a double gold line */}
      <rect x="18" y="18" width={W - 36} height={H - 36} fill="none" stroke={emerald} strokeWidth="14" />
      <rect x="36" y="36" width={W - 72} height={H - 72} fill="none" stroke={`url(#cg-gold-${uid})`} strokeWidth="3" />
      <rect x="46" y="46" width={W - 92} height={H - 92} fill="none" stroke={`url(#cg-gold-${uid})`} strokeWidth="1" />
      {corners.map(([x, y], i) => (
        <g key={i}>
          <polygon points={star(x, y, 30)} fill={emerald} stroke={`url(#cg-gold-${uid})`} strokeWidth="2.5" />
          <polygon points={star(x, y, 15)} fill={`url(#cg-gold-${uid})`} />
        </g>
      ))}

      {/* Header */}
      <image href={certLogo} x={W / 2 - 18} y="52" width="36" height="36" />
      <text x={W / 2} y="118" textAnchor="middle" fontFamily="Amiri, 'Amiri Quran', 'Traditional Arabic', serif" fontSize="30" fill={emerald}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</text>
      <text x={W / 2} y="160" textAnchor="middle" fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif" fontSize="15" fontWeight="800" letterSpacing="6" fill={g1}>{BRAND.toUpperCase()} · {k.sub.toUpperCase()}</text>
      <text x={W / 2} y="222" textAnchor="middle" fontFamily="Fraunces, Georgia, 'Times New Roman', serif" fontSize="50" fontWeight="600" fill={ink}>{k.head}</text>
      <g transform={`translate(${W / 2} 250)`}>
        <line x1="-170" x2="-22" y1="0" y2="0" stroke={`url(#cg-gold-${uid})`} strokeWidth="2" />
        <polygon points={star(0, 0, 10)} fill={`url(#cg-gold-${uid})`} />
        <line x1="22" x2="170" y1="0" y2="0" stroke={`url(#cg-gold-${uid})`} strokeWidth="2" />
      </g>

      {/* Body */}
      <text x={W / 2} y="302" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="21" fill="#6b5f48">This certificate is proudly presented to</text>
      <text x={W / 2} y="378" textAnchor="middle" fontFamily="Fraunces, Georgia, 'Times New Roman', serif" fontSize={fit(who, 64, 22)} fontWeight="700" fill={emerald}>{who}</text>
      <line x1={W / 2 - 260} x2={W / 2 + 260} y1="400" y2="400" stroke={`url(#cg-gold-${uid})`} strokeWidth="1.5" />
      <text x={W / 2} y="442" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="20" fill="#6b5f48">{k.line}</text>
      <text x={W / 2} y="488" textAnchor="middle" fontFamily="Fraunces, Georgia, 'Times New Roman', serif" fontSize={fit(title, 34, 40)} fontWeight="600" fill={ink}>{title}</text>
      <text x={W / 2} y="526" textAnchor="middle" fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif" fontSize={fit(cert.detail || "", 16, 80)} fill="#6b5f48">{cert.detail}</text>

      {/* Seal */}
      <g transform={`translate(${W / 2} 600)`}>
        {gold && <path d="M-30 30 L-44 82 L-24 72 L-12 90 L0 40 Z M30 30 L44 82 L24 72 L12 90 L0 40 Z" fill={emerald} />}
        <polygon points={star(0, 0, 58)} fill={`url(#cg-gold-${uid})`} />
        <circle r="44" fill={gold ? emerald : "#fffaf0"} stroke={`url(#cg-gold-${uid})`} strokeWidth="3" />
        <circle r="38" fill="none" stroke={gold ? g2 : g1} strokeWidth="1" strokeDasharray="3 4" />
        <text y={k.seal.length > 1 ? 10 : 12} textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontWeight="700" fontSize={k.seal.length > 1 ? 30 : 36} fill={gold ? g2 : emerald}>{k.seal}</text>
      </g>

      {/* Footer: date and code */}
      <g fontFamily="'Plus Jakarta Sans', 'Helvetica Neue', Arial, sans-serif" fill={ink}>
        <line x1="150" x2="390" y1="660" y2="660" stroke={ink} strokeOpacity="0.35" />
        <text x="270" y="648" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="20">{issued(cert)}</text>
        <text x="270" y="684" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="3" fill="#8a7f6b">DATE ISSUED</text>
        <line x1={W - 390} x2={W - 150} y1="660" y2="660" stroke={ink} strokeOpacity="0.35" />
        <text x={W - 270} y="648" textAnchor="middle" fontFamily="Fraunces, Georgia, serif" fontSize="20">{cert.code}</text>
        <text x={W - 270} y="684" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="3" fill="#8a7f6b">CERTIFICATE NO.</text>
      </g>
      <text x={W / 2} y={H - 84} textAnchor="middle" direction="rtl" fontFamily="Amiri, 'Amiri Quran', serif" fontSize="19" fill="#8a7f6b">وَقُل رَّبِّ زِدْنِى عِلْمًا</text>
      <text x={W / 2} y={H - 62} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="13" fill="#8a7f6b">“My Lord, increase me in knowledge.” Ta-Ha 20:114</text>
    </svg>
  );
}

// Draws the certificate on a canvas (2x size) and downloads it as a PNG.
async function downloadPng(cert, name) {
  const holder = document.createElement("div");
  holder.style.cssText = "position:fixed;left:-9999px;top:0";
  document.body.appendChild(holder);
  const { createRoot } = await import("react-dom/client");
  const root = createRoot(holder);
  root.render(<CertificateArt cert={cert} name={name} />);
  await new Promise((r) => setTimeout(r, 60));
  const svg = holder.querySelector("svg");
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  const src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  root.unmount();
  holder.remove();
  const img = new Image();
  await new Promise((ok, fail) => { img.onload = ok; img.onerror = fail; img.src = src; });
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.drawImage(img, 0, 0, W, H);
  canvas.toBlob((blob) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${BRAND}-certificate-${cert.code}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }, "image/png");
}
