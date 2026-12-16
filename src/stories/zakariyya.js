// The story of Prophets Zakariyya and his son Yahya (peace be upon them). The
// Quran tells it in Aal 'Imran (3:35-41), Maryam (19:2-15) and al-Anbiya
// (21:89-90). The reports about how they died are not established in
// authentic hadith, and we say so. This file is also imported by the server to
// mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya");
const FIVE = H("tirmidhi", 2863, "Jami' at-Tirmidhi 2863 · graded sahih by al-Albani", "yahya");

export const ZAKARIYYA = {
  id: "zakariyya",
  title: "Zakariyya and Yahya",
  subtitle: "A du'a answered in old age",
  sources: "Told from the Quran (3:35-44, 19:2-15, 21:89-90, 6:85), Sahih al-Bukhari, Sahih Muslim and Jami' at-Tirmidhi. The reports about how Zakariyya and Yahya died are not established, and we say so. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "A Promise Before Birth",
      ar: "إني نذرت لك ما في بطني محررا",
      scenes: [
        { art: "zk-vow", text: "The wife of 'Imran, from a noble family of Bani Isra'il, was expecting a child. She prayed: my Lord, I promise the child in my womb to You, to serve You alone. Accept it from me.", ayat: ["3:35"] },
        { art: "zk-girl", text: "When she gave birth, she said: my Lord, I've had a girl. And Allah knew best what she had. The boy she hoped for was not like this girl.", ayat: ["3:36"] },
        { art: "zk-refuge", text: "I have named her Maryam, and I place her and her children under Your protection from Shaytan, the rejected.", ayat: ["3:36"] },
        { art: "zk-touch", text: "Allah answered. The Prophet ﷺ said: every child born is touched by Shaytan and cries out, except Maryam and her son.", hadith: H("bukhari", 3431, "Sahih al-Bukhari 3431", "mary") },
        { art: "zk-pens", text: "Who would look after her? The men of the house of prayer competed for the honour. They threw their pens into the water, as lots.", ayat: ["3:44"] },
        { art: "zk-guardian", text: "And Allah put her in the care of Zakariyya, a prophet, and her relative by marriage.", ayat: ["3:37"] },
      ],
    },
    {
      n: 2,
      title: "Fruit Out of Season",
      ar: "أنى لك هذا",
      scenes: [
        { art: "zk-mihrab", text: "Maryam grew up in the mihrab, the private prayer room of the house of worship, praying day and night.", ayat: ["3:37"] },
        { art: "zk-fruit", text: "Every time Zakariyya came in to see her, he found food already with her.", ayat: ["3:37"] },
        { art: "zk-where", text: "Some early scholars said it was summer fruit in winter, and winter fruit in summer. He asked: Maryam, where did you get this?", hadith: R("Tafsir Ibn Kathir on 3:37, from Mujahid and others") },
        { art: "zk-fromallah", text: "She said: it's from Allah.", ayat: ["3:37"] },
        { art: "zk-without", text: "Allah provides for whoever He wills, without counting.", ayat: ["3:37"] },
        { art: "zk-carpenter", text: "Zakariyya himself wasn't rich. The Prophet ﷺ said: Zakariyya was a carpenter. He earned his living with his own hands.", hadith: H("muslim", 2379, "Sahih Muslim 2379", "carpenter", 6162) },
      ],
    },
    {
      n: 3,
      title: "The Secret Du'a",
      ar: "إذ نادى ربه نداء خفيا",
      scenes: [
        { art: "zk-secret", text: "Right there, seeing Allah's gifts to Maryam, Zakariyya called on his Lord, quietly, in secret.", ayat: ["19:3", "3:38"] },
        { art: "zk-old", text: "He said: my Lord, my bones have grown weak, and my head is white with age.", ayat: ["19:4"] },
        { art: "zk-never", text: "But I have never been let down when I called on You, my Lord.", ayat: ["19:4"] },
        { art: "zk-heir", text: "I fear for my relatives after me: who will carry on the message?", ayat: ["19:5"] },
        { art: "zk-barren", text: "And my wife has never been able to have children. So give me, from You, an heir who will inherit from me and from the family of Ya'qub, and make him pleasing to You.", ayat: ["19:5", "19:6"] },
        { art: "zk-alone", text: "My Lord, don't leave me alone, without an heir. And You are the best of inheritors.", ayat: ["21:89"] },
      ],
      game: "words",
      lesson: { text: "Zakariyya was old, his wife couldn't have children, and it seemed impossible. He asked anyway, quietly, and reminded himself: You've never let me down before. Never think a du'a is too big for Allah.", ar: "وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا", ref: "Surah Maryam 19:4" },
    },
    {
      n: 4,
      title: "A Boy Named Yahya",
      ar: "إنا نبشرك بغلام اسمه يحيى",
      scenes: [
        { art: "zk-angels", text: "While he stood praying in the mihrab, the angels called out to him.", ayat: ["3:39"] },
        { art: "zk-yahya", text: "Zakariyya! We give you good news of a boy, whose name is Yahya.", ayat: ["19:7"] },
        { art: "zk-name", text: "We have not given that name to anyone before him.", ayat: ["19:7"] },
        { art: "zk-how", text: "Zakariyya was amazed. He said: my Lord, how will I have a boy, when my wife can't have children and I've reached such old age?", ayat: ["19:8"] },
        { art: "zk-easy", text: "He said: that's how it will be. Your Lord says: it is easy for Me. I created you before, when you were nothing at all.", ayat: ["19:9"] },
        { art: "zk-sign", text: "Zakariyya asked for a sign. Allah said: your sign is that you won't speak to people for three nights, though you are healthy.", ayat: ["19:10"] },
      ],
    },
    {
      n: 5,
      title: "Hope and Fear",
      ar: "رغبا ورهبا",
      scenes: [
        { art: "zk-gesture", text: "So he came out to his people from the mihrab, and by signs told them: glorify Allah, morning and evening.", ayat: ["19:11"] },
        { art: "zk-wife", text: "Allah says: so We answered him, gave him Yahya, and made his wife able to have a child.", ayat: ["21:90"] },
        { art: "zk-hasten", text: "They used to rush to do good,", ayat: ["21:90"] },
        { art: "zk-hope", text: "and called on Us in hope and in fear,", ayat: ["21:90"] },
        { art: "zk-humble", text: "and they were humble before Us.", ayat: ["21:90"] },
        { art: "zk-born", text: "And Yahya was born, to an old father and a mother everyone had said would never have a child.", ayat: ["21:90"] },
      ],
      game: "sort",
      lesson: { text: "Three secrets of answered du'a from this family: they hurried to do good, they called on Allah with both hope and fear, and they were humble. Copy all three.", ar: "إِنَّهُمْ كَانُوا يُسَارِعُونَ فِي الْخَيْرَاتِ", ref: "Surah al-Anbiya 21:90" },
    },
    {
      n: 6,
      title: "Wisdom as a Child",
      ar: "وآتيناه الحكم صبيا",
      scenes: [
        { art: "zk-book", text: "Allah said: O Yahya, hold on to the Book with strength.", ayat: ["19:12"] },
        { art: "zk-child", text: "And We gave him wisdom while he was still a child,", ayat: ["19:12"] },
        { art: "zk-tender", text: "and tenderness from Us, and purity. And he was mindful of Allah.", ayat: ["19:13"] },
        { art: "zk-parents", text: "He was kind and dutiful to his parents, and he was never arrogant or disobedient.", ayat: ["19:14"] },
        { art: "zk-hasur", text: "The angels had described him: confirming a word from Allah, a noble leader, one who controls himself, and a prophet among the righteous.", ayat: ["3:39"] },
        { art: "zk-peace", text: "Peace be upon him the day he was born, the day he dies, and the day he is raised up alive.", ayat: ["19:15"] },
      ],
      game: "choice",
      lesson: { text: "Yahya was strong with the Book and soft with his parents. Strength in your deen should make you gentler at home, never harsher.", ar: "وَبَرًّا بِوَالِدَيْهِ وَلَمْ يَكُن جَبَّارًا عَصِيًّا", ref: "Surah Maryam 19:14" },
    },
    {
      n: 7,
      title: "The Five Commands",
      ar: "خمس كلمات",
      scenes: [
        { art: "zk-five", text: "The Prophet ﷺ told us: Allah commanded Yahya son of Zakariyya with five things, to do them and to tell Bani Isra'il to do them.", hadith: FIVE },
        { art: "zk-face", text: "First: worship Allah alone, with no partner. And second: pray, and when you pray, don't turn your face away, because Allah faces His servant in prayer.", hadith: FIVE },
        { art: "zk-slave", text: "He gave an example: someone who worships others with Allah is like a servant his master paid for, who goes and hands his wages to someone else.", hadith: FIVE },
        { art: "zk-musk", text: "Third: fasting. A fasting person is like a man in a crowd with a bag of musk: everyone loves its smell.", hadith: FIVE },
        { art: "zk-ransom", text: "Fourth: charity. It's like a captive whose enemies are about to kill him, and he pays a ransom to free himself.", hadith: FIVE },
        { art: "zk-fort", text: "Fifth: remembering Allah often. It's like a man chased by enemies who reaches a strong fortress and is safe. That's how dhikr protects us from Shaytan.", hadith: FIVE },
      ],
      game: "order",
    },
    {
      n: 8,
      title: "The Two Cousins",
      ar: "ابنا الخالة",
      scenes: [
        { art: "zk-heaven", text: "On the night of the Mi'raj, the Prophet ﷺ rose to the second heaven, and there he met Yahya and 'Isa.", hadith: H("bukhari", 3430, "Sahih al-Bukhari 3430", "cousins") },
        { art: "zk-cousins", text: "Jibril told him: these are Yahya and 'Isa. The Prophet ﷺ called them the two maternal cousins. They greeted him, and welcomed him as a brother and a prophet.", hadith: H("bukhari", 3430, "Sahih al-Bukhari 3430", "cousins") },
        { art: "zk-truth", text: "Yahya was known for speaking the truth, even to people with power.", hadith: KATHIR },
        { art: "zk-killed", text: "Many books say Yahya, and Zakariyya too, were killed by tyrants. These reports come from history books and the stories of Bani Isra'il, not from authentic hadith. Allah says Bani Isra'il did kill prophets, but He doesn't name them.", ayat: ["3:112"] },
        { art: "zk-graves", text: "So how they died, and where they are buried, we leave to Allah. What we know for sure is enough.", hadith: KATHIR },
        { art: "zk-righteous", text: "Allah names them together: Zakariyya, Yahya, 'Isa and Ilyas, each one of the righteous.", ayat: ["6:85"] },
      ],
    },
    {
      n: 9,
      title: "Never Give Up on Du'a",
      ar: "رب هب لي من لدنك ذرية طيبة",
      scenes: [
        { art: "zk-enddua", text: "Zakariyya's du'a in Aal 'Imran: my Lord, give me from You a good child. You hear every prayer.", ayat: ["3:38"] },
        { art: "zk-never", text: "Remember his words: I've never been let down when I called on You. Every answered du'a in your past is a reason to ask again.", ayat: ["19:4"] },
        { art: "zk-secret", text: "He asked quietly. Allah says: call on your Lord humbly and in secret.", ayat: ["7:55"] },
        { art: "zk-without", text: "And Allah gave him something no one could explain, because Allah gives without counting.", ayat: ["3:37"] },
        { art: "zk-parents", text: "And his son grew up kind to his parents. That's the answer to every parent's du'a.", ayat: ["19:14"] },
        { art: "zk-peace", text: "Peace be upon Yahya, the day he was born, the day he died, and the day he will be raised.", ayat: ["19:15"] },
      ],
      game: "match",
      lesson: { text: "Whatever you want that seems impossible, ask Allah for it, quietly, often, and with full hope. Zakariyya's story is proof that 'too late' doesn't exist for Allah.", ar: "إِنَّكَ سَمِيعُ الدُّعَاءِ", ref: "Surah Aal 'Imran 3:38" },
    },
  ],
  ending: [
    { art: "zk-enddua", text: "An old man's quiet du'a in a dark room, and Allah answered it with a prophet.", ayat: ["19:3", "19:7"] },
    { art: "zk-endnever", text: "Peace upon Yahya, who held the Book with strength, and was gentle with his parents.", ayat: ["19:12", "19:14"] },
    { art: "zk-endnext", text: "And the girl Zakariyya looked after, Maryam, grew into the most honoured woman of her time. The angels came to her with news that would amaze the world…", ayat: ["3:42"] },
  ],
  next: { id: "isa", art: "nextisa", text: "A birth with no father, a baby who spoke from the cradle, and miracles by Allah's permission. This is the story of 'Isa son of Maryam…", ayat: ["19:30"] },
  play: {
    3: {
      title: "Zakariyya's du'a",
      sub: "Build the du'a Zakariyya made in the mihrab (3:38). Tap the Arabic words in order.",
      words: [["رَبِّ", "My Lord"], ["هَبْ", "give"], ["لِي", "me"], ["مِن لَّدُنكَ", "from You"], ["ذُرِّيَّةً", "a child"], ["طَيِّبَةً", "good"], ["إِنَّكَ", "truly You"], ["سَمِيعُ", "are the Hearer"], ["الدُّعَاءِ", "of prayer"]],
      say: "Rabbi hab li min ladunka dhurriyyatan tayyibah, innaka sami'ud-du'a.",
      meaning: "“My Lord, grant me from Yourself a good offspring. Indeed, You are the Hearer of supplication.” (3:38)",
    },
    6: {
      title: "Strong and gentle",
      sub: "Yahya was strong with the Book and gentle with his parents. What would you do?",
      rounds: [
        { q: "You've started praying all five prayers. Your dad doesn't pray yet. What's best?", options: [
          ["Keep praying, be extra kind, and make du'a for him", true, "Yahya was dutiful to his parents (19:14). Kindness opens hearts."],
          ["Lecture him every day until he prays", false, "Ibrahim spoke to his father gently: 'O my father' (19:42)."],
          ["Stop praying so he doesn't feel bad", false, "Hold the Book with strength (19:12)."],
        ] },
        { q: "Your mum asks you to help with dinner right when your game is getting good. What do you do?", options: [
          ["Pause it and help her, without moaning", true, "Not a disobedient bully: that was Yahya (19:14)."],
          ["Say 'in a minute' and play another hour", false, "Delaying on purpose is a quiet kind of disobedience."],
          ["Help, but sigh loudly the whole time", false, "Allah says: don't even say 'uff' to them (17:23)."],
        ] },
        { q: "A friend says being religious makes you 'soft and weak'. What do you say?", options: [
          ["Real strength is self-control, like Yahya", true, "The angels called him one who controls himself (3:39)."],
          ["Prove them wrong by picking a fight", false, "That's the opposite of strength."],
          ["Agree, and hide your deen", false, "Hold on to it with strength."],
        ] },
      ],
    },
  },
  sorts: {
    5: {
      title: "How they made du'a",
      sub: "Zakariyya's family called on Allah in hope and fear (21:90). Sort each thought.",
      bins: ["Hope", "Fear"],
      items: [
        ["Allah can give what seems impossible", 0], ["He has never let me down before", 0], ["His mercy is bigger than my mistakes", 0], ["He gives without counting", 0],
        ["I don't want to disappoint Allah", 1], ["I worry my sins hold me back", 1], ["I don't want to be careless in prayer", 1], ["I'm scared of losing my faith", 1],
      ],
    },
  },
  match: {
    9: {
      title: "A family of gifts",
      sub: "Match each picture with its part of the story.",
      pairs: [["🕌", "The mihrab"], ["🍇", "Fruit out of season"], ["🤲", "The secret du'a"], ["👶", "A boy named Yahya"], ["🤐", "Three nights of silence"], ["📖", "Hold the Book with strength"], ["❤️", "Kind to his parents"], ["🪵", "Zakariyya the carpenter"]],
    },
  },
  order: [
    "Worship Allah alone",
    "Pray, without turning away",
    "Fast: like a bag of musk",
    "Give charity: like a ransom",
    "Remember Allah: like a fortress",
  ],
};
