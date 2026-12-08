// Study material an admin can attach to a competition: the built prophet
// stories and the Academy courses. Saved on the server as keys like
// "story:adam" or "course:fiqh".
import { PROPHETS } from "../stories/prophets.js";
import { COURSES, HIFZ } from "../academy/courses.js";

export const MATERIALS = [
  ...PROPHETS.filter((p) => p.live).map((p) => ({
    key: `story:${p.id}`, group: "Prophet stories", icon: "📜",
    label: `Story of ${p.name}`, note: p.tagline, to: `/stories/${p.id}`,
  })),
  ...[...COURSES, HIFZ].map((c) => ({
    key: `course:${c.id}`, group: "Academy courses", icon: c.emoji || "🎓",
    label: c.title, note: "Academy course", to: `/academy/${c.id}`,
  })),
];

export const findMaterial = (key) => MATERIALS.find((m) => m.key === key) || null;
