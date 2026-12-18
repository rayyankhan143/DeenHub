// The daily Surprise videos: about a minute each, one for everyone in the
// world each day, changing at midnight Makkah time (UTC+3, no daylight saving).
//
// Every video is a list of shots. A shot has:
//   art   the animated scene (drawn in Shots.jsx)
//   say   what the narrator says (recorded once with a free neural voice by
//         scripts/surprise.mjs + scripts/narration_tts.py, see the workflow)
//   ar    an Arabic part shown big and heard in Arabic:
//         - ayat: real recitation (Mishary Alafasy, quran.com) and the
//           Saheeh International meaning, both loaded live
//         - text: the exact Arabic of a hadith or du'a, copied from the
//           hadith collection (fawazahmed0 hadith-api), spoken by an Arabic voice
//   min   the shortest time the shot stays on screen, in seconds
//
// Our narration retells the reports in plain words; the Arabic and its
// meaning are the exact sources, always with the reference. Only authentic
// (sahih or hasan) reports and the Quran are used. People are drawn with a
// soft light where the face would be. The Prophet ﷺ is never drawn: he is
// only shown as a light. Angels are only shown as light.
//
// This file is also read by scripts/surprise.mjs, so it holds data only.
// Videos 8 to 30 are in videosMore.js (staged as data, drawn by Stage.jsx).
import { MORE_VIDEOS } from "./videosMore.js";

export const VIDEOS = [
  {
    id: "first-word",
    kind: "A special moment",
    title: "The First Word",
    ar: "اقْرَأْ",
    mood: "night",
    lesson: "The very first command of the Quran was to read. Seek knowledge, and begin it in the name of your Lord.",
    sources: ["Sahih al-Bukhari 3", "Quran 96:1-3", "Quran 2:185"],
    shots: [
      { art: "makkahNight", say: "Makkah, fourteen centuries ago. High on a mountain, a small cave called Hira." },
      { art: "caveGlow", say: "The Prophet ﷺ would stay there alone for many nights, worshipping Allah, far from the idols." },
      { art: "angelLight", say: "One night in Ramadan, the angel came to him, and said: Read!" },
      { art: "threeTimes", say: "He answered: I am not a reader. Three times the angel held him tightly. Three times: Read!" },
      { art: "iqra", say: "Then came the first words of the Quran.", ar: { ayat: ["96:1", "96:2", "96:3"], ref: "Surah al-'Alaq 96:1-3 · Sahih al-Bukhari 3" } },
      { art: "descent", say: "He hurried home, his heart trembling: Cover me! Cover me!" },
      { art: "khadijah", say: "Khadijah comforted him: Allah would never disgrace him, for he kept ties of family, carried the weak, and honoured his guests." },
      { art: "dawnMakkah", say: "That night, the Quran began. Its first command: Read." },
    ],
  },
  {
    id: "throne-shook",
    kind: "A companion",
    title: "The Day the Throne Shook",
    ar: "سَعْدُ بْنُ مُعَاذٍ",
    mood: "dust",
    lesson: "Sa'd lived only six years as a Muslim, yet the heavens honoured his death. It is not how long you live, but how sincerely.",
    sources: ["Sahih al-Bukhari 4122", "Sahih al-Bukhari 3803", "Jami' at-Tirmidhi 3849 · Sahih", "Sahih al-Bukhari 3802"],
    shots: [
      { art: "madinahDusk", say: "Madinah. Sa'd ibn Mu'adh, chief of his tribe, and a companion the Prophet ﷺ loved dearly." },
      { art: "trench", say: "At the Battle of the Trench, an arrow struck his arm. The wound was deep." },
      { art: "tent", say: "The Prophet ﷺ had a tent put up for him in the mosque, to visit him from close by." },
      { art: "saadDua", say: "Sa'd prayed: if the fighting is over, let this wound be my way to You." },
      { art: "passing", say: "His wound opened, and Sa'd passed away." },
      { art: "bier", say: "Some said his body felt so light. The Prophet ﷺ said: the angels were carrying him." },
      { art: "throne", say: "And the Prophet ﷺ said:", ar: { text: "اهْتَزَّ عَرْشُ الرَّحْمَنِ لِمَوْتِ سَعْدِ بْنِ مُعَاذٍ", en: "The Throne of the Most Merciful shook at the death of Sa'd ibn Mu'adh.", ref: "Sahih al-Bukhari 3803" } },
      { art: "silk", say: "And he said: Sa'd's handkerchiefs in Paradise are finer than the softest silk." },
    ],
  },
  {
    id: "thirsty-dog",
    kind: "A hadith",
    title: "A Drink for a Dog",
    ar: "فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ",
    mood: "dust",
    lesson: "No kindness is too small. A shoe full of water, given to a thirsty animal, was enough for Allah to forgive a man.",
    sources: ["Sahih al-Bukhari 2363"],
    shots: [
      { art: "desertRoad", say: "The Prophet ﷺ told of a man on a road, under a burning sun, terribly thirsty." },
      { art: "well", say: "He found a well, climbed down into it, and drank." },
      { art: "dog", say: "Coming out, he saw a dog, panting, licking the wet earth from thirst." },
      { art: "thinks", say: "He said to himself: this dog is as thirsty as I was." },
      { art: "shoe", say: "He climbed back down, filled his leather sock with water, held it in his teeth, and climbed up." },
      { art: "drink", say: "He gave the dog water. And Allah thanked him, and forgave him." },
      { art: "every", say: "They asked: is there reward even with animals? He ﷺ said:", ar: { text: "فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ", en: "In every living being there is a reward.", ref: "Sahih al-Bukhari 2363" } },
      { art: "sunsetWell", say: "A little water, given for Allah, is never small." },
    ],
  },
  {
    id: "three-in-cave",
    kind: "A hadith",
    title: "Three Men and a Rock",
    ar: "ابْتِغَاءَ وَجْهِكَ",
    mood: "night",
    lesson: "Deeds done secretly, only for Allah, are a treasure. In your hardest moment, you can ask Him by them.",
    sources: ["Sahih al-Bukhari 2272"],
    shots: [
      { art: "travellers", say: "The Prophet ﷺ told of three travellers who sheltered in a cave for the night." },
      { art: "boulder", say: "A huge rock rolled down and sealed the entrance." },
      { art: "darkCave", say: "They said: let each of us call on Allah by a deed done only for Him." },
      { art: "milk", say: "The first: one night my old parents fell asleep before their milk, so I stood holding the bowl until dawn." },
      { art: "rockMoves", say: "The rock moved, a little." },
      { art: "gold", say: "The second: I was close to a great sin, and left it, out of fear of You. The rock moved again." },
      { art: "herd", say: "The third: I grew a worker's unpaid wages into a whole herd, and gave him all of it." },
      { art: "freed", say: "Each of them prayed:", ar: { text: "اللَّهُمَّ إِنْ كُنْتُ فَعَلْتُ ذَلِكَ ابْتِغَاءَ وَجْهِكَ فَفَرِّجْ عَنَّا مَا نَحْنُ فِيهِ", en: "O Allah, if I did that seeking Your Face, then relieve us of what we are in.", ref: "Sahih al-Bukhari 2272" } },
      { art: "walkOut", say: "The rock moved away, and they walked out, into the light." },
    ],
  },
  {
    id: "yunus",
    kind: "A prophet",
    title: "A Call from the Darkness",
    ar: "لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ",
    mood: "water",
    lesson: "However deep the darkness, Allah hears you. Admit your mistake, glorify Him, and call on Him.",
    sources: ["Quran 21:87-88", "Quran 37:139-146", "Jami' at-Tirmidhi 3505 · Sahih"],
    shots: [
      { art: "storm", say: "Prophet Yunus left his people in anger, and boarded a laden ship." },
      { art: "lots", say: "The sea grew wild. They drew lots, and Yunus was thrown into the sea." },
      { art: "whale", say: "And a great whale swallowed him." },
      { art: "belly", say: "And in the darknesses, he called out to his Lord." },
      { art: "yunusDua", ar: { ayat: ["21:87"], ref: "Surah al-Anbiya 21:87" } },
      { art: "shore", say: "Allah answered him and saved him. He was cast onto the shore, and a plant grew over him for shade." },
      { art: "promise", say: "The Prophet ﷺ said: no Muslim calls with this du'a for anything, except that Allah answers him." },
    ],
  },
  {
    id: "sea-splits",
    kind: "A prophet",
    title: "The Sea Splits",
    ar: "كَلَّا إِنَّ مَعِيَ رَبِّي",
    mood: "wind",
    lesson: "When every way looks closed, Allah is still with you. Trust Him, and take the step He tells you to take.",
    sources: ["Quran 26:52-66", "Quran 20:77", "Sahih al-Bukhari 2004"],
    shots: [
      { art: "exodus", say: "By Allah's command, Musa led the Children of Israel out of Egypt, by night." },
      { art: "army", say: "At sunrise, Pharaoh and his army came after them." },
      { art: "trapped", say: "The sea in front of them, the army behind them. His people cried: we are surely caught!" },
      { art: "trust", say: "Musa answered, with complete trust:", ar: { ayat: ["26:62"], ref: "Surah ash-Shu'ara 26:62" } },
      { art: "split", say: "Allah said: strike the sea with your staff. And it split, each side like a great mountain." },
      { art: "crossing", say: "They walked through, on a dry path." },
      { art: "close", say: "When Pharaoh and his army followed, the sea closed over them." },
      { art: "ashura", say: "The Prophet ﷺ fasted Ashura, the day Allah saved Musa, and told us to fast it too." },
    ],
  },
  {
    id: "sayyid-istighfar",
    kind: "A du'a",
    title: "The Master of Forgiveness",
    ar: "سَيِّدُ الاِسْتِغْفَارِ",
    mood: "light",
    lesson: "Learn Sayyid al-Istighfar, and say it every morning and every evening, with certainty.",
    sources: ["Sahih al-Bukhari 6306"],
    shots: [
      { art: "dawnRoof", say: "The Prophet ﷺ taught the master of all prayers for forgiveness." },
      { art: "dayWork", say: "You say that Allah is your Lord, and you are His servant." },
      { art: "nightDua", say: "You admit His blessings, and your sins, and ask Him to forgive." },
      { art: "duaWords", ar: { text: "اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ", en: "O Allah, You are my Lord. None has the right to be worshipped but You. You created me, and I am Your servant, and I keep Your covenant and Your promise as much as I can. I seek refuge in You from the evil of what I have done. I admit Your blessings upon me, and I admit my sin, so forgive me, for none forgives sins except You.", ref: "Sahih al-Bukhari 6306" } },
      { art: "gates", say: "Whoever says it in the day with certainty, and dies before evening, is among the people of Paradise. And the same for the night." },
      { art: "tonight", say: "Say it tonight. And again, tomorrow morning." },
    ],
  },
  ...MORE_VIDEOS,
];

// How the English voice should say a few names (the screen keeps the normal
// spelling). Applied before the stories' own respellings (script.js).
const SAY = [[/\bKhadijah\b/g, "Khadeejah"], [/\bSa'd's\b/g, "Saad's"], [/\bSa'd\b/g, "Saad"], [/\bMu'adh\b/g, "Mu-aath"], [/\bHira\b/g, "Hiraa"], [/\bAshura\b/g, "Aashooraa"], [/\bUwais\b/g, "Oo-wais"], [/\bThawr\b/g, "Thowr"], [/\bAbrahah\b/g, "Abraha"], [/\bHudaybiyah\b/g, "Hudaybiya"]];
export const respell = (t = "") => SAY.reduce((a, [re, to]) => a.replace(re, to), t);

// The opening line of every video.
export const openingFor = (v) => `Today's surprise. ${v.title}.`;

/* ---------- Which video is today's, for everyone ---------- */
// One video for each day of the month, by the date in Makkah (UTC+3, no
// daylight saving, so midnight there is 21:00 UTC): day 1 shows video 1,
// day 2 video 2 ... day 30 video 30. Months of 29 or 30 days simply end
// there. Day 31 is a bonus day that replays one video, a different one in
// each 31-day month.
const KSA = 3 * 3600e3, DAY = 86400e3;
export const ksaDay = (now = Date.now()) => Math.floor((now + KSA) / DAY);
export const ksaDate = (now = Date.now()) => new Date(now + KSA);
export const BONUS_DAY = 31;
export function todaysIndex(now = Date.now()) {
  const d = ksaDate(now);
  const day = d.getUTCDate();
  const n = VIDEOS.length;
  if (day <= n) return day - 1;
  return (d.getUTCMonth() * 7 + d.getUTCFullYear()) % n;
}
export const isBonusDay = (now = Date.now()) => ksaDate(now).getUTCDate() > VIDEOS.length;
export const msToNext = (now = Date.now()) => DAY - ((now + KSA) % DAY);
