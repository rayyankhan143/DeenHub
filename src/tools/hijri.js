// Hijri dates from the browser's built-in Umm al-Qura calendar (no internet needed).
const fmt = (() => {
  try { return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }); }
  catch { return null; }
})();

export const HIJRI_MONTHS = [
  ["Muharram", "مُحَرَّم"], ["Safar", "صَفَر"], ["Rabi' al-Awwal", "رَبِيع الأَوَّل"], ["Rabi' al-Thani", "رَبِيع الثَّانِي"],
  ["Jumada al-Ula", "جُمَادَىٰ الأُولَىٰ"], ["Jumada al-Akhirah", "جُمَادَىٰ الآخِرَة"], ["Rajab", "رَجَب"], ["Sha'ban", "شَعْبَان"],
  ["Ramadan", "رَمَضَان"], ["Shawwal", "شَوَّال"], ["Dhul Qa'dah", "ذُو القَعْدَة"], ["Dhul Hijjah", "ذُو الحِجَّة"],
];

export const supported = !!fmt;

export function hijriOf(date) {
  const parts = fmt.formatToParts(date);
  const get = (t) => Number(parts.find((p) => p.type === t)?.value);
  return { day: get("day"), month: get("month"), year: parseInt(parts.find((p) => p.type === "year")?.value, 10) };
}

export const midday = (d) => { const x = new Date(d); x.setHours(12, 0, 0, 0); return x; };
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const sameDay = (a, b) => a.toDateString() === b.toDateString();

// All Gregorian days that fall in the Hijri month containing `date`.
export function monthDays(date) {
  let start = midday(date);
  const { month, year } = hijriOf(start);
  while (hijriOf(addDays(start, -1)).month === month) start = addDays(start, -1);
  const days = [];
  for (let d = start; hijriOf(d).month === month; d = addDays(d, 1)) days.push(d);
  return { month, year, days };
}

// Well-known days. Only dates that are agreed on are listed.
export const EVENTS = [
  { m: 1, d: 1, name: "Islamic New Year", emoji: "🌙" },
  { m: 1, d: 9, name: "Day before Ashura (Tasu'a)", emoji: "🤲", fast: true },
  { m: 1, d: 10, name: "Day of Ashura", emoji: "🤲", fast: true },
  { m: 9, d: 1, name: "Ramadan begins", emoji: "🌙", fast: true },
  { m: 9, d: 21, name: "Last ten nights begin", emoji: "✨" },
  { m: 10, d: 1, name: "Eid al-Fitr", emoji: "🎉" },
  { m: 12, d: 1, name: "First ten days of Dhul Hijjah", emoji: "✨" },
  { m: 12, d: 9, name: "Day of Arafah", emoji: "🤲", fast: true },
  { m: 12, d: 10, name: "Eid al-Adha", emoji: "🐑" },
  { m: 12, d: 11, name: "Days of Tashreeq", emoji: "🍽️" },
  { m: 12, d: 12, name: "Days of Tashreeq", emoji: "🍽️" },
  { m: 12, d: 13, name: "Days of Tashreeq", emoji: "🍽️" },
];

export const eventOn = (h) => EVENTS.find((e) => e.m === h.month && e.d === h.day);

// The next date (from today) of each main event, soonest first.
export function upcoming(from = new Date(), limit = 6) {
  const seen = new Set();
  const out = [];
  let d = midday(from);
  for (let i = 0; i < 400 && out.length < limit; i++, d = addDays(d, 1)) {
    const e = eventOn(hijriOf(d));
    if (e && !seen.has(e.name)) { seen.add(e.name); out.push({ ...e, date: d, inDays: i }); }
  }
  return out;
}

// This Ramadan (if we're in it) or the next one: its days and whether it's now.
export function ramadanInfo(from = new Date()) {
  const h = hijriOf(midday(from));
  if (h.month === 9) return { now: true, year: h.year, today: h.day, ...monthDays(from) };
  let d = midday(from);
  for (let i = 0; i < 400; i++, d = addDays(d, 1)) {
    const x = hijriOf(d);
    if (x.month === 9) return { now: false, year: x.year, inDays: i, ...monthDays(d) };
  }
  return null;
}
