// Every story that is built so far. Imported by the app and by the server
// (which marks the quizzes).
import { ADAM } from "./adam.js";
import { IDRIS } from "./idris.js";
import { NUH } from "./nuh.js";
import { HUD } from "./hud.js";
import { SALIH } from "./salih.js";
import { IBRAHIM } from "./ibrahim.js";
import { LUT } from "./lut.js";
import { ISMAIL } from "./ismail.js";
import { ISHAQ } from "./ishaq.js";
import { YAQUB } from "./yaqub.js";
import { YUSUF } from "./yusuf.js";
import { AYYUB } from "./ayyub.js";
import { SHUAYB } from "./shuayb.js";
import { MUSA } from "./musa.js";
import { DHULKIFL } from "./dhulkifl.js";
import { DAWUD } from "./dawud.js";
import { SULAYMAN } from "./sulayman.js";
import { ILYAS } from "./ilyas.js";
import { ALYASA } from "./alyasa.js";
import { YUNUS } from "./yunus.js";
import { ZAKARIYYA } from "./zakariyya.js";
import { ISA } from "./isa.js";
import { MUHAMMAD } from "./muhammad.js";
import { QUIZZES } from "./quiz/index.js";

// The quizzes live in quiz/<id>.js with each correct answer written first;
// this moves it to a fixed but varied place (from the question's text), the
// same on the app and the server.
function mixAnswers(story) {
  const qs = QUIZZES[story.id] || {};
  for (const ch of story.chapters) {
    ch.quiz = (qs[ch.n] || []).map(([q, opts]) => [q, opts, 0]).map(([q, opts, a]) => {
      let h = 0;
      for (let i = 0; i < q.length; i++) h = (h * 31 + q.charCodeAt(i)) >>> 0;
      const k = h % opts.length;
      const right = opts[a];
      const rest = opts.filter((_, i) => i !== a);
      return [q, [...rest.slice(0, k), right, ...rest.slice(k)], k];
    });
  }
  return story;
}

export const STORIES = { adam: mixAnswers(ADAM), idris: mixAnswers(IDRIS), nuh: mixAnswers(NUH), hud: mixAnswers(HUD), salih: mixAnswers(SALIH), ibrahim: mixAnswers(IBRAHIM), lut: mixAnswers(LUT), ismail: mixAnswers(ISMAIL), ishaq: mixAnswers(ISHAQ), yaqub: mixAnswers(YAQUB), yusuf: mixAnswers(YUSUF), ayyub: mixAnswers(AYYUB), shuayb: mixAnswers(SHUAYB), musa: mixAnswers(MUSA), dhulkifl: mixAnswers(DHULKIFL), dawud: mixAnswers(DAWUD), sulayman: mixAnswers(SULAYMAN), ilyas: mixAnswers(ILYAS), alyasa: mixAnswers(ALYASA), yunus: mixAnswers(YUNUS), zakariyya: mixAnswers(ZAKARIYYA), isa: mixAnswers(ISA), muhammad: mixAnswers(MUHAMMAD) };
export const CHAPTER_XP = 20;
export const STORY_XP = 50;
