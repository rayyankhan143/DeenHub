// Ayah and hadith of the day. We only keep a list of *references* here; the
// actual words always come from the sources (quran.com and the hadith-api),
// so nothing is typed out or paraphrased by us.
import { cleanTranslation, getJSON } from "../quran/api.js";

// Well-known verses, picked one per day in turn.
export const DAILY_AYAT = [
  "2:255", "13:28", "2:152", "94:5", "65:3", "39:53", "2:186", "3:139", "2:153", "29:69",
  "20:114", "25:74", "14:7", "40:60", "49:13", "57:4", "50:16", "93:5", "2:201", "21:87",
  "7:23", "3:185", "16:97", "33:41", "2:286", "3:8", "65:2", "8:46", "11:115", "17:24",
];

// Sahih al-Bukhari hadith numbers (the common numbering, as on sunnah.com).
export const DAILY_HADITH = [
  1, 10, 13, 39, 52, 2442, 5027, 6011, 6018, 6094, 6114, 6116, 6136, 6405, 6407, 6412, 6416, 6464, 6502, 7405, 7563,
];

// Days since 1 Jan 1970 in the visitor's own time zone, so the pick changes at their midnight.
export function dayIndex(d = new Date()) {
  return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
}

export async function loadAyah(key) {
  const data = await getJSON(`/verses/by_key/${key}?language=en&words=false&translations=20&fields=text_uthmani`);
  const v = data.verse;
  const [s, a] = key.split(":");
  let surah = "";
  try {
    const ch = await getJSON("/chapters?language=en");
    surah = (ch.chapters || []).find((c) => c.id === Number(s))?.name_simple || "";
  } catch { /* the reference still works without the name */ }
  return {
    key,
    arabic: v.text_uthmani,
    english: cleanTranslation(v.translations?.[0]?.text || ""),
    ref: `${surah ? `Surah ${surah} ` : "Quran "}${s}:${a}`,
    source: "Saheeh International",
    link: `/quran/${s}#surah-${s}-ayah-${a}`,
  };
}

const HADITH_MIRRORS = [
  "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1",
  "https://raw.githubusercontent.com/fawazahmed0/hadith-api/1",
];

async function hadithJson(path) {
  let last;
  for (const base of HADITH_MIRRORS) {
    try {
      const r = await fetch(`${base}/${path}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } catch (e) { last = e; }
  }
  throw last;
}

export async function loadHadith(number, book = "bukhari") {
  const [eng, ara] = await Promise.allSettled([
    hadithJson(`editions/eng-${book}/${number}.min.json`),
    hadithJson(`editions/ara-${book}/${number}.min.json`),
  ]);
  if (eng.status !== "fulfilled") throw eng.reason;
  const h = eng.value.hadiths?.[0];
  if (!h?.text) throw new Error("Empty hadith");
  return {
    number,
    english: h.text.trim(),
    arabic: ara.status === "fulfilled" ? (ara.value.hadiths?.[0]?.text || "").trim() : "",
    ref: `Sahih al-Bukhari ${number}`,
    source: "Sahih (authentic)",
  };
}

const CACHE = "deenhub_daily";

// Today's pair, cached for the day so it opens instantly the second time.
export async function loadToday(kind) {
  const day = dayIndex();
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(CACHE)) || {}; } catch { /* ignore */ }
  if (cache.day === day && cache[kind]) return cache[kind];
  const item = kind === "ayah"
    ? await loadAyah(DAILY_AYAT[day % DAILY_AYAT.length])
    : await loadHadith(DAILY_HADITH[(day * 7) % DAILY_HADITH.length]);
  const next = cache.day === day ? cache : { day };
  next[kind] = item;
  try { localStorage.setItem(CACHE, JSON.stringify(next)); } catch { /* ignore */ }
  return item;
}
