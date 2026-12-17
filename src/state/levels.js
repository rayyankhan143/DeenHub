// XP levels and what each one unlocks. Plain data, so the server (worker/levels.js)
// uses the same list to check what someone is allowed to pick.
// Each level costs more than the last, so each reward is worth more than the last.

export const LEVELS = [
  { xp: 50, name: "Beginner", icon: "🌱", reward: "A plain profile frame", unlock: { frame: "plain" } },
  { xp: 100, name: "Seeker", icon: "🎨", reward: "Choose your profile colour", unlock: { colors: true } },
  { xp: 200, name: "Student", icon: "🥉", reward: "A bronze frame", unlock: { frame: "bronze" } },
  { xp: 400, name: "Striver", icon: "🏷️", reward: "A title under your name", unlock: { titles: true } },
  { xp: 800, name: "Steadfast", icon: "🥈", reward: "A silver frame", unlock: { frame: "silver" } },
  { xp: 1200, name: "Devoted", icon: "😊", reward: "5 exclusive chat emojis", unlock: { emojis: "lv" } },
  { xp: 1700, name: "Radiant", icon: "🌌", reward: "Animated profile backgrounds", unlock: { backgrounds: true } },
  { xp: 2200, name: "Guided", icon: "🥇", reward: "A gold frame", unlock: { frame: "gold" } },
  { xp: 3000, name: "Scholar", icon: "✒️", reward: "Your name in Arabic calligraphy", unlock: { arabic: true } },
  { xp: 5000, name: "Pioneer", icon: "🎬", reward: "Watch tomorrow's Surprise video a day early", unlock: { early: true } },
  { xp: 10000, name: "Luminary", icon: "💫", reward: "An animated glowing frame", unlock: { frame: "glow" } },
  { xp: 25000, name: "Master", icon: "📜", reward: "A personal certificate signed by DeenNest", unlock: { certificate: true } },
  { xp: 50000, name: "Champion", icon: "💎", reward: "A diamond frame, your own emoji set and a personal call from the DeenNest team", unlock: { frame: "diamond", emojis: "lg", call: true } },
  { xp: 100000, name: "Legend", icon: "👑", reward: "1 year of Plus free, the crowned Legend frame and badge, and a lifetime place on the Legends wall", unlock: { legend: true, frame: "legend" } },
];

// Where someone is: level 0 = not reached 50 XP yet.
export function levelOf(xp = 0) {
  xp = Math.max(0, Number(xp) || 0);
  let level = 0;
  while (level < LEVELS.length && xp >= LEVELS[level].xp) level++;
  const prevXp = level ? LEVELS[level - 1].xp : 0;
  const next = LEVELS[level] || null;
  return {
    level,
    name: level ? LEVELS[level - 1].name : "Newcomer",
    icon: level ? LEVELS[level - 1].icon : "✨",
    next,
    into: xp - prevXp,
    need: next ? next.xp - prevXp : 0,
    toNext: next ? next.xp - xp : 0,
    max: !next,
  };
}

// Everything a given XP total has unlocked.
export function unlocksOf(xp = 0) {
  const { level } = levelOf(xp);
  const u = { frames: ["none"], colors: false, titles: false, emojiSets: [], backgrounds: false, arabic: false, early: false, certificate: false, call: false, legend: false };
  for (const l of LEVELS.slice(0, level)) {
    const x = l.unlock;
    if (x.frame) u.frames.push(x.frame);
    if (x.emojis) u.emojiSets.push(x.emojis);
    for (const k of ["colors", "titles", "backgrounds", "arabic", "early", "certificate", "call", "legend"]) if (x[k]) u[k] = true;
  }
  return u;
}

export const FRAMES = {
  none: "No frame",
  plain: "Plain",
  bronze: "Bronze",
  silver: "Silver",
  gold: "Gold",
  glow: "Glowing",
  diamond: "Diamond",
  legend: "Legend (crowned)",
};
// Best frame someone has, used when they haven't picked one.
export const bestFrame = (xp) => unlocksOf(xp).frames.at(-1);

export const COLORS = {
  emerald: "#1f8a62",
  teal: "#178a8a",
  sky: "#2f7fd1",
  indigo: "#5a55d6",
  plum: "#8e4fb8",
  rose: "#c94f74",
  amber: "#c98a1c",
  slate: "#58677a",
};

export const TITLES = [
  "Seeker of Knowledge",
  "Lover of the Quran",
  "Friend of the Sunnah",
  "Keeper of Dhikr",
  "Early Riser",
  "Student of the Seerah",
  "Lover of the Prophets' Stories",
  "Helper of the Ummah",
];

export const BACKGROUNDS = {
  dawn: "Dawn",
  night: "Starry night",
  ocean: "Ocean",
  desert: "Desert dunes",
  garden: "Garden",
};

// Chat emojis unlocked by levels. Sent as :lv-name: or :lg-name:; the server
// removes them from messages of people who haven't unlocked that set.
export const LEVEL_EMOJIS = {
  lv: [
    { code: "lv-dua", char: "🤲", anim: "bounce" },
    { code: "lv-tasbih", char: "📿", anim: "sway" },
    { code: "lv-lantern", char: "🏮", anim: "glow" },
    { code: "lv-dates", char: "🌴", anim: "sway" },
    { code: "lv-sparkle", char: "💫", anim: "spin" },
  ],
  lg: [
    { code: "lg-diamond", char: "💎", anim: "spin" },
    { code: "lg-dove", char: "🕊️", anim: "sway" },
    { code: "lg-rose", char: "🌹", anim: "pulse" },
    { code: "lg-galaxy", char: "🌌", anim: "glow" },
    { code: "lg-lamp", char: "🪔", anim: "glow" },
  ],
};

// Arabic calligraphy name: Arabic letters and spaces only, short.
export const ARABIC_NAME_RE = /^[؀-ۿݐ-ݿ ]{1,30}$/;
