// Gift videos: the player in its gift look, the "you unwrapped a gift" popup,
// which gifts this account has earned, and the /gifts page.
//
// Earned from: an Academy unit exam (UNITS in courses.js), a whole Academy
// course (COURSE_GIFTS), or one of the 4 Sins videos that secretly carry a
// gift (different for every account, never shown which; SIN_GIFT_COUNT).
// Nobody can browse the list except admins (/gifts and the admin dashboard);
// an earned gift can be watched again where it was earned.
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import SurprisePlayer, { primeAudio } from "../surprise/Player.jsx";
import { COURSES, COURSE_GIFTS, UNITS } from "../academy/courses.js";
import { SIN_GIFT_COUNT, SIN_VIDEOS } from "../sins/lessons.js";
import { GIFTS, GIFT_KINDS, findGift, giftOpening } from "./gifts.js";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import "./gifts.css";

/* ---------- Sins: quick questions answered on this device ---------- */
const SIN_KEY = "deenhub_sins_checked";
export const sinsChecked = () => { try { return new Set(JSON.parse(localStorage.getItem(SIN_KEY) || "[]")); } catch { return new Set(); } };
// Records the answered video; returns its gift id if it carries one.
export function markSinChecked(id, uid) {
  const s = sinsChecked(); s.add(id);
  try { localStorage.setItem(SIN_KEY, JSON.stringify([...s])); } catch { /* ignore */ }
  return sinGiftFor(id, uid);
}
// The Sins gifts, and which 4 videos carry them for this account: picked at
// random from the account id, so friends' lists differ and nobody can say
// "only watch these".
export const SIN_GIFT_IDS = ["ibn-fadlan", "piri-reis", "qarawiyyin", "idrisi"].slice(0, SIN_GIFT_COUNT);
function seeded(n) {
  let a = (Number(n) || 0) * 2654435761 + 97;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function sinGiftLessons(uid) {
  const rnd = seeded(uid);
  const ids = SIN_VIDEOS.map((v) => v.id);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids.slice(0, SIN_GIFT_IDS.length);
}
export function sinGiftFor(id, uid) {
  const i = sinGiftLessons(uid).indexOf(id);
  return i < 0 ? null : SIN_GIFT_IDS[i];
}

/* ---------- where each gift comes from ---------- */
export const GIFT_SOURCES = (() => {
  const out = {};
  for (const c of COURSES) {
    (UNITS[c.id] || []).forEach((u, i) => { out[u.gift] = { kind: "unit", course: c, unit: u, n: i + 1, how: `Pass ${c.title}, unit ${i + 1} (${u.title})`, link: `/academy/${c.id}` }; });
    if (COURSE_GIFTS[c.id]) out[COURSE_GIFTS[c.id]] = { kind: "course", course: c, how: `Finish the whole ${c.title} (final exam)`, link: `/academy/${c.id}` };
  }
  SIN_GIFT_IDS.forEach((g) => { out[g] = { kind: "sins", how: "Hidden in one of the Sins videos (a different one for each account)", link: "/sins" }; });
  return out;
})();

export function earnedGifts(progress, uid, checked = sinsChecked()) {
  const out = new Set();
  for (const c of COURSES) {
    for (const u of UNITS[c.id] || []) if (progress?.units?.[c.id]?.[u.id]) out.add(u.gift);
    const ex = progress?.exams?.[c.id];
    if (ex && ex.pct >= 75 && COURSE_GIFTS[c.id]) out.add(COURSE_GIFTS[c.id]);
  }
  sinGiftLessons(uid).forEach((id, i) => { if (checked.has(id)) out.add(SIN_GIFT_IDS[i]); });
  return out;
}

/* ---------- the player in its gift look ---------- */
const Badge = () => <span className="gift-badge">✔ TRUE STORY</span>;
export function GiftPlayer({ gift, onClose, autoplay = false }) {
  const k = GIFT_KINDS[gift.type] || GIFT_KINDS.believe;
  const video = useMemo(() => ({ ...gift, kind: `${k.icon} ${k.label}` }), [gift, k]);
  return (
    <SurprisePlayer
      key={gift.id}
      video={video}
      autoplay={autoplay}
      onClose={onClose}
      variant="gift"
      kicker="🎁 Gift video"
      intro={`🎁 ${gift.title}`}
      opening={giftOpening}
      badge={<Badge />}
      endLabel="Why it matters"
      seenKey="deenhub_gift_last"
      note="A true story from history: the sources are listed at the end."
      endNote={<p className="next">🎁 A gift for your hard work. You can watch it again where you earned it.</p>}
    />
  );
}

// "You unwrapped a gift!" then the video, over the page.
export function GiftPopup({ id, onClose }) {
  const gift = findGift(id);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);
  if (!gift) return null;
  return createPortal(
    <div className="sv-overlay gift-overlay" role="dialog" aria-modal="true" aria-label="Gift video" onClick={(e) => e.target === e.currentTarget && onClose()}>
      {open ? <GiftPlayer gift={gift} autoplay onClose={onClose} /> : (
        <div className="gift-unwrap anim-up">
          <div className="gift-box" aria-hidden="true"><span className="lid" /><span className="body" /><span className="bow">🎀</span></div>
          <small>You unwrapped a gift!</small>
          <h2>{gift.title}</h2>
          <p><Badge /> {GIFT_KINDS[gift.type]?.icon} {GIFT_KINDS[gift.type]?.label}</p>
          <div className="row">
            <button className="sv-btn main" onClick={() => { primeAudio(); setOpen(true); }}>▶ Watch it now</button>
            <button className="sv-btn" onClick={onClose}>Later</button>
          </div>
          <p className="small">You can watch it again later from the place you earned it.</p>
        </div>
      )}
    </div>,
    document.body,
  );
}

// "Watch again" for a gift this account has earned (shown where it was earned).
export function GiftAgain({ id, children }) {
  const [open, setOpen] = useState(false);
  const gift = findGift(id);
  if (!gift) return null;
  return (
    <>
      <button type="button" className="link-btn" onClick={() => { primeAudio(); setOpen(true); }}>{children}</button>
      {open && createPortal(
        <div className="sv-overlay gift-overlay" role="dialog" aria-modal="true" aria-label={gift.title} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <GiftPlayer gift={gift} autoplay onClose={() => setOpen(false)} />
        </div>,
        document.body,
      )}
    </>
  );
}

/* ---------- every gift (admins only: /gifts and the admin dashboard) ---------- */
export function AdminGifts() {
  const [play, setPlay] = useState(null);
  return (
    <>
      <div className="admin-vids">
        {GIFTS.map((g, i) => (
          <button type="button" key={g.id} className="admin-vid" onClick={() => { primeAudio(); setPlay(g); }}>
            <span className="n">{GIFT_KINDS[g.type]?.icon || i + 1}</span>
            <span><b>{i + 1}. {g.title}</b><small>{GIFT_KINDS[g.type]?.label} · {GIFT_SOURCES[g.id]?.how || "not given anywhere yet"}</small></span>
          </button>
        ))}
      </div>
      {play && createPortal(
        <div className="sv-overlay gift-overlay" role="dialog" aria-modal="true" aria-label={play.title} onClick={(e) => e.target === e.currentTarget && setPlay(null)}>
          <GiftPlayer gift={play} autoplay onClose={() => setPlay(null)} />
        </div>,
        document.body,
      )}
    </>
  );
}

/* ---------- /gifts (admins only) ---------- */
export default function GiftsPage() {
  const { user } = useAuth();
  const admin = user?.role === "admin";
  const [progress, setProgress] = useState(null);
  const [play, setPlay] = useState(null);
  useEffect(() => { api("/api/academy/progress").then(setProgress).catch(() => setProgress({})); }, []);
  const earned = earnedGifts(progress, user?.id);
  // Unwrapped first, then in the order they are earned (course by course, then Sins).
  const rank = Object.keys(GIFT_SOURCES);
  const pos = (g) => (earned.has(g.id) ? 0 : 1000) + (rank.includes(g.id) ? rank.indexOf(g.id) : 999);
  const order = [...GIFTS].sort((a, b) => pos(a) - pos(b));
  return (
    <section className="gifts-page">
      <PageHero kicker="Gift videos" title="Your gifts" arabic="هَدَايَا">
        True stories from Muslim history: real adventures, believe-it-or-not facts, mysteries and animals. Unwrap one by finishing an Academy unit, a whole course, or four Sins lessons.
      </PageHero>
      <p className="gift-count card">🎁 You have unwrapped <b>{earned.size}</b> of {GIFTS.length} gifts.{admin ? " As an admin you can open all of them to test." : ""}</p>
      <div className="gift-grid">
        {order.map((g, i) => {
          const got = earned.has(g.id) || admin;
          const src = GIFT_SOURCES[g.id];
          const k = GIFT_KINDS[g.type];
          return (
            <div key={g.id} className={`card gift-card anim-up ${got ? "open" : "locked"}`} style={{ "--d": `${i * 25}ms` }}>
              <button type="button" className="gift-thumb" disabled={!got} onClick={() => { primeAudio(); setPlay(g); }} aria-label={got ? `Play ${g.title}` : "Locked gift"}>
                {got ? <><span aria-hidden="true">{k?.icon}</span><i aria-hidden="true">▶</i></> : <span className="wrapped" aria-hidden="true">🎁</span>}
              </button>
              <div>
                <small className="gift-kind">{k?.label}{got && !earned.has(g.id) ? " · admin preview" : ""}</small>
                <b>{got ? g.title : "A wrapped gift"}</b>
                <span className="small muted">{src ? (got ? `From: ${src.how.replace(/^(Pass|Finish the whole|Watch) /, "")}` : <Link to={src.link}>{src.how} →</Link>) : ""}</span>
              </div>
            </div>
          );
        })}
      </div>
      {play && createPortal(
        <div className="sv-overlay gift-overlay" role="dialog" aria-modal="true" aria-label={play.title} onClick={(e) => e.target === e.currentTarget && setPlay(null)}>
          <GiftPlayer gift={play} autoplay onClose={() => setPlay(null)} />
        </div>,
        document.body,
      )}
    </section>
  );
}
