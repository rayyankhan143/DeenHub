// Gift videos: the player in its gift look, the "you unwrapped a gift" popup,
// which gifts this account has earned, and the /gifts page.
//
// Earned from: an Academy unit exam (UNITS in courses.js), a whole Academy
// course (COURSE_GIFTS), or every 4 Sins videos watched with their quick
// questions answered (SIN_GIFT_GROUP). Admins can open all of them (testing).
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import SurprisePlayer, { primeAudio } from "../surprise/Player.jsx";
import { COURSES, COURSE_GIFTS, UNITS } from "../academy/courses.js";
import { SIN_GIFT_GROUP, SIN_VIDEOS } from "../sins/lessons.js";
import { GIFTS, GIFT_KINDS, findGift, giftOpening } from "./gifts.js";
import { api } from "../compete/api.js";
import { useAuth } from "../state/auth.jsx";
import "./gifts.css";

/* ---------- Sins: quick questions answered on this device ---------- */
const SIN_KEY = "deenhub_sins_checked";
export const sinsChecked = () => { try { return new Set(JSON.parse(localStorage.getItem(SIN_KEY) || "[]")); } catch { return new Set(); } };
export function markSinChecked(id) {
  const s = sinsChecked(); s.add(id);
  try { localStorage.setItem(SIN_KEY, JSON.stringify([...s])); } catch { /* ignore */ }
  return sinGiftFor(id, s);
}
// The Sins groups of 4, in list order, each with its gift.
const SIN_GIFT_IDS = ["ibn-fadlan", "piri-reis", "qarawiyyin"];
export const SIN_GROUPS = SIN_GIFT_IDS.map((gift, i) => ({ gift, ids: SIN_VIDEOS.slice(i * SIN_GIFT_GROUP, (i + 1) * SIN_GIFT_GROUP).map((v) => v.id) }));
// If finishing `id` just completed its group, that group's gift id.
export function sinGiftFor(id, checked = sinsChecked()) {
  const g = SIN_GROUPS.find((x) => x.ids.includes(id));
  return g && g.ids.every((x) => checked.has(x)) ? g.gift : null;
}

/* ---------- where each gift comes from ---------- */
export const GIFT_SOURCES = (() => {
  const out = {};
  for (const c of COURSES) {
    (UNITS[c.id] || []).forEach((u, i) => { out[u.gift] = { kind: "unit", course: c, unit: u, n: i + 1, how: `Pass ${c.title}, unit ${i + 1} (${u.title})`, link: `/academy/${c.id}` }; });
    if (COURSE_GIFTS[c.id]) out[COURSE_GIFTS[c.id]] = { kind: "course", course: c, how: `Finish the whole ${c.title} (final exam)`, link: `/academy/${c.id}` };
  }
  SIN_GROUPS.forEach((g, i) => { out[g.gift] = { kind: "sins", how: `Watch Sins videos ${i * SIN_GIFT_GROUP + 1} to ${(i + 1) * SIN_GIFT_GROUP} and answer their questions`, link: "/sins" }; });
  return out;
})();

export function earnedGifts(progress, checked = sinsChecked()) {
  const out = new Set();
  for (const c of COURSES) {
    for (const u of UNITS[c.id] || []) if (progress?.units?.[c.id]?.[u.id]) out.add(u.gift);
    const ex = progress?.exams?.[c.id];
    if (ex && ex.pct >= 75 && COURSE_GIFTS[c.id]) out.add(COURSE_GIFTS[c.id]);
  }
  for (const g of SIN_GROUPS) if (g.ids.every((x) => checked.has(x))) out.add(g.gift);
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
      endNote={<p className="next">🎁 A gift for your hard work. <Link to="/gifts" onClick={onClose} style={{ color: "#f3d58e" }}>See all your gifts →</Link></p>}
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
          <p className="small">It stays in <Link to="/gifts" onClick={onClose}>your gifts</Link>, to watch again any time.</p>
        </div>
      )}
    </div>,
    document.body,
  );
}

/* ---------- /gifts ---------- */
export default function GiftsPage() {
  const { user } = useAuth();
  const admin = user?.role === "admin";
  const [progress, setProgress] = useState(null);
  const [play, setPlay] = useState(null);
  useEffect(() => { api("/api/academy/progress").then(setProgress).catch(() => setProgress({})); }, []);
  const earned = earnedGifts(progress);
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
