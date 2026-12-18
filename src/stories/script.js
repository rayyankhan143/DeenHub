// What the narrator says for each scene. Shared by the app (narrator.js) and
// by scripts/narration.mjs, which records every line once as an mp3, so both
// must produce exactly the same words. No browser-only code in here.
import { audioUrl, cleanTranslation, getChapters, getJSON } from "../quran/api.js";
import { loadHadith } from "../daily/daily.js";

// The recorded voice. Changing it (or the spelling below) records every line again.
// `deepen` lowers the whole voice a little after recording (scripts/narration_tts.py),
// which makes it sound deeper and fuller than the pitch setting alone.
export const VOICE = { name: "en-GB-RyanNeural", fallback: "en-GB-ThomasNeural", rate: "-12%", pitch: "-10Hz", deepen: 0.92, pauses: 2 };

/* ---------- Sources (ayat and hadith), cached so the card and the voice share them ---------- */
const sourceCache = new Map();
// How many sources failed to load (the recording script only tidies up old
// recordings when nothing failed).
export const sourceErrors = { count: 0 };
export function loadSource(scene) {
  const key = scene.hadith ? `h:${scene.hadith.book}:${scene.hadith.api || scene.hadith.n}:${scene.hadith.mustInclude || ""}:${scene.hadith.ref}` : `a:${(scene.ayat || []).join(",")}`;
  if (sourceCache.has(key)) return sourceCache.get(key);
  let p;
  if (scene.hadith) {
    const h = scene.hadith;
    // Some reports aren't in the free hadith collection: those show the reference only.
    p = !h.book ? Promise.resolve([]) : loadHadith(h.api || h.n, h.book)
      .then((x) => (!h.mustInclude || x.english.toLowerCase().includes(h.mustInclude) ? [{ kind: "hadith", ...x }] : []))
      .catch(() => { sourceErrors.count++; sourceCache.delete(key); return []; });
  } else if (scene.ayat?.length) {
    p = Promise.all(scene.ayat.map((k) => getJSON(`/verses/by_key/${k}?language=en&words=false&translations=20&fields=text_uthmani`)
      .then((d) => ({ kind: "ayah", key: k, arabic: d.verse.text_uthmani, english: cleanTranslation(d.verse.translations?.[0]?.text || "") }))))
      .catch(() => { sourceErrors.count++; sourceCache.delete(key); return []; });
  } else p = Promise.resolve([]);
  sourceCache.set(key, p);
  return p;
}

const audioCache = new Map();
export function ayahAudio(key) {
  if (!audioCache.has(key)) {
    audioCache.set(key, getJSON(`/recitations/7/by_ayah/${key}`).then((d) => audioUrl(d.audio_files[0].url)).catch((e) => { audioCache.delete(key); throw e; }));
  }
  return audioCache.get(key);
}

// How the voice should say the surahs the stories use (the screen shows the
// normal names). Spellings checked against a speech recogniser.
const SURAH_SAY = {
  2: "al-Baqarah", 3: "Aali Imraan", 4: "an-Nisaa", 5: "al-Maa-idah", 6: "al-An-aam", 7: "al-A-raaf", 9: "at-Tawbah",
  10: "Yoonus", 11: "Hood", 12: "Yoosuf", 14: "Ib-raheem", 15: "al-Hijr", 16: "an-Nahl", 17: "al-Israa", 18: "al-Kahf", 19: "Maryam",
  20: "Taa Haa", 21: "al-Ambiyaa", 22: "al-Hajj", 26: "ash-Shu-araa", 27: "an-Naml", 28: "al-Qasas", 29: "al-Ankaboot", 34: "Saba", 37: "as-Saaffaat",
  38: "Saad", 39: "az-Zumar", 40: "Ghaafir", 41: "Fussilat", 46: "al-Ahqaaf", 51: "ath-Thaariyaat", 54: "al-Qamar", 55: "ar-Rah-maan",
  58: "al-Mujaadilah", 59: "al-Hashr", 61: "as-Saff", 8: "al-Anfaal", 33: "al-Ahzaab", 48: "al-Fat-h", 93: "ad-Duhaa", 96: "al-Alaq", 105: "al-Feel", 110: "an-Nasr", 111: "al-Masad", 45: "al-Jaathiyah", 52: "at-Toor", 66: "at-Tahreem", 68: "al-Qalam", 69: "al-Haaqqah", 71: "Nooh", 79: "an-Naazi-aat", 83: "al-Mutaffifeen", 89: "al-Fajr", 91: "ash-Shams", 94: "ash-Sharh",
};

let surahNames = null;
async function surahName(n) {
  try {
    if (!surahNames) surahNames = getChapters().then((list) => Object.fromEntries(list.map((c) => [c.id, c.name_simple])));
    const names = await surahNames;
    return SURAH_SAY[n] ? `Soorah ${SURAH_SAY[n]}` : names[n] ? `Surah ${names[n]}` : `Surah number ${n}`;
  } catch { surahNames = null; return `Surah number ${n}`; }
}

/* ---------- Saying Arabic names properly ---------- */
// English voices mangle Arabic names, so the voice reads these spellings
// instead (only for speaking; the screen keeps the normal spelling).
// "Quran" and the salawat on the Prophet are the ones people notice most.
// Checked with a speech recogniser: the voice already says plain "Quran"
// right (respellings like "Qur'aan" or "Kur-aan" came out as "que rain").
const QURAN_SAY = "Quran";
// ﷺ is spoken in real Arabic by an Arabic voice: the recording script swaps
// this marker for "صلى الله عليه وسلم" (the browser fallback says it in English letters).
export const SALLA_MARK = "{SAW}";
const SALLA_SAY = SALLA_MARK;

// Short Arabic phrases (ta'awwudh, basmalah, in sha Allah...) sound awful
// when the English voice reads them from English letters. They are swapped
// for a marker holding the real Arabic, and the recording script says that
// piece with the Arabic voice (like ﷺ). Longest phrases first. The Arabic
// text is only for the voice; the screen keeps the English spelling.
export const ARABIC_PHRASES = [
  [/\ba'?udhu billahi? min(?:a|ash)?[- ]?(?:ash-)?shaytan(?:i)?[- ]?(?:ar-|ir-)?rajim\b/gi, "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", "a'udhu billahi minash-shaytanir-rajim"],
  [/\ba'?udhu billahi?\b/gi, "أَعُوذُ بِاللَّهِ", "a'udhu billah"],
  [/\bbismillahi awwalahu wa akhirahu\b/gi, "بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ", "bismillahi awwalahu wa akhirahu"],
  [/\bbismillah(?:i)?\b/gi, "بِسْمِ اللَّهِ", "bismillah"],
  [/\bin shaa? Allah\b/gi, "إِنْ شَاءَ اللَّهُ", "in sha Allah"],
  [/\bma shaa? Allah\b/gi, "مَا شَاءَ اللَّهُ", "ma sha Allah"],
  [/\bal-?hamdu ?lillah\b/gi, "الْحَمْدُ لِلَّهِ", "al-hamdu lillah"],
  [/\bLa ilaha illallah\b/gi, "لَا إِلَٰهَ إِلَّا اللَّهُ", "La ilaha illallah"],
  [/\bHasbunallahu wa ni'mal wakil\b/gi, "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "Hasbunallahu wa ni'mal wakil"],
  [/\bInna lillahi wa inna ilayhi raji'un\b/gi, "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", "Inna lillahi wa inna ilayhi raji'un"],
  [/\bwa alaykum as-salam wa rahmatullah\b/gi, "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ", "wa alaykum as-salam wa rahmatullah"],
  [/\bAs-salamu alaykum\b/gi, "السَّلَامُ عَلَيْكُمْ", "As-salamu alaykum"],
  [/(?<![-\w])Amee?n\b/g, "آمِين", "Ameen"],
];
const AR_BACK = new Map(ARABIC_PHRASES.map(([, ar, en]) => [ar, en]));
// For the browser's own voice and for captions: markers back to English letters.
export const unmarkSpeech = (spoken = "", salla = "sallallahu alayhi wa sallam") =>
  spoken.replace(/\{AR:([^}]*)\}/g, (_, ar) => AR_BACK.get(ar) || ar).replace(/\{SAW\}/g, salla);

const SAY = [
  [/ﷺ/g, ", SALLA_SAY,"],
  [/\bAr-Rahman\b/g, "ar-Rah-maan"],
  [/\bAllah\b/g, "Allaah"],
  [/\bQur'?an\b/g, QURAN_SAY],
  [/\bSurah Sad\b/g, "Soorah Saad"],
  [/\bSurah\b/g, "Soorah"],
  [/\bNuh\b/g, "Nooh"],
  [/\bIdris\b/g, "Idrees"],
  [/\bIblis\b/g, "Ib-lees"],
  [/\bHawwa\b/g, "Hawwaa"],
  [/\bShaytan\b/g, "Shaytaan"],
  [/\bJibril\b/g, "Jibreel"],
  [/\bIbrahim's\b/g, "Ib raheem's"],
  [/\bIbrahim\b/g, "Ib-raheem"],
  [/\bIsma'il\b/g, "Isma eel"],
  [/\bIsra'il\b/g, "Isra eel"],
  [/\bIsra'iliyyat\b/g, "Isra eeliyyaat"],
  [/\bMusa\b/g, "Moosaa"],
  [/\bHarun\b/g, "Haaroon"],
  [/\bYusuf\b/g, "Yoosuf"],
  [/'Isa\b/g, "Eesaa"],
  [/\bYahya\b/g, "Yahyaa"],
  [/\bZakariyya\b/g, "Zakariyyaa"],
  [/\bDhul-Kifl\b/g, "Thul-Kifl"],
  [/\bHud\b/g, "Hood"],
  [/'Ad\b/g, "Aad"],
  [/\bWadd\b/g, "Wadd"],
  [/\bSuwa'/g, "Suwaa"],
  [/\bYaghuth\b/g, "Yaghooth"],
  [/\bYa'uq\b/g, "Yah-ooq"],
  [/\bal-Judi\b/g, "al-Joodee"],
  [/\bMi'raj\b/g, "Meeraaj"],
  [/\bdu'a\b/g, "doo-ah"],
  [/\bsiddiq\b/g, "siddeeq"],
  [/\bkhalifah\b/g, "khaleefah"],
  [/\bIbn Kathir\b/g, "Ibn Kathir"],
  [/\bIbn 'Abbas\b/g, "Ibn Abbaas"],
  [/\bIbn Ishaq\b/g, "Ibn Is-haaq"],
  [/\bal-Bukhari\b/g, "al-Bukhaaree"],
  [/\bSahih\b/g, "Saheeh"],
  [/\bal-Masjid al-Haram\b/g, "al-Masjid al-Haraam"],
  [/\bal-Masjid al-Aqsa\b/g, "al-Masjid al-Aqsaa"],
  [/\bal-Anbiya\b/g, "al-Ambiyaa"],
  [/\bMaryam\b/g, "Maryam"],
  [/\bummah\b/g, "ummah"],
  [/\bal-hamdu lillah\b/g, "al-hamdu lillaah"],
  [/\bAs-salamu alaykum\b/g, "As-salaamu alaykum"],
  [/\bThamud\b/g, "Thamood"],
  [/\bSalih\b/g, "Saalih"],
  [/\bal-Ahqaf\b/g, "al-Ahqaaf"],
  [/\bal-Hijr\b/g, "al-Hijr"],
  [/\bLut\b/g, "Loot"],
  [/\bHajar\b/g, "Haajar"],
  [/\bSafa\b/g, "Safaa"],
  [/\bAzar\b/g, "Aazar"],
  [/\bNamrud\b/g, "Namrood"],
  [/\bIshaq\b/g, "Is-haaq"],
  [/\bYa'qub\b/g, "Yah-qoob"],
  [/\bSarah\b/g, "Saarah"],
  [/\bKa'bah\b/g, "Kaabah"],
  [/'Umrah\b/g, "Umrah"],
  [/\bTabuk\b/g, "Tabook"],
  [/\bSham\b/g, "Shaam"],
  [/\bHijaz\b/g, "Hijaaz"],
  [/\btafsir\b/g, "tafseer"],
  [/\bQasas al-Anbiya\b/g, "Qasas al-Ambiyaa"],
  [/\bal-Yasa'/g, "al-Yasa"],
  [/\bYunus\b/g, "Yoonus"],
  [/'A'ishah\b/g, "Aa-ishah"],
  [/\bEid al-Adha\b/g, "Eed al-Ad-haa"],
  [/\bJurhum\b/g, "Jurhum"],
  [/\bRifqa\b/g, "Rif-qah"],
  [/\bAyyub's\b/g, "Ayyoob's"],
  [/\bAyyub\b/g, "Ayyoob"],
  [/\bDawud\b/g, "Daawood"],
  [/\bSulayman\b/g, "Sulaymaan"],
  [/\bShu'ayb\b/g, "Shu-ayb"],
  [/\bMadyan\b/g, "Madyan"],
  [/\bAykah\b/g, "Ay-kah"],
  [/\bHaman\b/g, "Haamaan"],
  [/\bTuwa\b/g, "Tuwaa"],
  [/\bMount Tur\b/g, "Mount Toor"],
  [/\bSamiri\b/g, "Saamiree"],
  [/\bAsiyah\b/g, "Aasiyah"],
  [/\bBani Isra'il\b/g, "Banee Isra eel"],
  [/'Ashura\b/g, "Aashooraa"],
  [/\bKalimullah\b/g, "Kaleemullaah"],
  [/'Imran\b/g, "Imraan"],
  [/\bIbn Majah\b/g, "Ibn Maajah"],
  [/\bsujud\b/g, "sujood"],
  [/\bal-'Aziz\b/g, "al-Azeez"],
  [/\bIbn Hibban\b/g, "Ibn Hibbaan"],
  [/\bal-Albani\b/g, "al-Albaanee"],
  [/\bJami' at-Tirmidhi\b/g, "Jaami at-Tirmithee"],
  [/\bTalut\b/g, "Taaloot"],
  [/\bJalut\b/g, "Jaaloot"],
  [/\bZabur\b/g, "Zaboor"],
  [/\bSaba'/g, "Saba"],
  [/\bBilqis\b/g, "Bilqees"],
  [/'ifrit\b/g, "ifreet"],
  [/\bMujahid\b/g, "Mujaahid"],
  [/\bShamwil\b/g, "Shamweel"],
  [/\bAsif\b/g, "Aasif"],
  [/\bDhul-Qarnayn\b/g, "Thul-Qarnayn"],
  [/\bBa'l\b/g, "Baal"],
  [/\bIlyas\b/g, "Ilyaas"],
  [/\bIl-Yasin\b/g, "Il-Yaaseen"],
  [/\bDhun-Nun\b/g, "Thun-Noon"],
  [/\bMatta\b/g, "Mattaa"],
  [/'Addas\b/g, "Addaas"],
  [/\bTa'if\b/g, "Taa-if"],
  [/\bNineveh\b/g, "Nineveh"],
  [/\bal-fulk al-mashhun\b/g, "al-fulk al-mash-hoon"],
  [/\bIbn Mas'ud\b/g, "Ibn Mas-ood"],
  [/\bAbu Lahab\b/g, "Aboo Lahab"],
  [/\bAbu Talib\b/g, "Aboo Taalib"],
  [/\bAbu Bakr\b/g, "Aboo Bakr"],
  [/\bAbu Jahl\b/g, "Aboo Jahl"],
  [/\bal-Amin\b/g, "al-Ameen"],
  [/\bHira\b/g, "Hiraa"],
  [/\bThawr\b/g, "Thowr"],
  [/\bal-Buraq\b/g, "al-Buraaq"],
  [/\bAnsar\b/g, "Ansaar"],
  [/\bMuhajir(un)?\b/g, "Muhaajir$1"],
  [/\bAminah\b/g, "Aaminah"],
  [/\bal-Hudaybiyah\b/g, "al-Hudaybiyyah"],
  [/\bSuraqa\b/g, "Suraaqah"],
  [/\bAsma'/g, "Asmaa"],
  [/\bBilal\b/g, "Bilaal"],
  [/\bKhabbab\b/g, "Khabbaab"],
  [/\bNajashi\b/g, "Najaashee"],
  [/\bHadramawt\b/g, "Hadramowt"],
  [/\bSan'a\b/g, "Sanaa"],
  [/\bQarn ath-Tha'alib\b/g, "Qarn ath-Tha-aalib"],
  [/\bFatimah\b/g, "Faatimah"],
  [/\bNajjar\b/g, "Najjaar"],
  [/\bMadinat an-Nabi\b/g, "Madeenat an-Nabee"],
  [/\bMadinah\b/g, "Madeenah"],
  [/\bYathrib\b/g, "Yath-rib"],
  [/'Ammar\b/g, "Ammaar"],
  [/'Abdur-Rahman\b/g, "Abdur-Rahmaan"],
  [/'Awf\b/g, "Owf"],
  [/\bar-Rabi'/g, "ar-Rabee"],
  [/\bal-'Aqabah\b/g, "al-Aqabah"],
  [/\bLa ilaha illallah\b/g, "Laa ilaaha illallaah"],
  [/'Umar\b/g, "Umar"],
  [/\bInjil\b/g, "Injeel"],
  [/\bHawariyyun\b/g, "Hawaariyyoon"],
  [/\bDajjal\b/g, "Dajjaal"],
  [/\bmihrab\b/g, "mihraab"],
  [/\bKhadijah\b/g, "Khadeejah"],
  [/\bjizyah\b/g, "jizyah"],
  [/\bAhmad\b/g, "Ahmad"],
  [/\bal-Khidr\b/g, "al-Khidr"],
  [/\bal-Kahf\b/g, "al-Kahf"],
  [/\bkhalifah\b/g, "khaleefah"],
  [/\bsajdah\b/g, "sajdah"],
  [/\bin shaa Allah\b/gi, "in shaa Allaah"],
];

export function forSpeech(text = "") {
  let t = text;
  for (const [re, ar] of ARABIC_PHRASES) t = t.replace(re, ` {AR:${ar}} `);
  for (const [re, to] of SAY) t = t.replace(re, to);
  return t
    .replace(/\(\s*,/g, "(").replace(/,\s*\)/g, ")")
    .replace(/\(\s*sallallahu[^)]*\)/gi, ", SALLA_SAY,")
    .replace(/SALLA_SAY/g, SALLA_SAY)
    .replace(/:(?=[A-Za-z"“'])/g, ": ")
    // Quotes stay (as a plain ") so the recording pauses around what was said.
    .replace(/[“”"]/g, '"').replace(/"\s*"/g, '"')
    .replace(/\s*·\s*/g, ", ")
    .replace(/\}\s+(?=[,.!?:;"])/g, "}").replace(/"\s+\{/g, '"{')
    .replace(/\s+,/g, ",")
    .replace(/,\s*([,.!?:;])/g, "$1")
    .replace(/,\s*,/g, ",")
    .replace(/\s+/g, " ")
    .trim();
}

// Short, stable file name for a spoken line (FNV-1a hash of voice + words).
export function voiceKey(spoken) {
  const s = `${VOICE.name}|${VOICE.rate}|${VOICE.pitch}|${VOICE.deepen}|p${VOICE.pauses}|${spoken}`;
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619) >>> 0;
    h2 = Math.imul(h2 ^ c, 2246822519) >>> 0;
  }
  return h1.toString(36) + h2.toString(36);
}

export const introFor = (prophetName, chapter) => (chapter ? `Chapter ${chapter.n}. ${chapter.title}.` : `The ending of the story of Prophet ${prophetName}.`);

const QURAN_INTROS = [
  (s) => `Allah mentions this in the Quran, in ${s}.`,
  (s) => `Listen to how Allah tells it, in ${s}.`,
  (s) => `Allah says, in ${s}:`,
  (s) => `This is in the Quran, in ${s}. Listen.`,
];

// The steps for one scene: { say }, { recite: "11:41" } or { pause: ms }.
export async function scriptFor(scene, { intro, index = 0 } = {}) {
  const out = [];
  if (intro) out.push({ say: intro }, { pause: 350 });
  out.push({ say: scene.text });
  if (scene.ayat?.length) {
    const items = await loadSource(scene);
    if (!items.length) return out;
    const surah = await surahName(Number(scene.ayat[0].split(":")[0]));
    out.push({ pause: 400 }, { say: QURAN_INTROS[index % QURAN_INTROS.length](surah) });
    for (const k of scene.ayat) out.push({ recite: k });
    out.push({ pause: 300 }, { say: `Its meaning: ${items.map((x) => x.english).join(" ")}` });
  } else if (scene.hadith) {
    const items = await loadSource(scene);
    const ref = scene.hadith.ref.split("·")[0].trim();
    const text = items[0]?.english || "";
    out.push({ pause: 300 }, { say: text && text.split(/\s+/).length <= 80 ? `This is reported in ${ref}: ${text}` : `This is reported in ${ref}.` });
  }
  return out;
}
