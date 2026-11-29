// Talks to the free quran.com API (v4). Everything is cached in memory so
// going back and forth between pages doesn't download the same thing twice.
const BASE = "https://api.quran.com/api/v4";
const cache = new Map();

export async function getJSON(path) {
  if (cache.has(path)) return cache.get(path);
  const promise = (async () => {
    let lastError;
    // Try twice: phones on weak signal often fail the first time.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(BASE + path, { headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`quran.com answered ${res.status}`);
        return await res.json();
      } catch (err) {
        lastError = err;
        await new Promise((r) => setTimeout(r, 600));
      }
    }
    throw lastError;
  })();
  cache.set(path, promise);
  promise.catch(() => cache.delete(path)); // let "Try again" fetch fresh
  return promise;
}

export async function getChapters() {
  const data = await getJSON("/chapters?language=en");
  return data.chapters || [];
}

export async function getChapter(id) {
  const chapters = await getChapters();
  return chapters.find((c) => c.id === Number(id)) || null;
}

// The API sometimes lists a juz more than once, so keep one of each.
export async function getJuzs() {
  const data = await getJSON("/juzs");
  const seen = new Map();
  for (const j of data.juzs || []) {
    if (!seen.has(j.juz_number)) seen.set(j.juz_number, j);
  }
  return [...seen.values()].sort((a, b) => a.juz_number - b.juz_number);
}

// Loads every page of verses (50 per page), calling onPage as each arrives,
// so the first verses show up straight away.
export async function loadVerses({ kind, id, translationId, onPage, signal }) {
  const list = [];
  let page = 1;
  for (;;) {
    const t = translationId ? `&translations=${translationId}` : "";
    const data = await getJSON(
      `/verses/by_${kind}/${id}?language=en&words=false${t}&fields=text_uthmani&per_page=50&page=${page}`
    );
    if (signal?.aborted) return list;
    list.push(...(data.verses || []));
    onPage?.([...list], data.pagination);
    const next = data.pagination?.next_page;
    if (!next || next === page) return list;
    page = next;
  }
}

// One audio file per ayah, so we always know exactly which ayah is playing.
export async function loadAyahAudio({ kind, id, reciterId }) {
  const files = [];
  let page = 1;
  for (;;) {
    const data = await getJSON(`/recitations/${reciterId}/by_${kind}/${id}?per_page=50&page=${page}`);
    files.push(...(data.audio_files || []));
    const next = data.pagination?.next_page;
    if (!next || next === page) break;
    page = next;
  }
  const byKey = new Map();
  for (const f of files) byKey.set(f.verse_key, audioUrl(f.url));
  return byKey;
}

export function audioUrl(url) {
  if (!url) return null;
  if (url.startsWith("//")) return "https:" + url;
  if (/^https?:/.test(url)) return url;
  return "https://verses.quran.com/" + url.replace(/^\//, "");
}

// Used if the reciter list can't be loaded.
export const FALLBACK_RECITERS = [
  { id: 7, name: "Mishary Rashid Alafasy" },
  { id: 2, name: "AbdulBaset AbdulSamad (Murattal)" },
  { id: 3, name: "Abdur-Rahman as-Sudais" },
  { id: 6, name: "Mahmoud Khalil Al-Husary" },
  { id: 9, name: "Mohamed Siddiq al-Minshawi (Murattal)" },
  { id: 10, name: "Sa'ud ash-Shuraym" },
];

export async function getReciters() {
  try {
    const data = await getJSON("/resources/recitations?language=en");
    const list = (data.recitations || []).map((r) => ({
      id: r.id,
      name: r.style ? `${r.reciter_name} (${r.style})` : r.reciter_name,
    }));
    return list.length ? list : FALLBACK_RECITERS;
  } catch {
    return FALLBACK_RECITERS;
  }
}

// Used if the translation list can't be loaded.
export const FALLBACK_TRANSLATIONS = [
  { id: 20, name: "Saheeh International", language: "English" },
  { id: 85, name: "M.A.S. Abdel Haleem", language: "English" },
  { id: 22, name: "A. Yusuf Ali", language: "English" },
  { id: 19, name: "M. Pickthall", language: "English" },
  { id: 234, name: "Fatah Muhammad Jalandhari", language: "Urdu" },
  { id: 54, name: "Maulana Muhammad Junagarhi", language: "Urdu" },
];

export async function getTranslations() {
  try {
    const data = await getJSON("/resources/translations");
    const list = (data.translations || []).map((t) => ({
      id: t.id,
      name: t.name || t.translated_name?.name || t.author_name,
      language: cap(t.language_name || "Other"),
    })).filter((t) => t.id !== 57); // 57 is a transliteration, not a translation
    if (!list.length) return FALLBACK_TRANSLATIONS;
    return list.sort((a, b) =>
      a.language === b.language ? a.name.localeCompare(b.name) : langRank(a.language) - langRank(b.language) || a.language.localeCompare(b.language)
    );
  } catch {
    return FALLBACK_TRANSLATIONS;
  }
}

const langRank = (l) => (l === "English" ? 0 : l === "Urdu" ? 1 : 2);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Translations come with little footnote numbers in HTML (<sup>1</sup>). Show plain text.
export function cleanTranslation(html = "") {
  return html
    .replace(/<sup[^>]*>.*?<\/sup>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}
