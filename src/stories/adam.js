// The story of Prophet Adam (peace be upon him), told in chapters of scenes.
// Each scene has our own short narration plus the real ayah (or sahih hadith)
// it is based on, which is loaded from quran.com / the hadith API and shown as
// it is. We stay with the Quran and authentic hadith (as Ibn Kathir does when
// he grades reports) and leave out Isra'iliyyat details such as the serpent
// and the peacock. This file is also imported by the server to mark quizzes.
//
// Scene "art" names match the animated scenes in Scenes.jsx.

export const ADAM = {
  id: "adam",
  title: "Adam",
  subtitle: "The first human, and the first prophet",
  chapters: [
    {
      n: 1,
      title: "The Khalifah",
      ar: "الخليفة",
      scenes: [
        { art: "cosmos", text: "Before there was a single human being, there were the heavens, the earth, and the angels, created from light, who never disobey Allah.", ayat: [] },
        { art: "angels", text: "Then Allah told the angels that He would place a khalifah, a successor, on the earth. The angels asked how this could be, while they glorify Him. Allah answered that He knows what they do not know.", ayat: ["2:30"] },
        { art: "clay", text: "Allah created Adam from the earth itself: from clay, from dark mud that was shaped and formed.", ayat: ["15:26"] },
        { art: "spirit", text: "When He had formed him, Allah breathed into him of the soul He created, and the angels were told to fall down in prostration when that moment came.", ayat: ["15:28", "15:29"] },
        { art: "salam", text: "Adam's first words to the angels were a greeting, and it became the greeting of his children until the end of time.", hadith: { book: "bukhari", n: 3326, mustInclude: "salam" } },
      ],
      quiz: [
        ["What did Allah tell the angels He would place on the earth?", ["A khalifah (successor)", "A new angel", "A mountain of gold", "A great sea"], 0],
        ["What was Adam created from?", ["Fire", "Clay from the earth", "Light", "Water only"], 1],
        ["What greeting did Adam say to the angels?", ["Good morning", "Peace be upon you (As-salamu alaykum)", "Welcome", "Allahu akbar"], 1],
      ],
    },
    {
      n: 2,
      title: "The Names",
      ar: "الأسماء",
      scenes: [
        { art: "names", text: "Allah taught Adam the names of all things. Then He showed those things to the angels and asked them to name them.", ayat: ["2:31"] },
        { art: "humble", text: "The angels answered with humility: they know nothing except what Allah has taught them.", ayat: ["2:32"] },
        { art: "knowledge", text: "Then Adam told them the names, one by one. Knowledge was the honour that Allah gave to mankind.", ayat: ["2:33"] },
      ],
      game: "memory",
      quiz: [
        ["What did Allah teach Adam?", ["How to build houses", "The names of all things", "How to fly", "Poetry"], 1],
        ["What did the angels say when they were asked the names?", ["They knew all of them", "They only know what Allah has taught them", "They refused to answer", "They asked Iblis"], 1],
        ["Who told the angels the names?", ["Adam", "Iblis", "No one", "The stars"], 0],
      ],
    },
    {
      n: 3,
      title: "The Refusal",
      ar: "الإباء",
      scenes: [
        { art: "prostration", text: "Allah commanded the angels to prostrate to Adam, out of honour, and they all prostrated. All except Iblis.", ayat: ["2:34"] },
        { art: "pride", text: "Iblis was one of the jinn, created from fire. When asked why he refused, he said: I am better than him.", ayat: ["7:12"] },
        { art: "expelled", text: "His pride brought him down. He was sent out, disgraced, from where he had been.", ayat: ["7:13"] },
        { art: "vow", text: "Iblis asked for time until the Day of Resurrection, and swore to come at mankind from every side: in front, behind, right and left.", ayat: ["7:16", "7:17"] },
      ],
      game: "whispers",
      quiz: [
        ["Who refused to prostrate to Adam?", ["The angels", "Iblis", "Adam's wife", "No one"], 1],
        ["Why did Iblis refuse?", ["He was asleep", "Arrogance: he said he was better than Adam", "He did not hear", "He was far away"], 1],
        ["Iblis said he was created from…", ["Clay", "Light", "Fire", "Water"], 2],
      ],
    },
    {
      n: 4,
      title: "The Garden and the Descent",
      ar: "الجنة والهبوط",
      scenes: [
        { art: "garden", text: "Adam and his wife, Hawwa, lived in the Garden, eating freely from wherever they wished.", ayat: ["2:35"] },
        { art: "tree", text: "Only one thing was forbidden: to come near one particular tree.", ayat: [] },
        { art: "whisper", text: "But Shaytan whispered to them, and swore he was a sincere adviser: this tree, he said, would make them angels, or immortal.", ayat: ["7:20", "7:21"] },
        { art: "fall", text: "They were deceived, and they ate from it. At once they became aware of their bodies, and covered themselves with leaves of the Garden.", ayat: ["7:22"] },
        { art: "repent", text: "Unlike Iblis, they did not argue. They turned straight back to Allah with the words of repentance.", ayat: ["7:23"] },
        { art: "accepted", text: "And Allah, the Accepting of repentance, the Merciful, forgave them.", ayat: ["2:37"] },
        { art: "descent", text: "Then they were sent down to the earth, with a promise: guidance will come, and whoever follows it will have no fear and will not grieve.", ayat: ["2:38"] },
      ],
      game: "order",
      quiz: [
        ["What were Adam and his wife told not to do?", ["Leave the Garden", "Go near one tree", "Speak to the angels", "Sleep"], 1],
        ["What did they do after their mistake?", ["Blamed Shaytan and argued", "Repented: “Our Lord, we have wronged ourselves…”", "Hid forever", "Did nothing"], 1],
        ["What did Allah promise as they went down to earth?", ["Guidance, and no fear or grief for those who follow it", "They would never return", "Nothing", "That Shaytan would be gone"], 0],
      ],
    },
  ],
  ending: [
    { art: "earth", text: "On the earth, Adam became the first prophet. His Lord chose him, turned to him in mercy, and guided him. From him and Hawwa came all of mankind.", ayat: ["20:122"] },
    { art: "lesson", text: "Iblis fell through pride and never turned back. Adam slipped, then repented at once. Every child of Adam will make mistakes; the best of them are those who return to Allah.", ayat: [] },
  ],
  next: { id: "idris", art: "next", text: "Generations passed, and the children of Adam filled the earth. Then came a man of truth, whom Allah raised to a high station…", ayat: ["19:56", "19:57"] },
  // The "order" game: the events of the story, in the right order.
  order: ["Adam is created from clay", "Allah teaches Adam the names", "Iblis refuses to prostrate", "Shaytan whispers about the tree", "Adam and Hawwa repent", "They are sent down to the earth"],
  // The "memory" game: things to match with their names.
  names: [["☀️", "Sun"], ["🌙", "Moon"], ["⭐", "Star"], ["🌳", "Tree"], ["⛰️", "Mountain"], ["🌊", "Sea"]],
};

export const STORIES = { adam: ADAM };
export const CHAPTER_XP = 20;
export const STORY_XP = 50;
