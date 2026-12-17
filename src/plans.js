// DeenNest plans, in one place (also imported by the server).
//
// Free forever: the Quran, Hadith and Duas & Azkar (and Home, your profile and
// settings). Everything else belongs to a paid plan.
// There are NO payments yet. While TRIAL_ALL_UNLOCKED is true, everything is open
// to everyone, and the plan badges only show what will be paid later.
// To end the trial one day: set it to false (and add payments first).
export const TRIAL_ALL_UNLOCKED = true;

// Every new account gets a free week of everything, no card needed. After that
// they drop to Free (until payments exist and they pick a plan).
export const TRIAL_DAYS = 7;

// Yearly = pay for 8 months, get 12.
export const YEARLY_MONTHS = 8;

export const PLANS = [
  {
    id: "free",
    name: "Free",
    monthly: 0,
    emoji: "🌱",
    blurb: "Free forever.",
    includes: ["The whole Quran with audio and translations", "The six hadith books, with grades", "Duas and azkar with a tap counter"],
  },
  {
    id: "plus",
    name: "Plus",
    monthly: 2.99,
    emoji: "💎",
    blurb: "Everything in DeenNest, for one person.",
    includes: ["Stories of the Prophets and the Academy", "Prayer times, alerts, XP and levels", "All tools (Zakat, Qibla, Qada, Ramadan…)", "Arena competitions, Community and chat"],
  },
  {
    id: "family",
    name: "Family",
    monthly: 5.99,
    people: 6,
    emoji: "🏡",
    blurb: "Plus for up to 6 people, with the parent dashboard.",
    includes: ["Everything in Plus, for up to 6 people", "Parent dashboard: prayers, Quran, stories, streaks", "Logins you make for your children", "Share material and set goals with your own rewards"],
  },
  {
    id: "teacher",
    name: "Teacher",
    monthly: 4.99,
    emoji: "🧑‍🏫",
    blurb: "Plus, and classes for your students.",
    includes: ["Everything in Plus", "Up to 10 classes, 80 students each", "Make student logins, send tasks and material", "Write exams and see every student's score"],
  },
];

export const FAMILY_MAX = PLANS.find((p) => p.id === "family").people;
export const findPlan = (id) => PLANS.find((p) => p.id === id) || PLANS[0];
export const yearly = (plan) => Math.round(plan.monthly * YEARLY_MONTHS * 100) / 100;
export const price = (n) => (n ? `$${n.toFixed(2)}` : "Free");

// Pages that stay free. Every other app page is part of a paid plan.
const FREE = ["/home", "/quran", "/hadith", "/duas", "/settings", "/profile", "/help", "/plan", "/install", "/learn", "/worship", "/together", "/bookmarks"];

// Which plan a page belongs to: "free", "plus", "family" or "teacher".
export function planFor(path) {
  if (FREE.some((p) => path === p || path.startsWith(p + "/"))) return "free";
  if (path === "/family" || path.startsWith("/family/")) return "family";
  if (path === "/classes" || path.startsWith("/classes/")) return "teacher";
  return "plus";
}

// Days left in an account's own free week (0 when it's over). `created_at` is
// the account's creation time from the server ("YYYY-MM-DD HH:MM:SS", UTC).
export function trialDaysLeft(user, now = Date.now()) {
  if (!user?.created_at) return 0;
  const start = Date.parse(String(user.created_at).replace(" ", "T") + (String(user.created_at).endsWith("Z") ? "" : "Z"));
  if (!start) return 0;
  return Math.max(0, Math.ceil((start + TRIAL_DAYS * 864e5 - now) / 864e5));
}

// The plan someone has right now. No payments yet, so it's "trial" during
// their first week and "free" after. (A paid plan will be read from the account.)
export function userPlan(user) {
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
