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
  title: "Memorisation: Juz ʿAmma",
  emoji: "🎧",
  blurb: "Memorise the 37 surahs of the 30th juz (An-Nabaʾ to An-Nās): listen, repeat, then test yourself on what comes next.",
  first: 78,
  last: 114,
};

export const PASS_MARK = 4; // out of 5 for a lesson quiz
export const CERT_PCT = 75; // final exam mark that earns a certificate

export function findCourse(id) {
  return COURSES.find((c) => c.id === id) || null;
}

// Every lesson question becomes one exam question, keyed "lessonId:index".
export function examQuestions(course) {
  const out = [];
  for (const l of course.lessons) {
    l.quiz.forEach((q, i) => out.push({ key: `${l.id}:${i}`, lesson: l.title, q: q[0], options: q[1], answer: q[2] }));
  }
  return out;
}
