// Story clips: turns one scene into a vertical (9:16) video with DeenNest
// branding, to share on WhatsApp, TikTok, Instagram or YouTube Shorts. It is
// made right here in the browser (canvas + MediaRecorder), so it costs nothing:
// the scene's art with a slow camera move, the narration word by word, the
// recorded narrator voice and the verse recited by Mishary Alafasy.
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { findProphet } from "./prophets.js";
import { STORIES } from "./all.js";
import Scene from "./Scenes.jsx";
import { ayahAudio, loadSource } from "./narrator.js";
import { forSpeech, scriptFor, unmarkSpeech, voiceKey } from "./script.js";
import { BRAND } from "../brand.js";

const CW = 1080, CH = 1920, MAX = 58;
const UI = '"Plus Jakarta Sans", "Inter", system-ui, sans-serif';
const DISPLAY = '"Fraunces", Georgia, serif';
const AR = '"Amiri Quran", "Amiri", serif';

/* ---------- Picture of the scene ---------- */
const PROPS = ["fill", "stroke", "opacity", "fill-opacity", "stroke-opacity", "stroke-width", "display", "visibility", "stop-color", "stop-opacity", "mix-blend-mode", "transform", "transform-origin", "transform-box"];
function snapshot(svg) {
  const clone = svg.cloneNode(true);
  const a = svg.querySelectorAll("*"), b = clone.querySelectorAll("*");
  a.forEach((el, i) => {
    const cs = getComputedStyle(el);
    let st = "";
    for (const p of PROPS) { const v = cs.getPropertyValue(p); if (v && v !== "none" || p === "display") st += `${p}:${v};`; }
    b[i].setAttribute("style", st);
  });
  clone.setAttribute("width", "1600"); clone.setAttribute("height", "900");
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.removeAttribute("class");
  const xml = new XMLSerializer().serializeToString(clone);
  return new Promise((res) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  });
}

/* ---------- Sound ---------- */
let recordedKeys = null;
const getRecorded = () => (recordedKeys ||= fetch("/narration/index.json").then((r) => r.json()).then((d) => new Set(d.keys || [])).catch(() => new Set()));
async function decode(ctx, url) {
  try {
    const r = await fetch(url, { mode: "cors" });
    if (!r.ok) return null;
    return await ctx.decodeAudioData(await r.arrayBuffer());
  } catch { return null; }
}

// The timeline: [{ kind: "say"|"recite"|"pause", text, key, at, dur, buf }]
async function buildTimeline(ctx, scene, index) {
  const steps = await scriptFor(scene, { index });
  const have = await getRecorded();
  const out = [];
  let t = 0.8;
  for (const st of steps) {
    if (st.pause) { t += st.pause / 1000; continue; }
    let buf = null;
    if (st.say) { const k = voiceKey(forSpeech(st.say)); if (have.has(k)) buf = await decode(ctx, `/narration/${k}.mp3`); }
    if (st.recite) { try { buf = await decode(ctx, await ayahAudio(st.recite)); } catch { buf = null; } }
    // No recording: still give time to read the words.
    const dur = buf ? buf.duration : st.say ? Math.max(2, st.say.split(/\s+/).length * 0.36) : 0;
    if (!dur) continue;
    if (t + dur > MAX - 3) break;
    out.push({ kind: st.say ? "say" : "recite", text: st.say || "", key: st.recite, at: t, dur, buf });
    t += dur + 0.25;
  }
  return { items: out, total: Math.min(MAX, t + 3.2) };
}

/* ---------- Drawing ---------- */
function wrap(ctx, text, maxW) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const test = cur ? cur + " " + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}
const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

function drawFrame(ctx, t, { imgs, tl, meta, source }) {
  const { total, items } = tl;
  ctx.fillStyle = "#07120e";
  ctx.fillRect(0, 0, CW, CH);
  // Art: a square window, slow push-in and drift.
  const p = t / total;
  const z = 1.0 + 0.14 * p;
  const artH = 1180;
  ctx.save();
  ctx.beginPath(); ctx.rect(0, 0, CW, artH); ctx.clip();
  const s = (artH / 900) * z;
  const w = 1600 * s, h = 900 * s;
  const x = (CW - w) / 2 + Math.sin(p * Math.PI) * 30, y = (artH - h) / 2 - p * 30;
  for (const img of imgs) if (img) ctx.drawImage(img, x, y, w, h);
  ctx.restore();
  const g = ctx.createLinearGradient(0, artH - 380, 0, artH + 2);
  g.addColorStop(0, "rgba(7,18,14,0)"); g.addColorStop(1, "rgba(7,18,14,1)");
  ctx.fillStyle = g; ctx.fillRect(0, artH - 380, CW, 382);
  const top = ctx.createLinearGradient(0, 0, 0, 260);
  top.addColorStop(0, "rgba(0,0,0,.55)"); top.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = top; ctx.fillRect(0, 0, CW, 260);

  // Branding at the top.
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#e8c071";
  ctx.font = `700 44px ${DISPLAY}`;
  ctx.textAlign = "left";
  ctx.fillText(BRAND, 64, 110);
  ctx.fillStyle = "rgba(255,255,255,.75)";
  ctx.font = `600 28px ${UI}`;
  ctx.fillText("STORIES OF THE PROPHETS", 64, 152);

  // Title.
  const fade = ease(t / 1.2);
  ctx.globalAlpha = fade;
  ctx.textAlign = "left";
  ctx.fillStyle = "#e8c071";
  ctx.font = `700 30px ${UI}`;
  ctx.fillText(`PROPHET ${meta.prophet.toUpperCase()} · CHAPTER ${meta.n}`, 64, artH + 10);
  ctx.fillStyle = "#fff";
  ctx.font = `600 62px ${DISPLAY}`;
  ctx.fillText(meta.title, 64, artH + 90);
  ctx.globalAlpha = 1;

  // What is playing now.
  const now = items.find((it) => t >= it.at && t < it.at + it.dur + 0.25) || [...items].reverse().find((it) => t >= it.at);
  const box = artH + 170;
  if (now?.kind === "recite" && source) {
    const ay = source.find((x) => x.key === now.key);
    ctx.fillStyle = "rgba(232,192,113,.12)";
    roundRect(ctx, 48, box - 20, CW - 96, 440, 28); ctx.fill();
    ctx.textAlign = "center";
    ctx.fillStyle = "#f3d58e";
    ctx.font = `56px ${AR}`;
    ctx.direction = "rtl";
    const lines = wrap(ctx, ay?.arabic || "", CW - 180).slice(0, 4);
    lines.forEach((l, i) => ctx.fillText(l, CW / 2, box + 70 + i * 92));
    ctx.direction = "ltr";
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ctx.font = `600 30px ${UI}`;
    ctx.fillText(`Quran ${now.key} · recited by Mishary Alafasy`, CW / 2, box + 400);
  } else if (now) {
    const words = unmarkSpeech(now.text, "ﷺ").split(/\s+/);
    const shown = Math.ceil(words.length * Math.min(1, (t - now.at) / Math.max(0.5, now.dur * 0.92)));
    ctx.textAlign = "left";
    ctx.font = `500 46px ${UI}`;
    const lines = wrap(ctx, unmarkSpeech(now.text, "ﷺ"), CW - 128);
    let n = 0;
    const lh = 66;
    const maxLines = 8;
    const start = Math.max(0, lines.findIndex((l, i) => (n += l.split(/\s+/).length) >= shown && i >= 0) - maxLines + 1);
    lines.slice(start, start + maxLines).forEach((l, i) => {
      const before = lines.slice(0, start + i).join(" ").split(/\s+/).filter(Boolean).length;
      let xx = 64;
      l.split(/\s+/).forEach((wd, j) => {
        const on = before + j < shown;
        ctx.fillStyle = on ? "#fff" : "rgba(255,255,255,.18)";
        ctx.fillText(wd, xx, box + 40 + i * lh);
        xx += ctx.measureText(wd + " ").width;
      });
    });
  }

  // Footer.
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.font = `600 28px ${UI}`;
  ctx.fillText(`Watch the whole story on ${BRAND} · ${meta.host}`, CW / 2, CH - 70);
  ctx.fillStyle = "rgba(232,192,113,.85)";
  ctx.fillRect(64, CH - 130, (CW - 128) * Math.min(1, t / total), 6);

  // End card.
  const endIn = total - 2.6;
  if (t > endIn) {
    const a = ease((t - endIn) / 0.8);
    ctx.fillStyle = `rgba(6,17,13,${0.88 * a})`;
    ctx.fillRect(0, 0, CW, CH);
    ctx.globalAlpha = a;
    ctx.textAlign = "center";
    ctx.fillStyle = "#e8c071";
    ctx.font = `700 96px ${DISPLAY}`;
    ctx.fillText(BRAND, CW / 2, CH / 2 - 40);
    ctx.fillStyle = "#fff";
    ctx.font = `500 42px ${UI}`;
    ctx.fillText(`The story of Prophet ${meta.prophet}`, CW / 2, CH / 2 + 40);
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ctx.font = `600 34px ${UI}`;
    ctx.fillText(meta.host, CW / 2, CH / 2 + 110);
    ctx.globalAlpha = 1;
  }
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function pickMime() {
  const list = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
  return list.find((m) => window.MediaRecorder?.isTypeSupported?.(m)) || "";
}

export default function Clip() {
  const { id } = useParams();
  const [sp, setSp] = useSearchParams();
  const story = STORIES[id];
  const p = findProphet(id);
  const chN = Number(sp.get("ch")) || 1;
  const chapter = story?.chapters.find((c) => c.n === chN) || story?.chapters[0];
  const sIdx = Math.min(Number(sp.get("s")) || 0, (chapter?.scenes.length || 1) - 1);
  const scene = chapter?.scenes[sIdx];
  const hidden = useRef(null);
  const canvas = useRef(null);
  const [state, setState] = useState("loading"); // loading | ready | playing | recording | done
  const [info, setInfo] = useState(null);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const job = useRef(null);
  const meta = useMemo(() => chapter && { prophet: p.name, n: chapter.n, title: chapter.title, host: location.host }, [chapter, p]);

  const stop = () => { const j = job.current; if (!j) return; j.stopped = true; cancelAnimationFrame(j.raf); j.sources?.forEach((s) => { try { s.stop(); } catch { /* ignore */ } }); try { j.rec?.state === "recording" && j.rec.stop(); } catch { /* ignore */ } };
  useEffect(() => () => { stop(); info?.ctx?.close?.(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Prepare: picture of the scene + the sound timeline.
  useEffect(() => {
    if (!scene) return;
    let alive = true;
    stop();
    setState("loading"); setFile(null); setError("");
    (async () => {
      await new Promise((r) => setTimeout(r, 1600)); // let the scene settle into place
      if (!alive || !hidden.current) return;
      const svgs = [...hidden.current.querySelectorAll("svg.st-svg")];
      const imgs = await Promise.all(svgs.map(snapshot));
      const ctx = info?.ctx || new (window.AudioContext || window.webkitAudioContext)();
      const [tl, source] = await Promise.all([buildTimeline(ctx, scene, sIdx + chapter.n), loadSource(scene).catch(() => [])]);
      if (!alive) return;
      const data = { imgs, tl, meta, source: (source || []).filter((x) => x.kind === "ayah"), ctx };
      setInfo(data);
      const c = canvas.current.getContext("2d");
      drawFrame(c, 1.5, data);
      setState("ready");
    })().catch((e) => { if (alive) { setError(e.message || "Could not prepare the clip."); setState("ready"); } });
    return () => { alive = false; };
  }, [scene]); // eslint-disable-line react-hooks/exhaustive-deps

  const run = async (record) => {
    if (!info) return;
    stop();
    setFile(null); setError("");
    const { ctx, tl } = info;
    await ctx.resume();
    const dest = ctx.createMediaStreamDestination();
    const t0 = ctx.currentTime + 0.15;
    const sources = tl.items.filter((it) => it.buf).map((it) => {
      const s = ctx.createBufferSource();
      s.buffer = it.buf;
      s.connect(ctx.destination);
      s.connect(dest);
      s.start(t0 + it.at);
      return s;
    });
    const j = { sources, stopped: false };
    job.current = j;
    const c = canvas.current.getContext("2d");
    if (record) {
      const mime = pickMime();
      if (!mime || !canvas.current.captureStream) { setError("This browser can't record video. Try Chrome on a computer or Android, or Safari 15+ on iPhone."); stop(); return; }
      const stream = new MediaStream([...canvas.current.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
      const chunks = [];
      const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 6_000_000 });
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.onstop = () => {
        if (!chunks.length) return;
        const type = mime.split(";")[0];
        const ext = type === "video/mp4" ? "mp4" : "webm";
        const blob = new Blob(chunks, { type });
        setFile({ url: URL.createObjectURL(blob), blob, name: `deennest-${id}-ch${chapter.n}-scene${sIdx + 1}.${ext}`, type });
        setState("done");
      };
      rec.start(500);
      j.rec = rec;
    }
    setState(record ? "recording" : "playing");
    const tick = () => {
      if (j.stopped) return;
      const t = ctx.currentTime - t0;
      drawFrame(c, Math.max(0, t), info);
      if (t >= tl.total) {
        j.stopped = true;
        if (j.rec) j.rec.stop(); else setState("ready");
        return;
      }
      j.raf = requestAnimationFrame(tick);
    };
    tick();
  };

  const share = async () => {
    try {
      const f = new File([file.blob], file.name, { type: file.type });
      if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], title: `Prophet ${p.name} · ${BRAND}`, text: `The story of Prophet ${p.name}, on ${BRAND}` }); return; }
    } catch { /* fall back to download */ }
    const a = document.createElement("a"); a.href = file.url; a.download = file.name; a.click();
  };

  if (!story || !chapter) return <div className="card">Story not found. <Link to="/stories">Back</Link></div>;
  const set = (k, v) => { const n = new URLSearchParams(sp); n.set(k, v); if (k === "ch") n.set("s", "0"); setSp(n, { replace: true }); };
  const busy = state === "loading" || state === "recording";
  return (
    <div className="clip">
      <Link to={`/stories/${id}`} className="sx-back">← Prophet {p.name}</Link>
      <h1 className="tp-title">Make a story clip 🎬</h1>
      <p className="muted">A vertical video of one scene, with the narrator, the recitation and {BRAND} branding. Made on your device, free. Up to {MAX} seconds.</p>
      <div className="clip-layout">
        <div className="clip-phone"><canvas ref={canvas} width={CW} height={CH} aria-label="Clip preview" />{state === "loading" && <span className="clip-wait">Preparing…</span>}</div>
        <div className="clip-side card">
          <label><span>Chapter</span>
            <select value={chapter.n} onChange={(e) => set("ch", e.target.value)} disabled={busy}>{story.chapters.map((c) => <option key={c.n} value={c.n}>{c.n}. {c.title}</option>)}</select>
          </label>
          <label><span>Scene</span>
            <select value={sIdx} onChange={(e) => set("s", e.target.value)} disabled={busy}>{chapter.scenes.map((s, i) => <option key={i} value={i}>{i + 1}. {s.text.slice(0, 60)}…</option>)}</select>
          </label>
          {info && <p className="small muted">Length: {Math.round(info.tl.total)} seconds{info.tl.items.some((x) => x.kind === "recite" && x.buf) ? " · with recitation" : ""}</p>}
          <div className="gm-row">
            {state === "playing" ? <button type="button" className="btn btn-ghost" onClick={() => { stop(); setState("ready"); }}>■ Stop</button>
              : <button type="button" className="btn btn-ghost" onClick={() => run(false)} disabled={busy}>▶ Preview</button>}
            <button type="button" className="btn btn-gold" onClick={() => run(true)} disabled={busy || state === "playing"}>{state === "recording" ? "● Recording…" : "🎬 Make the clip"}</button>
          </div>
          {state === "recording" && <p className="small muted">Recording in real time. Keep this tab open until it finishes.</p>}
          {file && (
            <div className="clip-done anim-up">
              <b>Your clip is ready ✓</b>
              <div className="gm-row">
                <button type="button" className="btn btn-gold" onClick={share}>Share</button>
                <a className="btn btn-ghost" href={file.url} download={file.name}>Download</a>
              </div>
              {file.type === "video/webm" && <small className="muted">Saved as WebM. WhatsApp and YouTube take it; for Instagram, Chrome 126+ or Safari make MP4.</small>}
            </div>
          )}
          {error && <div className="notice" role="alert">{error}</div>}
        </div>
      </div>
      <div className="clip-hidden" ref={hidden} aria-hidden="true"><Scene key={scene.art} art={scene.art} narrow /></div>
    </div>
  );
}
