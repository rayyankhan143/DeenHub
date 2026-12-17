import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { api } from "../compete/api.js";

// A small "Report a problem" tab on the right edge of every app page.
// The page address, device/browser and account are added automatically.

function deviceInfo() {
  const n = navigator;
  const standalone = window.matchMedia?.("(display-mode: standalone)").matches || n.standalone;
  const theme = document.documentElement.dataset.theme || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  return [
    n.userAgent,
    `screen ${screen.width}x${screen.height}, window ${innerWidth}x${innerHeight}, dpr ${devicePixelRatio}`,
    standalone ? "installed app" : "browser tab",
    `theme ${theme}`,
    n.onLine ? "online" : "offline",
    `lang ${n.language}`,
    `tz ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
  ].join(" · ");
}

// Shrinks a picture to a JPEG of at most 1100px on the long side.
function shrink(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1100 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      let q = 0.7, out = c.toDataURL("image/jpeg", q);
      while (out.length > 550_000 && q > 0.3) out = c.toDataURL("image/jpeg", (q -= 0.15));
      resolve(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("That file isn't a picture.")); };
    img.src = url;
  });
}

export default function ReportButton() {
  const { pathname, search, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [shot, setShot] = useState(null);
  const [state, setState] = useState(null); // null | "sending" | "sent" | error text
  const box = useRef(null);

  useEffect(() => { if (open) box.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  // Competitions run full screen with anti-cheat checks, so keep out of the way there.
  if (pathname.startsWith("/arena")) return null;

  function close() {
    setOpen(false);
    if (state === "sent") { setText(""); setShot(null); setState(null); }
  }
  async function pick(e) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try { setShot(await shrink(f)); } catch (err) { setState(err.message); }
  }
  async function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setState("sending");
    try {
      await api("/api/reports", { body: text, page: pathname + search + hash, device: deviceInfo(), screenshot: shot });
      setState("sent");
    } catch (err) {
      setState(err.message);
    }
  }

  return (
    <>
      <button type="button" className="rp-tab" onClick={() => setOpen(true)} aria-label="Report a problem" title="Report a problem">
        <span aria-hidden="true">🐞</span><span className="rp-tab-text">Report</span>
      </button>
      {open && (
        <div className="rp-wrap" onClick={close}>
          <div className="card rp-card" role="dialog" aria-modal="true" aria-labelledby="rp-title" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="rp-x" onClick={close} aria-label="Close">×</button>
            {state === "sent" ? (
              <div className="rp-done">
                <p className="win-medal">🤲</p>
                <h2 id="rp-title">Thank you!</h2>
                <p className="muted">Your report reached the team. JazakAllahu khayran for helping make the app better.</p>
                <button type="button" className="btn btn-primary" onClick={close}>Close</button>
              </div>
            ) : (
              <form onSubmit={send} className="rp-form">
                <h2 id="rp-title">Report a problem</h2>
                <p className="muted small">Something broken, wrong or confusing on this page? Tell us. This page's address and your device are added for you.</p>
                <textarea ref={box} rows={4} maxLength={3000} placeholder="What went wrong? What did you expect to happen?" value={text} onChange={(e) => setText(e.target.value)} />
                <div className="rp-shot">
                  {shot ? (
                    <>
                      <img src={shot} alt="Your screenshot" />
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShot(null)}>Remove picture</button>
                    </>
                  ) : (
                    <label className="btn btn-ghost btn-sm">
                      📎 Add a screenshot (optional)
                      <input type="file" accept="image/*" hidden onChange={pick} />
                    </label>
                  )}
                </div>
                {state && state !== "sending" && <div className="notice" role="alert">{state}</div>}
                <button type="submit" className="btn btn-primary" disabled={!text.trim() || state === "sending"}>
                  {state === "sending" ? "Sending…" : "Send report"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
