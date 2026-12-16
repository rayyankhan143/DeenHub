// The story of Prophet Yunus (peace be upon him), Dhun-Nun, "the man of the
// fish". The Quran tells it in as-Saffat (37:139-148), al-Anbiya (21:87-88),
// Yunus (10:98) and al-Qalam (68:48-50). What the scholars of tafsir add (the
// three darknesses, the lots falling three times) is marked as theirs, and so
// is the sirah report about 'Addas at Ta'if. This file is also imported by the
// server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya");
const TAFSIR = R("Tafsir Ibn Kathir on 21:87, from Ibn Mas'ud and Ibn 'Abbas");

export const YUNUS = {
  id: "yunus",
  title: "Yunus",
  subtitle: "The du'a from the belly of the whale",
  sources: "Told from the Quran (37:139-148, 21:87-88, 10:98, 68:48-50), Sahih al-Bukhari and Jami' at-Tirmidhi. What the scholars of tafsir add is marked as theirs, and so is the sirah report from Ibn Ishaq. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The City of a Hundred Thousand",
      ar: "وأرسلناه إلى مائة ألف أو يزيدون",
      scenes: [
        { art: "yn-matta", text: "Allah says: and Yunus was one of the messengers. The Prophet ﷺ called him Yunus, son of Matta.", ayat: ["37:139"] },
        { art: "yn-nineveh", text: "He was sent to a great city. Scholars say it was Nineveh, on the river Tigris, in the north of today's Iraq.", hadith: KATHIR },
        { art: "yn-many", text: "Allah says it held a hundred thousand people, or more.", ayat: ["37:147"] },
        { art: "yn-dhunnun", text: "In the Quran he is also called Dhun-Nun and the companion of the fish. You'll soon see why.", ayat: ["21:87", "68:48"] },
        { art: "yn-better", text: "The Prophet ﷺ said: no servant of Allah should say that I am better than Yunus son of Matta.", hadith: H("bukhari", 3413, "Sahih al-Bukhari 3413", "yunus") },
        { art: "yn-call", text: "Yunus called his people to worship Allah alone, and to leave their idols.", hadith: KATHIR },
      ],
    },
    {
      n: 2,
      title: "He Left in Anger",
      ar: "إذ ذهب مغاضبا",
      scenes: [
        { art: "yn-refuse", text: "But his people refused. They mocked him and carried on as they were.", hadith: KATHIR },
        { art: "yn-anger", text: "Allah says: remember the man of the fish, when he went off in anger,", ayat: ["21:87"] },
        { art: "yn-thought", text: "and thought that We would not hold him to account. He left his people before Allah gave him permission to leave.", ayat: ["21:87"] },
        { art: "yn-waiting", text: "A messenger's job is to deliver the message and wait for Allah's command. Yunus lost patience too soon.", hadith: KATHIR },
        { art: "yn-patience", text: "Allah later told the Prophet ﷺ: be patient for your Lord's decision,", ayat: ["68:48"] },
        { art: "yn-companion", text: "and don't be like the companion of the fish, when he called out, full of distress.", ayat: ["68:48"] },
      ],
    },
    {
      n: 3,
      title: "The Ship and the Storm",
      ar: "إذ أبق إلى الفلك المشحون",
      scenes: [
        { art: "yn-port", text: "Yunus reached the coast and boarded a ship.", ayat: ["37:140"] },
        { art: "yn-laden", text: "The Quran calls it al-fulk al-mashhun: a ship loaded full.", ayat: ["37:140"] },
        { art: "yn-storm", text: "At sea, a storm struck. The waves rose and the ship was too heavy. Someone would have to go overboard.", hadith: KATHIR },
        { art: "yn-lots", text: "So they drew lots, to see who it would be.", ayat: ["37:141"] },
        { art: "yn-lost", text: "And Yunus lost. Some reports say the lot fell on him again and again, three times.", hadith: TAFSIR },
        { art: "yn-sea", text: "So he went into the stormy sea.", ayat: ["37:141"] },
      ],
      game: "sort",
      lesson: { text: "Running from a duty doesn't make it go away. Yunus ran to a ship, and the problem followed him to sea. Face what Allah gave you to do, with patience.", ar: "إِذْ أَبَقَ إِلَى الْفُلْكِ الْمَشْحُونِ", ref: "Surah as-Saffat 37:140" },
    },
    {
      n: 4,
      title: "Three Darknesses",
      ar: "فالتقمه الحوت",
      scenes: [
        { art: "yn-swallow", text: "Then a great fish swallowed him.", ayat: ["37:142"] },
        { art: "yn-blame", text: "And he was blaming himself.", ayat: ["37:142"] },
        { art: "yn-three", text: "The Quran says he called out in the darknesses. Scholars like Ibn Mas'ud explained: the darkness of the night, the darkness of the sea, and the darkness of the belly of the whale.", hadith: TAFSIR },
        { art: "yn-alive", text: "And yet, he was alive. By Allah's will, the fish didn't harm him.", ayat: ["37:144"] },
        { art: "yn-sounds", text: "Everything in the heavens and the earth glorifies Allah, even the creatures of the deep sea, though we don't understand their praise.", ayat: ["17:44"] },
        { art: "yn-allah", text: "No one could hear him there. No one, except Allah.", ayat: ["21:87"] },
      ],
    },
    {
      n: 5,
      title: "The Du'a in the Dark",
      ar: "لا إله إلا أنت سبحانك",
      scenes: [
        { art: "yn-dua", text: "And he called out in the darknesses: there is no god but You. Glory be to You!", ayat: ["21:87"] },
        { art: "yn-wronged", text: "I have truly been one of the wrongdoers.", ayat: ["21:87"] },
        { art: "yn-answer", text: "Allah says: so We answered him,", ayat: ["21:88"] },
        { art: "yn-saved", text: "and saved him from his distress.", ayat: ["21:88"] },
        { art: "yn-believers", text: "And that is how We save the believers.", ayat: ["21:88"] },
        { art: "yn-anyone", text: "The Prophet ﷺ said: the du'a of Dhun-Nun in the belly of the whale, no Muslim ever calls with it for anything, except that Allah answers him.", hadith: H("tirmidhi", 3505, "Jami' at-Tirmidhi 3505 · graded sahih by al-Albani", "dhun-nun") },
      ],
      game: "words",
      lesson: { text: "Look at his du'a: first Allah's oneness, then His perfection, then admitting his own mistake. No excuses, no blame on anyone else. That's the du'a that opened the sea.", ar: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", ref: "Surah al-Anbiya 21:87" },
    },
    {
      n: 6,
      title: "The Empty Shore",
      ar: "فنبذناه بالعراء وهو سقيم",
      scenes: [
        { art: "yn-tasbih", text: "Allah says: if he had not been one of those who glorify Allah,", ayat: ["37:143"] },
        { art: "yn-forever", text: "he would have stayed in its belly until the Day people are raised.", ayat: ["37:144"] },
        { art: "yn-shore", text: "But We threw him out onto an open, empty shore,", ayat: ["37:145"] },
        { art: "yn-sick", text: "and he was sick and weak.", ayat: ["37:145"] },
        { art: "yn-gourd", text: "And We made a gourd plant grow over him, with wide leaves to shade him.", ayat: ["37:146"] },
        { art: "yn-heal", text: "If a favour from his Lord hadn't reached him, he would have been thrown out, blamed. But his Lord chose him, and made him one of the righteous.", ayat: ["68:49", "68:50"] },
      ],
      game: "match",
      lesson: { text: "It was his tasbih, his remembrance of Allah in the good times and the bad, that saved him. The dhikr you do today is your rope for tomorrow's darkness.", ar: "فَلَوْلَا أَنَّهُ كَانَ مِنَ الْمُسَبِّحِينَ", ref: "Surah as-Saffat 37:143" },
    },
    {
      n: 7,
      title: "A Whole City Believed",
      ar: "إلا قوم يونس لما آمنوا",
      scenes: [
        { art: "yn-return", text: "When he was well, Allah sent him back to his people.", ayat: ["37:147"] },
        { art: "yn-repented", text: "And something amazing had happened while he was gone. His people saw signs of punishment coming, and they all turned to Allah.", hadith: KATHIR },
        { art: "yn-only", text: "Allah says: why was there never a town that believed and was helped by its faith, except the people of Yunus?", ayat: ["10:98"] },
        { art: "yn-lifted", text: "When they believed, We lifted from them the punishment of disgrace in this life.", ayat: ["10:98"] },
        { art: "yn-enjoy", text: "So they believed, and We let them enjoy life for a while.", ayat: ["37:148"] },
        { art: "yn-chosen", text: "Of all the nations in the stories you've heard, 'Ad, Thamud, Madyan, only this one turned back in time, all together.", ayat: ["10:98"] },
      ],
    },
    {
      n: 8,
      title: "Never Give Up on People",
      ar: "فاصبر لحكم ربك",
      scenes: [
        { art: "yn-nevergive", text: "Yunus thought his people would never change. They did. Never give up on people too soon, not even yourself.", ayat: ["10:98"] },
        { art: "yn-admit", text: "When he made a mistake, he didn't blame his people or the storm. He said: I was one of the wrongdoers. That's what made him great.", ayat: ["21:87"] },
        { art: "yn-dark", text: "And no darkness is too deep for Allah: not a sea, not a whale, not a sadness inside you.", ayat: ["21:88"] },
        { art: "yn-ease", text: "With every hardship comes ease.", ayat: ["94:5"] },
        { art: "yn-better", text: "And the Prophet ﷺ made sure nobody would look down on Yunus because of his mistake. He said: nobody should say I am better than Yunus son of Matta.", hadith: H("bukhari", 4631, "Sahih al-Bukhari 4631", "jonah") },
        { art: "yn-chosen", text: "His Lord chose him, and made him one of the righteous.", ayat: ["68:50"] },
      ],
      game: "choice",
    },
    {
      n: 9,
      title: "From the Town of Yunus",
      ar: "وكذلك ننجي المؤمنين",
      scenes: [
        { art: "yn-taif", text: "Centuries later, the Prophet ﷺ was driven out of Ta'if, hurt and alone. A Christian servant named 'Addas brought him grapes.", hadith: R("Sirat Ibn Hisham, from Ibn Ishaq (a sirah report)") },
        { art: "yn-taif", text: "The Prophet ﷺ asked where he was from. He said: Nineveh. The Prophet ﷺ said: the town of the righteous man Yunus son of Matta. He was my brother. He was a prophet, and I am a prophet.", hadith: R("Sirat Ibn Hisham, from Ibn Ishaq (a sirah report)") },
        { art: "yn-patience", text: "Allah told the Prophet ﷺ: be patient for your Lord's decision, for you are under Our eyes.", ayat: ["52:48"] },
        { art: "yn-anyone", text: "And the du'a of Yunus is yours too. Say it when you're stuck, scared, or sorry: la ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.", hadith: H("tirmidhi", 3505, "Jami' at-Tirmidhi 3505 · graded sahih by al-Albani", "dhun-nun") },
        { art: "yn-believers", text: "And thus do We save the believers.", ayat: ["21:88"] },
      ],
      game: "order",
      lesson: { text: "Yunus's story is a promise for anyone who messes up: turn back to Allah, admit it honestly, and He can bring you out of any darkness.", ar: "وَكَذَٰلِكَ نُنجِي الْمُؤْمِنِينَ", ref: "Surah al-Anbiya 21:88" },
    },
  ],
  ending: [
    { art: "yn-endwhale", text: "A man in the belly of a whale, at the bottom of the sea, at night. And one sentence, from the heart, reached Allah.", ayat: ["21:87"] },
    { art: "yn-endpeople", text: "And a whole city of a hundred thousand, saved because they turned back in time.", ayat: ["37:147", "37:148"] },
    { art: "yn-endnext", text: "Many generations later, in the house of prayer in Jerusalem, an old man with white hair called on his Lord in secret…", ayat: ["19:3"] },
  ],
  next: { id: "zakariyya", art: "nextzakariyya", text: "An old man's secret du'a, fruit out of season, and a son named by Allah Himself. This is the story of Zakariyya and Yahya…", ayat: ["19:7"] },
  sorts: {
    3: {
      title: "Face it or run?",
      sub: "Yunus ran from his duty, and the storm found him. Sort each choice.",
      bins: ["Facing it", "Running away"],
      items: [
        ["Telling your parents about a bad grade", 0], ["Apologising to a friend you hurt", 0], ["Starting the essay you keep putting off", 0], ["Owning up to breaking something", 0],
        ["Blocking someone instead of saying sorry", 1], ["Hiding the letter from school", 1], ["Pretending to be ill on test day", 1], ["Blaming your little brother", 1],
      ],
    },
  },
  match: {
    6: {
      title: "From the sea to the shore",
      sub: "Match each picture with its part of Yunus's story.",
      pairs: [["🚢", "The laden ship"], ["🌊", "The storm"], ["🎲", "Drawing lots"], ["🐋", "The great fish"], ["🌑", "The darknesses"], ["🤲", "The du'a"], ["🏝️", "The empty shore"], ["🌿", "The gourd plant"]],
    },
  },
  play: {
    5: {
      title: "The du'a of Yunus",
      sub: "Build the du'a Yunus made in the belly of the whale (21:87). Tap the Arabic words in order.",
      words: [["لَّا", "There is no"], ["إِلَٰهَ", "god"], ["إِلَّا", "except"], ["أَنتَ", "You"], ["سُبْحَانَكَ", "glory be to You"], ["إِنِّي", "truly I"], ["كُنتُ", "have been"], ["مِنَ", "one of"], ["الظَّالِمِينَ", "the wrongdoers"]],
      say: "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.",
      meaning: "“There is no god except You; glory be to You. Indeed, I have been of the wrongdoers.”",
    },
    8: {
      title: "After a mistake",
      sub: "Yunus made a mistake and turned straight back to Allah. What would you do?",
      rounds: [
        { q: "You snapped at your mum and walked out. Ten minutes later you feel bad. What now?", options: [
          ["Go back, say sorry, and make du'a", true, "Yunus said: I was one of the wrongdoers. No excuses (21:87)."],
          ["Wait for her to come and talk to you", false, "Pride keeps us in the whale longer."],
          ["Tell yourself it was her fault really", false, "Blaming others is the opposite of Yunus's du'a."],
        ] },
        { q: "You missed Fajr again, and you feel like giving up on trying. What's the best step?", options: [
          ["Pray it now, ask forgiveness, and set an alarm", true, "Allah saved Yunus the moment he turned back."],
          ["Give up, you're just not a Fajr person", false, "His whole city changed. You can too."],
          ["Hide it and pretend it doesn't matter", false, "Turning back is the way out, not hiding."],
        ] },
        { q: "A friend keeps ignoring your advice to stop vaping. You're fed up. What do you do?", options: [
          ["Keep being kind, keep making du'a for them", true, "Yunus left his people too soon, and then they changed."],
          ["Cut them off forever, they'll never change", false, "Never give up on people too soon."],
          ["Shame them in the group chat", false, "That pushes people further away."],
        ] },
      ],
    },
  },
  order: [
    "Yunus is sent to Nineveh",
    "His people refuse, and he leaves in anger",
    "He boards a laden ship",
    "The lots fall on him, and he goes into the sea",
    "A great fish swallows him",
    "He calls out: there is no god but You",
    "He is thrown onto the shore, and a gourd plant grows",
    "He returns to find his whole city believing",
  ],
};
