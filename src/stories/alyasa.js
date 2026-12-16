// The story of Prophet al-Yasa' (peace be upon him). The Quran names him only
// twice (6:86 and 38:48) and tells nothing else, and there is no authentic
// hadith about him. So this story is short and honest: what the Quran says,
// what historians say (clearly marked), and the lesson of carrying on good
// work after your teachers, from authentic hadith. This file is also imported
// by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya: what historians say, not from the Quran or hadith");

export const ALYASA = {
  id: "alyasa",
  title: "Al-Yasa'",
  subtitle: "Among the best",
  sources: "The Quran names al-Yasa' only twice (6:86 and 38:48). There is no authentic hadith about his life. What historians say about him is clearly marked. Lessons come from Sahih al-Bukhari and Sunan Abi Dawud. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "Named by Allah",
      ar: "واليسع",
      scenes: [
        { art: "ya-named", text: "In Surah al-An'am, Allah lists a long line of prophets. Among them: Isma'il, al-Yasa', Yunus and Lut.", ayat: ["6:86"] },
        { art: "ya-preferred", text: "And about all of them He says: each one We favoured above all the worlds.", ayat: ["6:86"] },
        { art: "ya-best", text: "In Surah Sad, he's named again: remember Isma'il, al-Yasa' and Dhul-Kifl. Each of them was among the best.", ayat: ["38:48"] },
        { art: "ya-two", text: "That's everything the Quran says about him: his name, in two lists of the best of people.", ayat: ["6:86", "38:48"] },
        { art: "ya-honest", text: "There is no authentic hadith about his life. So we won't invent scenes and speeches for him. We'll tell you only what is known, and mark the rest.", hadith: KATHIR },
        { art: "ya-greatness", text: "Being named by Allah, in His own Book, among those He favoured: that is greater than any story we could tell.", ayat: ["6:86"] },
      ],
    },
    {
      n: 2,
      title: "What Historians Say",
      ar: "والله أعلم",
      scenes: [
        { art: "ya-student", text: "Historians, like those Ibn Kathir quotes, say al-Yasa' was a companion of Ilyas, and learned from him.", hadith: KATHIR },
        { art: "ya-after", text: "They say that after Ilyas, al-Yasa' carried on his work among the Children of Isra'il.", hadith: KATHIR },
        { art: "ya-people", text: "He called people to follow the law of the Torah that Musa had brought, and to worship Allah alone.", hadith: KATHIR },
        { art: "ya-elisha", text: "Many scholars say he is the one called Elisha in the books of the People of the Book. Allah knows best.", hadith: KATHIR },
        { art: "ya-careful", text: "Those books tell many stories about Elisha. The Prophet ﷺ taught us: don't call them true, and don't call them false. So we leave them.", hadith: H("bukhari", 4485, "Sahih al-Bukhari 4485", "do not believe") },
      ],
      game: "sort",
      lesson: { text: "Being honest about what we don't know is part of respecting the prophets. 'Allah knows best' is a complete answer.", ar: "وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ", ref: "Surah al-Isra 17:36" },
    },
    {
      n: 3,
      title: "Carrying It On",
      ar: "العلماء ورثة الأنبياء",
      scenes: [
        { art: "ya-heirs", text: "The Prophet ﷺ said: the scholars are the heirs of the prophets. The prophets didn't leave gold or silver behind. They left knowledge, and whoever takes it has taken a big share.", hadith: H("abudawud", 3641, "Sunan Abi Dawud 3641 · graded sahih by al-Albani", "heirs") },
        { art: "ya-fiqh", text: "And he said: when Allah wants good for someone, He gives him understanding of the religion.", hadith: H("bukhari", 71, "Sahih al-Bukhari 71", "comprehend") },
        { art: "ya-teacher", text: "If al-Yasa' really learned from Ilyas, he shows us something: find good teachers, stay close to them, and learn.", hadith: KATHIR },
        { art: "ya-carry", text: "Then pass it on. Knowledge that you teach keeps giving reward after you're gone.", hadith: H("muslim", 1631, "Sahih Muslim 1631", "knowledge", 4223) },
        { art: "ya-quiet", text: "Not every prophet had a famous story. Some just kept the light on for their people, day after day. Allah counted every bit of it.", ayat: ["38:48"] },
      ],
      game: "choice",
      lesson: { text: "You don't have to start something new to do great good. Carrying on the good work of those before you, your teachers, your parents, your masjid, is a prophet's kind of work.", ar: "وَكُلًّا فَضَّلْنَا عَلَى الْعَالَمِينَ", ref: "Surah al-An'am 6:86" },
    },
    {
      n: 4,
      title: "Among the Best",
      ar: "وكل من الأخيار",
      scenes: [
        { art: "ya-best", text: "So what do we really know about al-Yasa'? Allah named him, and called him one of the best.", ayat: ["38:48"] },
        { art: "ya-preferred", text: "Allah favoured him above the worlds, with the other prophets.", ayat: ["6:86"] },
        { art: "ya-named", text: "And He says right after: those are the ones Allah guided, so follow their guidance.", ayat: ["6:90"] },
        { art: "ya-honest", text: "We don't know his face, his words, or his years. And we don't need to. We know his rank, and we know his path.", hadith: KATHIR },
        { art: "ya-endbest", text: "Each of them was among the best.", ayat: ["38:48"] },
      ],
      game: "order",
      lesson: { text: "A short story can still carry a big lesson: be honest about what you know, learn from good people, and carry the good on. Allah remembers even the quiet ones.", ar: "فَبِهُدَاهُمُ اقْتَدِهْ", ref: "Surah al-An'am 6:90" },
    },
  ],
  ending: [
    { art: "ya-endbest", text: "Two verses, and both say the same thing: he was among the best, favoured by Allah.", ayat: ["38:48"] },
    { art: "ya-endnext", text: "In the same list as al-Yasa' is another prophet: one who left his people in anger, boarded a ship, and was thrown into a stormy sea…", ayat: ["37:140"] },
  ],
  next: { id: "yunus", art: "nextyunus", text: "A storm, a great fish, and three darknesses. And a du'a that Allah answers to this day. This is the story of Yunus…", ayat: ["21:87"] },
  sorts: {
    2: {
      title: "Quran or historians?",
      sub: "Sort each statement about al-Yasa': is it in the Quran, or what historians say?",
      bins: ["In the Quran", "Historians say"],
      items: [
        ["He is named with Isma'il and Lut", 0], ["He was among the best", 0], ["Allah favoured him above the worlds", 0], ["He is named with Dhul-Kifl", 0],
        ["He was a companion of Ilyas", 1], ["He carried on after Ilyas", 1], ["He is the Elisha of the old books", 1], ["He called people to the Torah", 1],
      ],
    },
  },
  play: {
    3: {
      title: "Carry the light",
      sub: "Al-Yasa' carried on good work after his teacher. What would you do?",
      rounds: [
        { q: "Your Quran teacher is moving away. The younger kids have nobody to practise with. What do you do?", options: [
          ["Offer to help them practise what you've learned", true, "Teaching what you know keeps the reward flowing (Muslim 1631)."],
          ["It's not my job, I'm just a student", false, "The heirs of the prophets are the ones who carry knowledge on."],
          ["Stop going, since the teacher left", false, "Good work shouldn't stop when one person leaves."],
        ] },
        { q: "Your grandad used to fill the masjid's water bottles every Friday. He's too old now. What next?", options: [
          ["Take it over yourself", true, "Carrying on someone's good deed is a beautiful kind of loyalty."],
          ["Hope somebody else notices", false, "Be the somebody."],
          ["Post about how good he was, and do nothing", false, "Words are nice. Carrying it on is better."],
        ] },
        { q: "Someone tells you a 'fact' about a prophet with no source. What do you say?", options: [
          ["“Interesting, but where is it from?”", true, "Asking for a source is how we protect the deen (17:36)."],
          ["Share it straight away, it sounds nice", false, "Spreading what you don't know is not allowed."],
          ["Call them a liar", false, "Be polite. Just don't pass it on as true."],
        ] },
      ],
    },
  },
  order: [
    "Allah names al-Yasa' with Isma'il, Yunus and Lut",
    "He is favoured above the worlds (6:86)",
    "Historians say he learned from Ilyas",
    "Historians say he carried on after Ilyas",
    "He is named among the best (38:48)",
  ],
};
