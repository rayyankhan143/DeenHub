// My Life: the open rules of the game, shared by the app and the server
// (worker/life.js). The choices and what they lead to are kept on the server
// only (worker/lifeStory.js), so nobody can look up the "right" answers.

// Energy: 3 free actions a day, +1 for each real lesson finished in the app
// (an Academy lesson passed, a Sins video with its questions answered, or a
// Quran page read properly), at most +3 a day. Salah and dhikr never give
// energy: worship isn't a game currency.
export const FREE_ACTIONS = 3;
export const BONUS_MAX = 3;
// A Quran page counts once it has been on screen for this long AND its last
// ayah has been scrolled into view. Once per page per day.
export const QURAN_PAGE_MS = 40000;

// Real XP: only for finishing a chapter, never for a single choice.
export const CHAPTER_XP = 30;

// The farmer's job (src/life/FarmGame.jsx): a 40-second shift.
export const SHIFT_SECONDS = 40;
export const MAX_BASKETS = 24;

// Buildings. Building takes one action (a day of work) and coins.
// cost(level) = coins for the next level; growth = town growth per level.
const cheap = (f) => (n) => Math.round(f(n) * 0.6);
export const BUILDINGS = {
  palms: { label: "Date palm", emoji: "🌴", max: 10, start: 3, growth: 1, cost: cheap((n) => 20 + n * 6), blurb: "+1 coin from every shift" },
  house: { label: "Your house", emoji: "🏠", max: 3, start: 1, growth: 2, cost: (n) => [0, 80, 170][n] ?? 999, blurb: "A bigger home for your family" },
  channel: { label: "Water channel", emoji: "💧", max: 1, start: 0, growth: 3, pop: 2, cost: cheap(() => 70), blurb: "Water brings two new families" },
  stall: { label: "Market stall", emoji: "⛺", max: 1, start: 0, growth: 3, cost: cheap(() => 90), blurb: "+3 coins from every shift" },
  stable: { label: "Pet's shelter", emoji: "🛖", max: 1, start: 0, growth: 1, cost: cheap(() => 40), blurb: "Your pet stays happier" },
  masjid: { label: "Small masjid", emoji: "🕌", max: 1, start: 0, growth: 5, pop: 3, cost: cheap(() => 150), blurb: "The heart of the village" },
  school: { label: "Village school", emoji: "🏫", max: 1, start: 0, growth: 5, pop: 3, cost: cheap(() => 190), blurb: "Families move in for it" },
  // Endless: a home for one more family. Each costs a little more.
  homes: { label: "A home for a new family", emoji: "🏡", max: 40, start: 0, growth: 1, pop: 1, chapter: 2, cost: cheap((n) => 60 + n * 25), blurb: "One more family moves into your village" },
  oven: { label: "Bakery oven", emoji: "🔥", max: 1, start: 0, growth: 3, chapter: 2, cost: cheap(() => 110), blurb: "+4 coins from every baker shift" },
  // New districts open with each new generation.
  orchard: { label: "Orchard", emoji: "🍊", max: 3, start: 0, growth: 3, gen: 2, district: "Orchard district", cost: cheap((n) => 120 + n * 60), blurb: "+2 coins from every shift" },
  mill: { label: "Mill", emoji: "⚙️", max: 1, start: 0, growth: 4, gen: 2, district: "Orchard district", cost: cheap(() => 200), blurb: "+3 coins from every baker shift" },
  library: { label: "Library", emoji: "📚", max: 1, start: 0, growth: 6, pop: 2, gen: 3, district: "Scholars' quarter", cost: cheap(() => 260), blurb: "Scholars come to live here" },
  madrasa: { label: "Madrasa", emoji: "🕌", max: 1, start: 0, growth: 7, pop: 4, gen: 3, district: "Scholars' quarter", cost: cheap(() => 320), blurb: "Students from far away" },
  inn: { label: "Caravan inn", emoji: "🐫", max: 1, start: 0, growth: 6, pop: 3, gen: 4, district: "Caravan gate", cost: cheap(() => 340), blurb: "+4 coins from every merchant shift" },
};
export const BUILD_ORDER = ["palms", "house", "channel", "stall", "stable", "masjid", "school", "oven", "homes", "orchard", "mill", "library", "madrasa", "inn"];
// Can this building be built yet?
export const buildOpen = (def, chapter, gen) => (def.gen || 1) <= gen && (gen > 1 || (def.chapter || 1) <= chapter);

// Town growth: mostly from effort (work, building), only partly from choices.
export function growthOf(b = {}, pop = 0) {
  let g = 0;
  for (const [k, def] of Object.entries(BUILDINGS)) g += (b[k] || 0) * def.growth;
  return g + pop;
}

// Pets: never bought with real money. Feeding costs a few coins, once a day.
export const PETS = {
  camel: { label: "Camel", emoji: "🐪" },
  cat: { label: "Cat", emoji: "🐈" },
  falcon: { label: "Falcon", emoji: "🦅" },
};
export const PET_FOOD = 0;
export const PET_WEAR = {
  none: { label: "Nothing", cost: 0, color: null },
  red: { label: "Red scarf", cost: 8, color: "#c8463c" },
  blue: { label: "Blue scarf", cost: 8, color: "#3a6ab0" },
  green: { label: "Green scarf", cost: 8, color: "#2f8a5a" },
  bell: { label: "Little bell", cost: 12, color: "#e3b33c" },
  gold: { label: "Gold collar", cost: 30, color: "#e8c071" },
};

// Chapters = the stages of one life. Each: 10 small choices + 1 Big Decision.
export const CHAPTERS = [
  { n: 1, title: "The date farm", stage: "Young farmer", blurb: "Your first palms, your first coins, your first hard choices." },
  { n: 2, title: "The market", stage: "Apprentice", blurb: "You learn the baker's trade and open a stall at the market." },
  { n: 3, title: "The caravan road", stage: "Master", blurb: "Your name is known. Merchants want to trade with you." },
  { n: 4, title: "The teacher", stage: "Teacher", blurb: "A young apprentice listens to you. Or doesn't." },
];

// Jobs: one mini-game each. A job opens in a chapter and stays open.
export const JOBS = {
  farmer: { label: "Farmer", emoji: "🌴", chapter: 1, blurb: "Water the palms, harvest the dates" },
  baker: { label: "Baker", emoji: "🍞", chapter: 2, blurb: "Bake bread just right, not burnt" },
  merchant: { label: "Merchant", emoji: "⚖️", chapter: 3, blurb: "Serve each customer what they asked for" },
};
export const jobOpen = (job, chapter, gen) => gen > 1 || JOBS[job].chapter <= chapter;

// End of a life: build the family well (sadaqah jariyah). Your child then
// carries on in the same town and inherits part of your coins.
export const LEGACY_COST = 250;
export const INHERIT = 0.5;

// The fair: every 7th game day, a pet race (1 action).
export const FAIR_EVERY = 7;
export const isFairDay = (g) => g > 0 && g % FAIR_EVERY === 0;

// Seasons from the real Hijri calendar (Umm al-Qura).
export const SEASONS = {
  ramadan: { label: "Ramadan", emoji: "🌙", blurb: "Lanterns in every street. Good deeds weigh more." },
  eid: { label: "Eid", emoji: "🎉", blurb: "Eid in the village! Gifts, new clothes and sweets." },
  hajj: { label: "Hajj season", emoji: "🕋", blurb: "Caravans leave for Makkah. The village prays for the pilgrims." },
};
export function hijriParts(day) {
  try {
    const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" })
      .formatToParts(new Date(day + "T12:00:00Z"));
    const n = (t) => parseInt(parts.find((p) => p.type === t)?.value, 10);
    return { y: n("year"), m: n("month"), d: n("day") };
  } catch { return null; }
}
export function seasonOf(day) {
  const h = hijriParts(day);
  if (!h) return null;
  if (h.m === 9) return { id: "ramadan", year: h.y };
  if (h.m === 10 && h.d <= 3) return { id: "eid", year: h.y };
  if (h.m === 12 && h.d <= 13) return { id: "hajj", year: h.y };
  return null;
}
