// The story of Prophet Ilyas (peace be upon him). The Quran tells it in
// as-Saffat (37:123-132) and names him in al-An'am (6:85). There is no
// authentic hadith about his life. Where he was sent, and his family line, are
// what scholars say, and the tales that he is still alive are not authentic
// (Ibn Kathir), so we say so. This file is also imported by the server to
// mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya");

export const ILYAS = {
  id: "ilyas",
  title: "Ilyas",
  subtitle: "Calling his people back to Allah",
  sources: "Told from the Quran (37:123-132, 6:85, 45:23) and Sahih al-Bukhari. There is no authentic hadith about Ilyas's life. Where he lived is what scholars say, and the tales that he is still alive are not authentic. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "A Messenger to a Lost People",
      ar: "وإن إلياس لمن المرسلين",
      scenes: [
        { art: "il-sent", text: "Allah says: and Ilyas was one of the messengers.", ayat: ["37:123"] },
        { art: "il-land", text: "After the great kingdom of Sulayman, the Children of Isra'il slowly drifted from what their prophets had taught.", hadith: KATHIR },
        { art: "il-baal", text: "In one land, people had started to worship an idol called Ba'l. They prayed to it, and brought it offerings.", ayat: ["37:125"] },
        { art: "il-baalbek", text: "Where was this? The Quran doesn't say. Some scholars link the name to the old city of Baalbek, in today's Lebanon. Allah knows best.", hadith: KATHIR },
        { art: "il-rich", text: "The idol was popular. It had festivals and gold around it. Following it was the easy, normal thing to do.", hadith: KATHIR },
        { art: "il-family", text: "Scholars say Ilyas came from the family of Harun, the brother of Musa. Allah sent him to call his people back.", hadith: KATHIR },
      ],
    },
    {
      n: 2,
      title: "Won't You Fear Allah?",
      ar: "ألا تتقون",
      scenes: [
        { art: "il-fear", text: "Ilyas stood before his people and said: won't you be mindful of Allah?", ayat: ["37:124"] },
        { art: "il-call", text: "Do you call on Ba'l,", ayat: ["37:125"] },
        { art: "il-best", text: "and leave the Best of creators?", ayat: ["37:125"] },
        { art: "il-made", text: "Think about it: they were praying to something they had made, and ignoring the One who made them.", ayat: ["37:125"] },
        { art: "il-lord", text: "Allah: your Lord, and the Lord of your forefathers.", ayat: ["37:126"] },
        { art: "il-signs", text: "Ba'l never sent rain, grew a crop, or gave a child. Every one of those came from Allah alone.", ayat: ["37:126"] },
      ],
    },
    {
      n: 3,
      title: "They Denied Him",
      ar: "فكذبوه",
      scenes: [
        { art: "il-deny", text: "But they called him a liar.", ayat: ["37:127"] },
        { art: "il-alone", text: "One man, against a whole land and its favourite idol. That is what it means to be a messenger.", ayat: ["37:127"] },
        { art: "il-brought", text: "Allah says: so they will be brought, to face what they did.", ayat: ["37:127"] },
        { art: "il-sincere", text: "Except Allah's sincere, chosen servants.", ayat: ["37:128"] },
        { art: "il-few", text: "So there were some who listened. Not many, but they were the ones who mattered.", ayat: ["37:128"] },
        { art: "il-steady", text: "Ilyas didn't change his message to be liked. He kept calling to Allah alone.", ayat: ["37:124"] },
      ],
      game: "choice",
      lesson: { text: "When everyone around you treats something wrong as normal, you don't have to follow the crowd. One sincere servant of Allah is worth more than a city of people pleasing each other.", ar: "إِلَّا عِبَادَ اللَّهِ الْمُخْلَصِينَ", ref: "Surah as-Saffat 37:128" },
    },
    {
      n: 4,
      title: "Peace Be Upon Ilyas",
      ar: "سلام على إل ياسين",
      scenes: [
        { art: "il-later", text: "Allah says: and We left his good name among later generations.", ayat: ["37:129"] },
        { art: "il-salam", text: "Peace be upon Ilyas.", ayat: ["37:130"] },
        { art: "il-names", text: "The Quran says Il-Yasin here. Many scholars say it's another way of saying the name Ilyas, the way Sinai is also called Sinin. Allah knows best.", hadith: KATHIR },
        { art: "il-good", text: "This is how We reward those who do good.", ayat: ["37:131"] },
        { art: "il-believing", text: "He was one of Our believing servants.", ayat: ["37:132"] },
        { art: "il-row", text: "And in Surah al-An'am, Allah names him with Zakariyya, Yahya and 'Isa, and says: all of them were among the righteous.", ayat: ["6:85"] },
      ],
    },
    {
      n: 5,
      title: "What Isn't True",
      ar: "لا تصدقوهم ولا تكذبوهم",
      scenes: [
        { art: "il-alive", text: "You might hear stories that Ilyas never died, that he still lives, and meets al-Khidr every year.", hadith: KATHIR },
        { art: "il-notsound", text: "Ibn Kathir looked into those reports, and said they are not authentic. Many of them come from the stories of Bani Isra'il.", hadith: KATHIR },
        { art: "il-rule", text: "The Prophet ﷺ taught: when the People of the Book tell you something, don't call it true and don't call it false. Say: we believe in Allah and in what was sent down to us.", hadith: H("bukhari", 4485, "Sahih al-Bukhari 4485", "do not believe") },
        { art: "il-enough", text: "And Allah says: those are the ones Allah guided, so follow their guidance. We don't need the made-up details. We need the guidance.", ayat: ["6:90"] },
        { art: "il-sincere", text: "What we do know for sure is enough: a messenger, a people who denied, a few sincere believers, and peace upon Ilyas.", ayat: ["37:128", "37:130"] },
      ],
      game: "sort",
      lesson: { text: "A believer is careful about what he repeats. If it's from the Quran or an authentic hadith, hold on to it. If it's a story without a source, don't spread it as if it were true.", ar: "وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ", ref: "Surah al-Isra 17:36" },
    },
    {
      n: 6,
      title: "The Idols of Today",
      ar: "أفرأيت من اتخذ إلهه هواه",
      scenes: [
        { art: "il-idols", text: "Nobody near you prays to Ba'l. But idols can have new names: money, fame, followers, a football team, your own phone.", ayat: ["45:23"] },
        { art: "il-desire", text: "Allah says: have you seen the one who takes his own desires as his god?", ayat: ["45:23"] },
        { art: "il-best", text: "Ilyas's question is still the question: do you leave the Best of creators, for something that can't help you?", ayat: ["37:125"] },
        { art: "il-crowd", text: "Be the one who stays true when everyone else drifts, like the few who listened to Ilyas.", ayat: ["37:128"] },
        { art: "il-later", text: "And maybe, like him, your good name will stay after you.", ayat: ["37:129"] },
        { art: "il-endsalam", text: "Peace be upon Ilyas. He was one of Allah's believing servants.", ayat: ["37:130", "37:132"] },
      ],
      game: "order",
      lesson: { text: "Ask yourself honestly: what do I check first in the morning, think about most, and get angriest about losing? If it's anything but Allah, it's time to put Him first again.", ar: "أَتَدْعُونَ بَعْلًا وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ", ref: "Surah as-Saffat 37:125" },
    },
  ],
  ending: [
    { art: "il-endsalam", text: "A people who loved their idol, and one messenger who wouldn't stay quiet. And Allah sent peace upon him, forever.", ayat: ["37:130"] },
    { art: "il-endnext", text: "Another prophet of the Children of Isra'il is named with him in the Quran, one about whom even less is told…", ayat: ["6:86"] },
  ],
  next: { id: "alyasa", art: "nextalyasa", text: "Named only twice in the Quran, and both times among the best. This is the story of al-Yasa'…", ayat: ["38:48"] },
  play: {
    3: {
      title: "Against the crowd",
      sub: "Ilyas stood almost alone against what everyone thought was normal. What would you do?",
      rounds: [
        { q: "Everyone in your class is reading horoscopes and asking your star sign. What do you do?", options: [
          ["Politely say I don't follow them, only Allah knows the future", true, "Only Allah knows the unseen (27:65)."],
          ["Join in, it's just harmless fun", false, "Believing stars control your life is a small Ba'l of its own."],
          ["Laugh at them all loudly", false, "Ilyas called people gently, not by mocking them."],
        ] },
        { q: "Your friends say you're 'too religious' for not joining something haram. How do you react?", options: [
          ["Stay calm, stay firm, and stay friendly", true, "The sincere few weren't harsh. They just didn't move."],
          ["Give in once so they stop", false, "That's how a whole land ended up worshipping Ba'l: one step at a time."],
          ["Stop talking to them forever", false, "You can keep good manners and still say no."],
        ] },
        { q: "A popular influencer says religion is 'outdated'. Everyone shares it. What do you do?", options: [
          ["Don't share it, and learn the answer from a real scholar", true, "Follow the guidance of those Allah guided (6:90)."],
          ["Share it, everyone else is", false, "Popular doesn't mean true."],
          ["Start doubting everything", false, "Ask, learn, and ask Allah for guidance."],
        ] },
      ],
    },
  },
  sorts: {
    5: {
      title: "Known or not established?",
      sub: "Sort each statement about Ilyas: is it from the Quran, or a tale without an authentic source?",
      bins: ["From the Quran", "Not established"],
      items: [
        ["He was one of the messengers", 0], ["His people called on Ba'l", 0], ["Allah sent peace upon him", 0], ["He is named among the righteous", 0],
        ["He is still alive today", 1], ["He meets al-Khidr every year", 1], ["He rides a chariot of fire", 1], ["He guards the deserts at night", 1],
      ],
    },
  },
  order: [
    "Ilyas is sent as a messenger",
    "His people worship the idol Ba'l",
    "He asks: won't you fear Allah?",
    "His people call him a liar",
    "A sincere few believe",
    "Allah leaves his good name among later generations",
    "Peace be upon Ilyas",
  ],
};
