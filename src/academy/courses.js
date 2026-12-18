// All Academy courses. The lesson courses are plain data, shared by the app and
// the server (which scores quizzes and exams). "hifz" is the Juz 'Amma
// memorisation course, whose text and audio come live from quran.com.
import tajweed from "./tajweed.js";
import meanings from "./prophets.js";
import fiqh from "./fiqh.js";
import seerah from "./seerah.js";

export const COURSES = [tajweed, meanings, fiqh, seerah];

export const HIFZ = {
  id: "hifz",
  title: "Memorisation: Juz ʿAmma and Tabārak",
  emoji: "🎧",
  blurb: "Memorise the last two juz: Juz ʿAmma (An-Nabaʾ to An-Nās, 37 surahs) and Juz Tabārak (Al-Mulk to Al-Mursalāt, 11 surahs). Listen, repeat, then test yourself on what comes next.",
  first: 67,
  last: 114,
  // Each juz here starts and ends exactly on a surah.
  juz: [
    { n: 30, name: "Juz ʿAmma", first: 78, last: 114 },
    { n: 29, name: "Juz Tabārak", first: 67, last: 77 },
  ],
};

// Units: each course's lessons in groups of 4-5. A unit ends with a unit
// exam (UNIT_PASS_PCT to pass, retries allowed); passing it opens the next
// unit and unwraps that unit's Gift video (src/gifts/gifts.js). Finishing the
// whole course (final exam) gives COURSE_XP, a certificate and its own gift.
// Lesson ids are saved in progress: never rename them.
export const UNITS = {
  fiqh: [
    { id: "u1", title: "Purity", lessons: ["taharah", "wudu", "nullifiers", "ghusl", "tayammum"], gift: "broken-plates" },
    { id: "u2", title: "More purity, and the prayer times", lessons: ["khuffs", "hayd", "salah-times", "salah-pillars", "how-to-pray"], gift: "mansuri-hospital" },
    { id: "u3", title: "Prayer in every situation", lessons: ["sahw", "witr-sunnah", "jumuah", "travel", "qadha"], gift: "mansa-musa" },
    { id: "u4", title: "Fasting, zakah and sacrifice", lessons: ["fasting", "zakat", "qurbani", "kaffarah"], gift: "golden-horn" },
  ],
  tajweed: [
    { id: "u1", title: "The letters", lessons: ["intro", "makharij", "sifat", "heavy-light"], gift: "abbas-firnas" },
    { id: "u2", title: "Noon sākinah and tanwīn", lessons: ["lam-shamsi", "noon-rules", "izhar", "idgham"], gift: "jazari" },
    { id: "u3", title: "Iqlāb, ikhfāʾ, meem and ghunnah", lessons: ["iqlab", "ikhfa", "meem-sakinah", "ghunnah"], gift: "khwarizmi" },
    { id: "u4", title: "Echo, stretch and stop", lessons: ["qalqalah", "madd", "madd-more", "waqf"], gift: "biruni" },
  ],
  meanings: [
    { id: "u1", title: "The words we pray with", lessons: ["fatiha", "kursi", "short-surahs", "twenty-five", "adam"], gift: "kitten" },
    { id: "u2", title: "Prophets of patience", lessons: ["nuh", "hud-salih", "ibrahim", "yusuf", "musa-fire"], gift: "bird-palaces" },
    { id: "u3", title: "Kings, signs and roots", lessons: ["musa-firawn", "dawud-sulayman", "yunus-ayyub", "isa", "roots"], gift: "pigeon-post" },
  ],
  seerah: [
    { id: "u1", title: "Makkah", lessons: ["arabia", "birth", "revelation", "persecution", "sorrow"], gift: "paper" },
    { id: "u2", title: "The Hijrah and Badr", lessons: ["hijrah", "madinah", "battles", "badr"], gift: "zahrawi" },
    { id: "u3", title: "Uḥud to the Conquest", lessons: ["uhud", "khandaq", "conquest", "letters"], gift: "ibn-sina" },
    { id: "u4", title: "The final years and his character", lessons: ["hunayn-tabuk", "farewell", "family", "character"], gift: "coffee" },
  ],
};
// The gift for finishing each whole course.
export const COURSE_GIFTS = { fiqh: "ibn-battuta", tajweed: "zheng-he", meanings: "abul-abbas", seerah: "timbuktu" };
export const COURSE_XP = 200; // once, for passing the final exam
export const UNIT_PASS_PCT = 75;
export const UNIT_PER_LESSON = 3; // unit exam = questions 3-5 of each lesson (the final uses 1-2)

export const unitsOf = (courseId) => UNITS[courseId] || [];
export function unitQuestions(course, unitId) {
  const u = unitsOf(course.id).find((x) => x.id === unitId);
  if (!u) return [];
  const out = [];
  for (const lid of u.lessons) {
    const l = course.lessons.find((x) => x.id === lid);
    if (!l) continue;
    l.quiz.slice(EXAM_PER_LESSON, EXAM_PER_LESSON + UNIT_PER_LESSON).forEach((q, i) => out.push({ key: `${l.id}:${EXAM_PER_LESSON + i}`, lesson: l.title, q: q[0], options: q[1], answer: q[2] }));
  }
  return out;
}
// Which unit a lesson is in (index), or -1.
export const unitIndexOf = (courseId, lessonId) => unitsOf(courseId).findIndex((u) => u.lessons.includes(lessonId));

export const PASS_MARK = 4; // out of 5 for a lesson quiz
export const CERT_PCT = 75; // final exam mark that earns a certificate

export function findCourse(id) {
  return COURSES.find((c) => c.id === id) || null;
}

// The exam takes the first EXAM_PER_LESSON questions of every lesson (the
// lessons grew long, so all of them would be too many), keyed "lessonId:index".
export const EXAM_PER_LESSON = 2;
export function examQuestions(course) {
  const out = [];
  for (const l of course.lessons) {
    l.quiz.slice(0, EXAM_PER_LESSON).forEach((q, i) => out.push({ key: `${l.id}:${i}`, lesson: l.title, q: q[0], options: q[1], answer: q[2] }));
  }
  return out;
}
