// Loads hadith text from the free, open fawazahmed0 "hadith-api" (no key needed).
// Source: https://github.com/fawazahmed0/hadith-api
// We try jsDelivr's CDN first and fall back to GitHub's raw files if it is down.
// Only one chapter is downloaded at a time, so nothing big is stored in the app.

const MIRRORS = [
  "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1",
  "https://raw.githubusercontent.com/fawazahmed0/hadith-api/1",
];

const cache = new Map();

async function getJson(path) {
  if (cache.has(path)) return cache.get(path);
  let lastError;
  for (const base of MIRRORS) {
    try {
      const res = await fetch(`${base}/${path}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      cache.set(path, data);
      return data;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error("Could not load");
}

// Returns the hadiths of one chapter: English text and grades, plus Arabic text when available.
export async function loadChapter(bookId, chapterId) {
  const file = `sections/${chapterId}.min.json`;
  const [eng, ara] = await Promise.allSettled([
    getJson(`editions/eng-${bookId}/${file}`),
    getJson(`editions/ara-${bookId}/${file}`),
  ]);
  if (eng.status !== "fulfilled") throw eng.reason;

  const arabicByNumber = new Map();
  if (ara.status === "fulfilled") {
    for (const h of ara.value.hadiths || []) arabicByNumber.set(h.hadithnumber, h.text);
  }

  return (eng.value.hadiths || [])
    .filter((h) => (h.text && h.text.trim()) || arabicByNumber.get(h.hadithnumber))
    .map((h) => ({
      number: h.hadithnumber,
      english: (h.text || "").trim(),
      arabic: (arabicByNumber.get(h.hadithnumber) || "").trim(),
      grades: (h.grades || []).filter((g) => g.grade && g.grade.trim() && g.grade.trim() !== "-"),
      reference: h.reference,
    }));
}
