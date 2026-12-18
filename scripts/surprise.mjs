// Lists every line the Surprise videos say, so they can be recorded once as
// mp3 files (see .github/workflows/narration.yml).
//   node scripts/surprise.mjs list   -> surprise-todo.json  { voice, lines: [{ key, text, ar? }] }
//   node scripts/surprise.mjs index  -> public/surprise-voice/index.json
// English lines use the stories' narrator voice; Arabic lines (hadith and
// du'a text, marked ar) are said by an Arabic voice. Quran is never made
// with a computer voice: the app plays real recitation for ayat.
import { readdirSync, writeFileSync, readFileSync, mkdirSync, unlinkSync } from "node:fs";
import { VIDEOS, openingFor, respell } from "../src/surprise/videos.js";
import { SIN_VIDEOS, sinOpening } from "../src/sins/lessons.js";
import { GIFTS, giftOpening } from "../src/gifts/gifts.js";
import { forSpeech, voiceKey, VOICE } from "../src/stories/script.js";

const DIR = "public/surprise-voice";
mkdirSync(DIR, { recursive: true });
const mode = process.argv[2] || "list";

if (mode === "list") {
  const lines = new Map();
  const en = (t) => { const spoken = forSpeech(respell(t)); if (spoken) lines.set(voiceKey(spoken), { text: spoken }); };
  // The Sins videos (src/sins/) use the same player and voice folder.
  // So do the Sins videos (src/sins/) and the Gift videos (src/gifts/).
  for (const v of [...VIDEOS, ...SIN_VIDEOS, ...GIFTS]) {
    en(SIN_VIDEOS.includes(v) ? sinOpening(v) : GIFTS.includes(v) ? giftOpening(v) : openingFor(v));
    for (const s of v.shots) {
      if (s.say) en(s.say);
      if (s.ar?.text) lines.set(voiceKey(`AR|${s.ar.text}`), { text: s.ar.text, ar: true });
    }
  }
  const todo = [...lines].map(([key, l]) => ({ key, ...l }));
  writeFileSync("surprise-todo.json", JSON.stringify({ voice: VOICE, complete: true, lines: todo }, null, 1));
  console.log(`${todo.length} surprise lines`);
} else {
  const { lines } = JSON.parse(readFileSync("surprise-todo.json", "utf8"));
  const want = new Set(lines.map((l) => l.key));
  const have = readdirSync(DIR).filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, -4));
  const done = have.filter((k) => want.has(k)).length;
  let keys = have;
  // Once every line is recorded, recordings of old wording are removed.
  if (done === want.size) {
    for (const k of have) if (!want.has(k)) unlinkSync(`${DIR}/${k}.mp3`);
    keys = have.filter((k) => want.has(k));
  }
  writeFileSync(`${DIR}/index.json`, JSON.stringify({ voice: VOICE.name, keys: keys.sort() }));
  console.log(`${done} of ${want.size} surprise lines recorded`);
}
