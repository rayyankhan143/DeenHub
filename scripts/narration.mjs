// Lists every line the story narrator says, so they can be recorded once as
// mp3 files (see .github/workflows/narration.yml).
//   node scripts/narration.mjs list   -> narration-todo.json  [{ key, text }]
//   node scripts/narration.mjs index  -> public/narration/index.json, and
//                                        removes recordings no longer used
import { readdirSync, unlinkSync, writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { STORIES } from "../src/stories/all.js";
import { findProphet } from "../src/stories/prophets.js";
import { forSpeech, introFor, scriptFor, voiceKey, VOICE } from "../src/stories/script.js";

const DIR = "public/narration";
mkdirSync(DIR, { recursive: true });
const mode = process.argv[2] || "list";

if (mode === "list") {
  const lines = new Map();
  const add = (text) => { const spoken = forSpeech(text); if (spoken) lines.set(voiceKey(spoken), spoken); };
  for (const story of Object.values(STORIES)) {
    const p = findProphet(story.id);
    for (const ch of story.chapters) {
      for (const [idx, scene] of ch.scenes.entries()) {
        for (const st of await scriptFor(scene, { intro: idx === 0 ? introFor(p.name, ch) : "", index: idx + ch.n })) if (st.say) add(st.say);
        // Manual mode's "Read aloud" uses no chapter intro, the rest is the same.
      }
    }
    for (const [idx, scene] of [...story.ending, story.next].entries()) {
      for (const st of await scriptFor(scene, { intro: idx === 0 ? introFor(p.name, null) : "", index: idx })) if (st.say) add(st.say);
    }
  }
  const todo = [...lines].map(([key, text]) => ({ key, text }));
  writeFileSync("narration-todo.json", JSON.stringify({ voice: VOICE, lines: todo }, null, 1));
  console.log(`${todo.length} lines`);
} else {
  const { lines } = JSON.parse(readFileSync("narration-todo.json", "utf8"));
  const want = new Set(lines.map((l) => l.key));
  const have = readdirSync(DIR).filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, -4));
  for (const k of have) if (!want.has(k)) unlinkSync(`${DIR}/${k}.mp3`);
  const keys = have.filter((k) => want.has(k)).sort();
  writeFileSync(`${DIR}/index.json`, JSON.stringify({ voice: VOICE.name, keys }));
  console.log(`${keys.length} of ${want.size} lines recorded`);
}
