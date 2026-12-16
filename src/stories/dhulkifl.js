// The story of Dhul-Kifl (peace be upon him). The Quran names him twice
// (21:85-86 and 38:48) and tells nothing more, and there is no authentic
// hadith about him. So this story is short and honest: what the Quran says,
// what his name means, what the scholars said (clearly marked as theirs, not
// as the words of the Prophet ﷺ), and the lessons of patience, promises and
// self-control from authentic hadith. This file is also imported by the
// server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya: the scholars differ on whether he was a prophet");
const MUJAHID = R("Tafsir Ibn Kathir on 21:85, a report from Mujahid (an early scholar, not a hadith of the Prophet ﷺ)");

export const DHULKIFL = {
  id: "dhulkifl",
  title: "Dhul-Kifl",
  subtitle: "Among the patient",
  sources: "The Quran names Dhul-Kifl only twice (21:85-86 and 38:48). There is no authentic hadith about his life. The story of his promise is a report from the early scholar Mujahid, given in Tafsir Ibn Kathir, and is marked as such. Lessons come from Sahih al-Bukhari. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "Among the Patient",
      ar: "كل من الصابرين",
      scenes: [
        { art: "dk-patient", text: "In Surah al-Anbiya, Allah names three men together: Isma'il, Idris and Dhul-Kifl. Then He says one thing about all three of them: each was among the patient.", ayat: ["21:85"] },
        { art: "dk-mercy", text: "And We admitted them into Our mercy. They were among the righteous.", ayat: ["21:86"] },
        { art: "dk-best", text: "In Surah Sad, he is named again: remember Isma'il, al-Yasa' and Dhul-Kifl. Each of them was among the best.", ayat: ["38:48"] },
        { art: "dk-few", text: "That's all the Quran tells us about him: two short verses. But think about it. Allah chose to remember him by one quality, patience, and to call him one of the best.", ayat: ["21:85", "38:48"] },
        { art: "dk-honest", text: "There's no authentic hadith about his life. So in this story we won't make anything up. We'll tell you what is known, what the scholars said, and what we can learn.", hadith: KATHIR },
        { art: "dk-place", text: "Where he lived, and when, isn't told in the Quran or in authentic hadith. Many scholars think he was from the Children of Isra'il, after Musa. Allah knows best.", hadith: KATHIR },
      ],
    },
    {
      n: 2,
      title: "What's in a Name?",
      ar: "ذو الكفل",
      scenes: [
        { art: "dk-name", text: "Dhul-Kifl is a title, not a first name. Dhu means the one who has. And kifl can mean a share, a portion, or a pledge.", hadith: KATHIR },
        { art: "dk-portion", text: "Some scholars said: he was called Dhul-Kifl because Allah gave him a double share of reward, for the hard duty he took on.", hadith: KATHIR },
        { art: "dk-pledge", text: "Others said kifl comes from kafala: to take responsibility for something. He was the one who pledged to carry a heavy duty, and kept his word.", hadith: KATHIR },
        { art: "dk-prophet", text: "Was he a prophet? Most scholars say yes, because Allah lists him with prophets, in the middle of a surah full of prophets. Some said he was a righteous man, not a prophet. Allah knows best.", ayat: ["21:85"] },
        { art: "dk-list", text: "Either way, Allah praises him in His own words. That's an honour bigger than any title.", ayat: ["38:48"] },
        { art: "dk-not-dhulqarnayn", text: "Don't mix him up with Dhul-Qarnayn, the king who travelled east and west in Surah al-Kahf. They are two different people.", ayat: ["18:83"] },
      ],
    },
    {
      n: 3,
      title: "The Promise",
      ar: "وأوفوا بالعهد",
      scenes: [
        { art: "dk-old", text: "The early scholar Mujahid told a story about him. It isn't from the Prophet ﷺ, so we can't be sure of it. But it explains his name. It goes like this.", hadith: MUJAHID },
        { art: "dk-three", text: "An old prophet of the Children of Isra'il wanted someone to take over after him. He gathered the people and said: who will promise me three things? To fast every day, to pray every night, and to judge between people without getting angry.", hadith: MUJAHID },
        { art: "dk-stand", text: "The people went quiet. It was too much. Then one man stood up, someone the people didn't think much of. He said: I will.", hadith: MUJAHID },
        { art: "dk-promise", text: "He made the promise. Allah tells us to keep our promises, because every promise will be asked about.", ayat: ["17:34"] },
        { art: "dk-days", text: "And, the report says, he kept it. He fasted his days, stood in prayer at night, and judged between people with patience.", hadith: MUJAHID },
        { art: "dk-tafsir", text: "Remember: this is what Mujahid said, given by Ibn Kathir in his tafsir. The Prophet ﷺ taught us that for reports like this, we don't call them true or false. We take the lesson, and Allah knows best.", hadith: H("bukhari", 4485, "Sahih al-Bukhari 4485", "do not believe") },
      ],
    },
    {
      n: 4,
      title: "The Knock at Noon",
      ar: "ولا يغضب",
      scenes: [
        { art: "dk-noon", text: "The report goes on. He judged people all morning, and the only time he had to sleep was a short rest at midday.", hadith: MUJAHID },
        { art: "dk-knock", text: "One day, just as he lay down, someone knocked. An old man, saying he had been wronged and needed a judgment right now.", hadith: MUJAHID },
        { art: "dk-again", text: "Dhul-Kifl got up, listened, and said kindly: come back in the evening when I sit to judge. The old man didn't come. The next day, at noon, the knock came again.", hadith: MUJAHID },
        { art: "dk-calm", text: "Day after day, his rest was broken. Anyone would snap. But he didn't get angry, not once. He kept his promise.", hadith: MUJAHID },
        { art: "dk-locked", text: "Then he told his servant to keep the door shut. And yet the old man was suddenly inside the house, though the door was still locked.", hadith: MUJAHID },
        { art: "dk-iblis", text: "Dhul-Kifl knew then: this was Iblis, trying everything to make him lose his temper and break his word. And he had failed. That, says the report, is why he was called Dhul-Kifl: the one who kept his pledge.", hadith: MUJAHID },
      ],
      game: "choice",
      lesson: { text: "Anger is one of Shaytan's favourite doors. When someone pushes you on purpose, the win is staying calm. The strong one isn't the one who knocks others down, it's the one who controls himself when angry.", ar: "وَالْكَاظِمِينَ الْغَيْظَ", ref: "Surah Aal 'Imran 3:134" },
    },
    {
      n: 5,
      title: "Strength That Lasts",
      ar: "والكاظمين الغيظ",
      scenes: [
        { art: "dk-strong", text: "The Prophet ﷺ said: the strong one isn't the one who beats people in wrestling. The strong one is the one who controls himself when he's angry.", hadith: H("bukhari", 6114, "Sahih al-Bukhari 6114", "controls himself") },
        { art: "dk-dontanger", text: "A man asked the Prophet ﷺ: advise me. He said: don't get angry. The man asked again and again, and every time he said: don't get angry.", hadith: H("bukhari", 6116, "Sahih al-Bukhari 6116", "angry") },
        { art: "dk-word", text: "And keeping your word is part of faith. The Prophet ﷺ said there are three signs of a hypocrite: when he speaks he lies, when he promises he breaks it, and when he's trusted he betrays.", hadith: H("bukhari", 33, "Sahih al-Bukhari 33", "promises") },
        { art: "dk-hypo", text: "So a believer is the opposite: truthful, keeps promises, and can be trusted. Just like Dhul-Kifl's name.", hadith: H("bukhari", 33, "Sahih al-Bukhari 33", "promises") },
        { art: "dk-gift", text: "And the Prophet ﷺ said: whoever tries to be patient, Allah will make him patient. And no one is given a gift better and wider than patience.", hadith: H("bukhari", 1469, "Sahih al-Bukhari 1469", "patience") },
        { art: "dk-everyday", text: "Allah says: the patient will be given their reward without measure. Patience with people, with tiredness, with promises you made: it all counts.", ayat: ["39:10"] },
      ],
      game: "steady",
      lesson: { text: "Patience isn't sitting and doing nothing. It's keeping going when it's hard: keeping a promise when you're tired, staying kind when someone's annoying. Allah gives the patient their reward without counting.", ar: "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ", ref: "Surah az-Zumar 39:10" },
    },
    {
      n: 6,
      title: "Among the Best",
      ar: "وكل من الأخيار",
      scenes: [
        { art: "dk-patient", text: "So what do we really know about Dhul-Kifl? Allah named him with Isma'il and Idris, and said: each was among the patient.", ayat: ["21:85"] },
        { art: "dk-best", text: "Allah named him with Isma'il and al-Yasa', and said: each was among the best.", ayat: ["38:48"] },
        { art: "dk-mercy", text: "And Allah admitted them into His mercy, because they were righteous. That's the end every one of us is hoping for.", ayat: ["21:86"] },
        { art: "dk-honest", text: "We don't know his face, his town, or his years. And that's fine. Allah tells us what we need, and the rest He keeps.", hadith: KATHIR },
        { art: "dk-promise", text: "But we do know what made him great: patience, and keeping his word. Those are things anyone can do, starting today.", ayat: ["17:34"] },
        { art: "dk-everyday", text: "Seek help through patience and prayer. Allah is with the patient.", ayat: ["2:153"] },
      ],
      game: "order",
      lesson: { text: "You don't need to be famous to be among the best in Allah's sight. Dhul-Kifl is remembered for two quiet things: patience and keeping his word.", ar: "وَكُلٌّ مِّنَ الْأَخْيَارِ", ref: "Surah Sad 38:48" },
    },
  ],
  ending: [
    { art: "dk-endpatient", text: "Two verses, one title, and a whole life of patience behind them. Allah admitted him into His mercy.", ayat: ["21:86"] },
    { art: "dk-endunknown", text: "Be like Dhul-Kifl: keep your promises, swallow your anger, and stay patient, even when nobody is watching.", ayat: ["38:48"] },
    { art: "dk-endnext", text: "Generations after Musa, the Children of Isra'il had lost their homes and their strength. They came to their prophet and begged: give us a king, and we will fight…", ayat: ["2:246"] },
  ],
  next: { id: "dawud", art: "nextdawud", text: "A river in the heat, a giant called Jalut, and a young man with a sling. Iron soft in his hands, and mountains that praised Allah with him. This is the story of Dawud…", ayat: ["2:251"] },
  play: {
    4: {
      title: "Keep your cool",
      sub: "Iblis tried to make Dhul-Kifl angry. What would you do?",
      rounds: [
        { q: "Your little brother keeps waking you up on purpose, right after you finally fell asleep. What do you do?", options: [
          ["Stay calm and tell him kindly to let you rest", true, "That's the Dhul-Kifl way: patience even when it's on purpose."],
          ["Shout at him so he never does it again", false, "The strong one controls himself when angry (Bukhari 6114)."],
          ["Get him back tomorrow when he's asleep", false, "Revenge keeps the fire going. Patience puts it out."],
        ] },
        { q: "Someone comments something rude on your post to get a reaction. What's best?", options: [
          ["Don't take the bait. Reply politely or not at all", true, "Allah praises those who swallow their anger and pardon people (3:134)."],
          ["Write something even ruder back", false, "That's exactly what they wanted."],
          ["Screenshot it and mock them everywhere", false, "Two wrongs still don't make a right."],
        ] },
        { q: "You promised to help a friend move house on Saturday. Then you get invited somewhere fun. What do you do?", options: [
          ["Keep my promise and help my friend", true, "Breaking promises is a sign of a hypocrite (Bukhari 33)."],
          ["Just don't reply to their messages", false, "Ghosting is still breaking your word."],
          ["Say I'm ill so I can go out", false, "That's a lie on top of a broken promise."],
        ] },
      ],
    },
  },
  order: [
    "Allah names Dhul-Kifl among the patient (21:85)",
    "He is named among the best (38:48)",
    "Scholars explain his name: the one with the pledge",
    "In Mujahid's report, he promises to fast, pray and judge calmly",
    "A visitor knocks at noon, day after day",
    "He never loses his temper",
    "Allah admits him into His mercy",
  ],
};
