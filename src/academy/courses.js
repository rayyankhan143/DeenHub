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
