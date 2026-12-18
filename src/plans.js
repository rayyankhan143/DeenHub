// DeenNest plans, in one place (also imported by the server).
//
// Free forever: the Quran, Hadith and Duas & Azkar (and Home, your profile and
// settings). Everything else belongs to a paid plan.
// There are NO payments yet. While TRIAL_ALL_UNLOCKED is true, everything is open
// to everyone, and the plan badges only show what will be paid later.
// To end the trial one day: set it to false (and add payments first).
export const TRIAL_ALL_UNLOCKED = true;

// Anyone can start a free week of everything, no card needed, by pressing
// "Start my free week" (the weekly popup, src/pages/TrialPopup.jsx, or the
// "Your plan" box on /plan; users.trial_started_at). It never starts by itself.
export const TRIAL_DAYS = 7;

// Yearly = pay for 8 months, get 12.
export const YEARLY_MONTHS = 8;

// `includes` is the short list; `features` is the full list on the pricing page
// (/plan, src/pages/Pricing.jsx), headed by `from` ("Everything in Plus, and:").
export const PLANS = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    emoji: "🌱",
    blurb: "The Quran, hadith and duas. Free forever.",
    includes: ["The whole Quran with audio and translations", "The six hadith books, with grades", "Duas and azkar with a tap counter"],
    features: [
      "The whole Quran, with recitation and translations",
      "Save the Quran for reading offline",
      "The six hadith books, each hadith with its grade",
      "Morning, evening, after-salah and sleep adhkar",
      "Tasbih counter",
      "Bookmarks for ayat and hadith",
      "Ayah and hadith of the day",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    monthly: 2.99,
    emoji: "💎",
    blurb: "Everything in DeenNest, for one person.",
    popular: true,
    includes: ["Stories of the Prophets and the Academy", "Prayer times, alerts, XP and levels", "All tools (Zakat, Qibla, Qada, Ramadan…)", "Arena competitions, Community and chat"],
    from: "Everything in Free, and:",
    features: [
      "Stories of the Prophets, Adam to Muhammad ﷺ",
      "The Academy: Fiqh, Tajweed, Seerah, Hifz, with certificates",
      "Prayer times, prayer alerts and the daily Sunnah checklist",
      "XP, levels, frames and the leaderboards",
      "Arena competitions with prizes and certificates",
      "Friends, groups and chat",
      "Every tool: Zakat, Qibla, Qada, Fasts, Ramadan, Khatm, Halal checker and more",
      "Ramadan, Hajj and New Muslim programs",
      "The Daily Surprise video",
    ],
  },
  {
    id: "family",
    name: "Family",
    monthly: 5.99,
    people: 6,
    emoji: "🏡",
    blurb: "Plus for up to 6 people, with the parent dashboard.",
    includes: ["Everything in Plus, for up to 6 people", "Parent dashboard: prayers, Quran, stories, streaks", "Link your children's own accounts", "Share material and set goals with your own rewards"],
    from: "Everything in Plus, for up to 6 people, and:",
    features: [
      "Parent dashboard: each child's prayers, Quran pages and streak",
      "A weekly report for parents, with every quiz score",
      "Link your children's own accounts with a code or an invite",
      "Share story chapters, lessons and surahs with a child",
      "Set goals with your own real-life rewards",
      "Praise and gentle reminders in the Inbox",
    ],
  },
  {
    id: "teacher",
    name: "Teacher",
    monthly: 4.99,
    emoji: "🧑‍🏫",
    blurb: "Plus, and classes for your students.",
    includes: ["Everything in Plus", "Up to 10 classes, 80 students each", "Invite students, send tasks and material", "Write exams and see every student's score"],
    from: "Everything in Plus, and:",
    features: [
      "Up to 10 classes, 80 students each",
      "Invite students by code, Deen ID or email",
      "Send tasks, links, story chapters and lessons",
      "Write exams and see every student's score",
      "Live class quizzes with a speed leaderboard",
      "Class XP board for your students",
    ],
  },
];

export const FAMILY_MAX = PLANS.find((p) => p.id === "family").people;
export const findPlan = (id) => PLANS.find((p) => p.id === id) || PLANS[0];
export const yearly = (plan) => Math.round(plan.monthly * YEARLY_MONTHS * 100) / 100;
export const price = (n) => (n ? `$${n.toFixed(2)}` : "Free");

// Pages that stay free. Every other app page is part of a paid plan.
const FREE = ["/home", "/quran", "/hadith", "/duas", "/settings", "/profile", "/help", "/rewards", "/plan", "/prizes", "/install", "/learn", "/worship", "/together", "/bookmarks"];

// Which plan a page belongs to: "free", "plus", "family" or "teacher".
export function planFor(path) {
  if (FREE.some((p) => path === p || path.startsWith(p + "/"))) return "free";
  if (path === "/family" || path.startsWith("/family/")) return "family";
  if (path === "/classes" || path.startsWith("/classes/")) return "teacher";
  return "plus";
}

// Days left in an account's free week (0 if not started or over). `trial_started_at`
// comes from the server ("YYYY-MM-DD HH:MM:SS", UTC).
export function trialDaysLeft(user, now = Date.now()) {
  const at = user?.trial_started_at;
  if (!at) return 0;
  const start = Date.parse(String(at).replace(" ", "T") + (String(at).endsWith("Z") ? "" : "Z"));
  if (!start) return 0;
  return Math.max(0, Math.ceil((start + TRIAL_DAYS * 864e5 - now) / 864e5));
}

// Days of Plus left from a claimed prize (users.plus_until), 0 if none.
export function plusDaysLeft(user, now = Date.now()) {
  const at = user?.plus_until;
  if (!at) return 0;
  const end = Date.parse(String(at).replace(" ", "T") + (String(at).endsWith("Z") ? "" : "Z"));
  return end ? Math.max(0, Math.ceil((end - now) / 864e5)) : 0;
}

// The plan someone has right now. No payments yet: "plus" while a claimed prize
// lasts, "trial" during their free week, "free" otherwise.
export function userPlan(user) {
  if (plusDaysLeft(user) > 0) return "plus";
  return trialDaysLeft(user) > 0 ? "trial" : "free";
}

// Can this person open this page? `userPlan` is their plan id (always "free" for now).
// Family members and class students get what their family or teacher pays for.
export function canUse(path, userPlan = "free") {
  if (TRIAL_ALL_UNLOCKED) return true;
  const need = planFor(path);
  if (need === "free" || userPlan === "trial") return true;
  if (need === "plus") return userPlan !== "free";
  return userPlan === need;
}

// ---------- plan rewards (prizes) ----------
// Earned now, used once payments start (worker/rewards.js, table plan_rewards).
// Arena competitions made by the admin: each player gets only their best tier,
// and every discount is for ONE month, so prizes stay scarce.
export const COMPETITION_PRIZES = [
  { upTo: 1, percent: 100, months: 1, label: "1 month of Plus free" },
  { upTo: 2, percent: 70, months: 1, label: "70% off Plus for 1 month" },
  { upTo: 3, percent: 50, months: 1, label: "50% off Plus for 1 month" },
  { upTo: 5, percent: 35, months: 1, label: "35% off Plus for 1 month" },
  { upTo: 10, percent: 25, months: 1, label: "25% off Plus for 1 month" },
  { upTo: 20, percent: 15, months: 1, label: "15% off Plus for 1 month" },
  { upTo: 25, percent: 10, months: 1, label: "10% off Plus for 1 month" },
];
export const PRIZE_PLACES = COMPETITION_PRIZES.at(-1).upTo;
export const planPrizeFor = (rank) => (rank >= 1 ? COMPETITION_PRIZES.find((p) => rank <= p.upTo) || null : null);

// Reaching the highest XP level (Legend): 1 year of Plus free (not forever, so an
// account isn't worth selling), plus a permanent Legend badge and frame.
export const LEGEND_PRIZE = { percent: 100, months: 12, label: "1 year of Plus free" };
