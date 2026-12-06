// The story of Prophet Ayyub (peace be upon him), the prophet of patience.
// The Quran tells his story briefly (21:83-84, 38:41-44), and one authentic
// hadith in Sahih al-Bukhari adds the golden locusts. A longer report from Anas
// (Sahih Ibn Hibban, graded sahih by al-Albani) tells of his eighteen years of
// illness, his two friends, his wife and his healing. What comes only from the
// People of the Book (his great wealth and how he lost it) is said to be from
// them, as the Prophet ﷺ taught. This file is also imported by the server to
// mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya, from the People of the Book");
const ANAS = R("Sahih Ibn Hibban 2898, from Anas · graded sahih by al-Albani");

export const AYYUB = {
  id: "ayyub",
  title: "Ayyub",
  subtitle: "The patience of Ayyub",
  sources: "Told from the Quran (21:83-84, 38:41-44), Sahih al-Bukhari, Jami' at-Tirmidhi and a report from Anas in Sahih Ibn Hibban, graded sahih by al-Albani. His wealth and how he lost it come from the People of the Book, as Ibn Kathir records them, and are marked as such. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "A Grateful Servant",
      ar: "إنا وجدناه صابرا",
      scenes: [
        { art: "ay-line", text: "Ayyub was a prophet from the family of Ibrahim. Allah names him alongside Dawud, Sulayman, Yusuf, Musa and Harun, and says: this is how We reward those who do good.", ayat: ["6:84"] },
        { art: "ay-revealed", text: "Allah sent revelation to him, as He did to Nuh, Ibrahim, Isma'il, Ishaq, Ya'qub and 'Isa.", ayat: ["4:163"] },
        { art: "ay-honest", text: "The Quran tells Ayyub's story in only a few ayat. Many longer tales about him come from the People of the Book. The Prophet ﷺ taught us: don't believe them and don't deny them.", hadith: H("bukhari", 4485, "Sahih al-Bukhari 4485", "believe") },
        { art: "ay-rich", text: "They say that Ayyub was very rich: fields of grain, herds of camels, cattle and sheep, and many sons and daughters. Allah knows best.", hadith: KATHIR },
        { art: "ay-generous", text: "And they say that he was generous with all of it: feeding the poor, caring for orphans and widows, and thanking Allah day and night. Allah knows best.", hadith: KATHIR },
        { art: "ay-test", text: "Allah says: We will surely test you with some fear and hunger, and loss of wealth, lives and crops. But give good news to the patient.", ayat: ["2:155"] },
      ],
      quiz: [
        ["Which prophet's family was Ayyub from?", ["Ibrahim's", "Nuh's only", "Musa's", "Adam's only"], 0],
        ["Where do the long tales about Ayyub's wealth come from?", ["The People of the Book", "The Quran", "Sahih al-Bukhari", "Nobody knows"], 0],
        ["Who does Allah say to give good news to, when tested?", ["The patient", "The rich", "The strong", "The famous"], 0],
      ],
    },
    {
      n: 2,
      title: "Everything Taken",
      ar: "إنا لله وإنا إليه راجعون",
      scenes: [
        { art: "ay-wealth", text: "Then the test began. The People of the Book say his herds were lost, and his fields destroyed, until nothing was left. Allah knows best.", hadith: KATHIR },
        { art: "ay-children", text: "Then they say a house fell in on his children, and they died together. The Quran tells us Allah later gave his family back to him, so we know he lost them.", ayat: ["21:84"] },
        { art: "ay-return", text: "Allah teaches what the patient say when disaster hits: we belong to Allah, and to Him we will return.", ayat: ["2:156"] },
        { art: "ay-tested", text: "Do people think they'll be left alone just for saying 'we believe', without being tested? Allah tested those before them too.", ayat: ["29:2", "29:3"] },
        { art: "ay-most", text: "The Prophet ﷺ was asked: who are tested the hardest? He said: the prophets, then the next best, and the next. A person is tested according to his faith.", hadith: H("tirmidhi", 2398, "Jami' at-Tirmidhi 2398 · hasan sahih", "prophets") },
        { art: "ay-thorn", text: "And he said: no tiredness, illness, worry, sadness, harm or grief hits a Muslim, not even the prick of a thorn, except that Allah wipes away some of his sins for it.", hadith: H("bukhari", 5641, "Sahih al-Bukhari 5641", "thorn") },
      ],
      game: "sort",
      lesson: { text: "Being tested doesn't mean Allah hates you. The prophets, the people Allah loves most, were tested the hardest. Every hardship can wipe away sins and raise you up.", ar: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", ref: "Surah al-Baqarah 2:156" },
      quiz: [
        ["What do the patient say when disaster hits?", ["We belong to Allah, and to Him we return", "Why me?", "It's not fair", "Nothing"], 0],
        ["Who are tested the hardest, in the hadith?", ["The prophets", "The rich", "Bad people", "Children"], 0],
        ["What happens even when a thorn pricks a Muslim?", ["Allah wipes away some sins", "Nothing", "He becomes weak", "He must give charity"], 0],
      ],
    },
    {
      n: 3,
      title: "Eighteen Years",
      ar: "مسني الشيطان بنصب وعذاب",
      scenes: [
        { art: "ay-ill", text: "Then illness struck his body, and wouldn't leave. Ayyub would later say: Shaytan has touched me with exhaustion and pain.", ayat: ["38:41"] },
        { art: "ay-years", text: "Anas reports that the Prophet ﷺ said: Ayyub, the prophet of Allah, stayed in his trial for eighteen years.", hadith: ANAS },
        { art: "ay-alone", text: "Everyone left him, near and far, except two men who had been among his closest friends. They came to visit him morning and evening.", hadith: ANAS },
        { art: "ay-wife", text: "And his wife stayed. When he went out, she would take his hand and lead him home again, year after year.", hadith: ANAS },
        { art: "ay-work", text: "The historians say that when everything was gone, she worked for other people to buy bread for him. Allah knows best.", hadith: KATHIR },
        { art: "ay-silent", text: "Through all of it, Ayyub never complained about Allah to anyone. Allah Himself says: We found him patient.", ayat: ["38:44"] },
        { art: "ay-amazing", text: "The Prophet ﷺ said: how amazing is the affair of the believer! It is all good. If good comes to him, he is thankful. If hardship comes, he is patient. Both are good for him.", hadith: R("Sahih Muslim 2999") },
      ],
      game: "steady",
      lesson: { text: "Ayyub held on for eighteen years. Patience isn't one big moment, it's choosing again every day not to give up on Allah. And his wife's loyalty was patience too.", ar: "إِنَّا وَجَدْنَاهُ صَابِرًا", ref: "Surah Sad 38:44" },
      quiz: [
        ["How long did Ayyub's trial last, in the report from Anas?", ["Eighteen years", "One week", "A hundred years", "One month"], 0],
        ["Who stayed with Ayyub when others left?", ["His wife and two friends", "Nobody", "His whole town", "A king"], 0],
        ["What does Allah say about Ayyub?", ["We found him patient", "He gave up", "He complained", "He was rich"], 0],
      ],
    },
    {
      n: 4,
      title: "Two Friends",
      ar: "لا أدري ما تقولان",
      scenes: [
        { art: "ay-friends", text: "One day, on the way to visit him, one of the two friends said to the other: by Allah, Ayyub must have committed a sin that nobody in the world has ever committed.", hadith: ANAS },
        { art: "ay-why", text: "Why do you say that? asked the other. He said: for eighteen years Allah hasn't had mercy on him and cured him.", hadith: ANAS },
        { art: "ay-told", text: "That evening, the second friend couldn't keep it in. He told Ayyub what had been said.", hadith: ANAS },
        { art: "ay-reply", text: "Ayyub said: I don't know what you mean. But Allah knows that I used to pass by two men arguing, swearing by Allah, and I would go home and make up for them, so that Allah's name would only be spoken in truth.", hadith: ANAS },
        { art: "ay-judge", text: "His friend thought illness meant punishment. But the Prophet ﷺ himself, the most beloved to Allah, lost his children, his wife and his uncle, and was hurt and driven from his home.", ayat: ["9:40"] },
        { art: "ay-unseen", text: "Only Allah knows why a person is tested. It can be to raise them, to clean them of sins, or to show their patience. It's never our place to guess.", ayat: ["2:216"] },
      ],
      game: "choice",
      lesson: { text: "When someone is going through something hard, don't ask 'what did they do to deserve this?' Ask 'how can I help?' Ayyub's friend got it wrong. Don't repeat it.", ar: "وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ", ref: "Surah al-Baqarah 2:216" },
      quiz: [
        ["What did one friend wrongly think about Ayyub?", ["He must have sinned terribly", "He was faking", "He was rich", "He was asleep"], 0],
        ["What did Ayyub used to do when he heard men misuse Allah's name?", ["Make up for them at home", "Join in", "Laugh", "Report them"], 0],
        ["Does a hard test mean Allah is angry with someone?", ["No, only Allah knows why", "Yes, always", "Only for kings", "Only after 10 years"], 0],
      ],
    },
    {
      n: 5,
      title: "\"Harm Has Touched Me\"",
      ar: "أني مسني الضر",
      scenes: [
        { art: "ay-call", text: "Then Ayyub called out to his Lord: harm has touched me, and You are the most merciful of all who show mercy.", ayat: ["21:83"] },
        { art: "ay-manners", text: "Look at how he asked. He didn't demand. He didn't say 'why me?' He just told Allah his need, and praised His mercy.", ayat: ["21:83"] },
        { art: "ay-shaytan", text: "In another ayah he said: Shaytan has touched me with exhaustion and pain. He blamed the harm on Shaytan, and never on Allah, out of respect for his Lord.", ayat: ["38:41"] },
        { art: "ay-patient-dua", text: "The Prophet ﷺ said: the du'a of any of you is answered, as long as he isn't impatient and says: I prayed, and I wasn't answered.", hadith: H("bukhari", 6340, "Sahih al-Bukhari 6340", "invocation") },
        { art: "ay-sky", text: "Eighteen years he had waited, and he never stopped asking. And now, the answer was coming.", ayat: ["21:84"] },
      ],
      game: "words",
      lesson: { text: "The best du'a is humble: tell Allah how you feel, and remind yourself how merciful He is. Then keep asking, and never say 'it didn't work'.", ar: "أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ", ref: "Surah al-Anbiya 21:83" },
      quiz: [
        ["How did Ayyub describe Allah in his du'a?", ["The most merciful of all who show mercy", "The one who hurt me", "Far away", "Angry"], 0],
        ["Who did Ayyub blame for his harm?", ["Shaytan, never Allah", "Allah", "His wife", "His friends"], 0],
        ["When is a du'a not answered, in the hadith?", ["When you give up saying 'I wasn't answered'", "When it's short", "When it's in English", "At night"], 0],
      ],
    },
    {
      n: 6,
      title: "Strike With Your Foot",
      ar: "اركض برجلك",
      scenes: [
        { art: "ay-late", text: "One day, his wife was late to come and lead him home.", hadith: ANAS },
        { art: "ay-strike", text: "And Allah revealed to Ayyub: strike the ground with your foot!", ayat: ["38:42"] },
        { art: "ay-spring", text: "Water burst out of the ground. Allah said: here is a cool spring to wash in, and to drink.", ayat: ["38:42"] },
        { art: "ay-healed", text: "He washed, and he drank, and the illness of eighteen years was gone. He stood up stronger and better looking than he had ever been.", hadith: ANAS },
        { art: "ay-stranger", text: "His wife came looking for him and didn't know him. She said: may Allah bless you, have you seen the prophet of Allah, the sick one? By Allah, when he was well, nobody looked more like him than you.", hadith: ANAS },
        { art: "ay-iamhe", text: "He said: I am him.", hadith: ANAS },
      ],
      game: "choice",
      lesson: { text: "Allah's help can come in one moment, from where you'd never expect: a stamp of the foot, and a spring. Keep your hope alive. Relief is closer than you think.", ar: "ارْكُضْ بِرِجْلِكَ", ref: "Surah Sad 38:42" },
      quiz: [
        ["What did Allah tell Ayyub to do?", ["Strike the ground with his foot", "Climb a mountain", "Leave his town", "Build a house"], 0],
        ["What came out of the ground?", ["A cool spring", "Gold", "Fire", "A tree"], 0],
        ["Why didn't his wife recognise him?", ["He was healed and looked better than ever", "He wore a mask", "It was dark", "He had moved away"], 0],
      ],
    },
    {
      n: 7,
      title: "Rain of Gold",
      ar: "رحمة منا",
      scenes: [
        { art: "ay-family", text: "Allah says: We answered him, removed his harm, and gave him back his family, and the like of them along with them, as a mercy from Us.", ayat: ["21:84"] },
        { art: "ay-double", text: "And in Surah Sad: We gave him his family, and as many again with them, as a mercy from Us, and a reminder for people of understanding.", ayat: ["38:43"] },
        { art: "ay-floors", text: "In Anas's report, Ayyub had two threshing floors, one for wheat and one for barley. Allah sent two clouds, and one rained gold onto the wheat floor until it overflowed.", hadith: ANAS },
        { art: "ay-locusts", text: "The Prophet ﷺ said: while Ayyub was bathing, a swarm of golden locusts fell on him, and he began gathering them into his garment.", hadith: H("bukhari", 3391, "Sahih al-Bukhari 3391", "locusts") },
        { art: "ay-enough", text: "His Lord called him: O Ayyub, haven't I made you rich enough not to need what you see?", hadith: H("bukhari", 3391, "Sahih al-Bukhari 3391", "locusts") },
        { art: "ay-blessing", text: "He said: yes, my Lord, by Your might! But I can never have enough of Your blessing.", hadith: H("bukhari", 3391, "Sahih al-Bukhari 3391", "locusts") },
      ],
      game: "locusts",
      lesson: { text: "Ayyub was patient when he had nothing, and grateful when he had everything. Hardship and ease are both tests. Patience for one, thankfulness for the other.", ar: "لَا غِنَى بِي عَنْ بَرَكَتِكَ", ref: "Sahih al-Bukhari 3391" },
      quiz: [
        ["What did Allah give back to Ayyub?", ["His family, and as many again", "Nothing", "Only his house", "Only his health"], 0],
        ["What fell on Ayyub while he was bathing?", ["Golden locusts", "Rain", "Snow", "Leaves"], 0],
        ["Why did Ayyub gather them?", ["He could never have enough of Allah's blessing", "He was greedy", "He was poor", "To sell them"], 0],
      ],
    },
    {
      n: 8,
      title: "Keeping the Oath",
      ar: "وخذ بيدك ضغثا",
      scenes: [
        { art: "ay-oath", text: "During his illness, Ayyub had sworn to strike his wife as a punishment. The scholars of tafsir give different reasons for why he was upset with her. Allah knows best.", ayat: ["38:44"] },
        { art: "ay-loyal", text: "But she was the one who had stayed when everyone else left. How could he keep his oath, without hurting her?", ayat: ["38:44"] },
        { art: "ay-bundle", text: "Allah gave him a way out: take a bundle of thin stalks in your hand, strike with it once, and don't break your oath.", ayat: ["38:44"] },
        { art: "ay-mercy", text: "The oath was kept, and she wasn't hurt. A mercy for a loyal wife, and a lesson in how seriously a believer takes his word.", ayat: ["5:89"] },
        { art: "ay-excellent", text: "Then Allah praised him: We found him patient. What an excellent servant! He always turned back to Us.", ayat: ["38:44"] },
      ],
      game: "choice",
      lesson: { text: "Keep your word, even when it's hard. And notice who stays with you in hard times. Ayyub's wife stood by him for eighteen years, and Allah honoured her for it.", ar: "نِّعْمَ الْعَبْدُ إِنَّهُ أَوَّابٌ", ref: "Surah Sad 38:44" },
      quiz: [
        ["How did Allah let Ayyub keep his oath?", ["Strike once with a bundle of thin stalks", "Break the oath", "Strike 100 times", "Forget it"], 0],
        ["What did Allah call Ayyub?", ["An excellent servant who always turned back to Him", "A king", "A rich man", "A warrior"], 0],
        ["What does this teach about promises?", ["Take your word seriously", "Promises don't matter", "Only big promises count", "Never promise anything"], 0],
      ],
    },
    {
      n: 9,
      title: "A Reminder for the Worshippers",
      ar: "وذكرى للعابدين",
      scenes: [
        { art: "ay-reminder", text: "Allah says Ayyub's story is a mercy from Him, and a reminder for all who worship Him.", ayat: ["21:84"] },
        { art: "ay-byword", text: "For thousands of years since, when people want to describe someone who is truly patient, they say: the patience of Ayyub.", ayat: ["38:44"] },
        { art: "ay-gift", text: "The Prophet ﷺ said: whoever tries to be patient, Allah makes him patient. And nobody is given a gift better or greater than patience.", hadith: H("bukhari", 1469, "Sahih al-Bukhari 1469", "patience") },
        { art: "ay-ease", text: "And Allah promises, twice: with hardship comes ease. With hardship comes ease.", ayat: ["94:5", "94:6"] },
        { art: "ay-old", text: "Ayyub lived on, healed, with his family around him, worshipping his Lord and thanking Him, until Allah took him back. Allah knows best how long.", hadith: KATHIR },
      ],
      game: "order",
      quiz: [
        ["What is Ayyub's story, according to Allah?", ["A mercy and a reminder for worshippers", "Just a legend", "A sad tale", "A warning only"], 0],
        ["What is the best gift a person can be given, in the hadith?", ["Patience", "Gold", "Fame", "Strength"], 0],
        ["What comes with hardship, in Surah ash-Sharh?", ["Ease", "More hardship", "Nothing", "Anger"], 0],
      ],
    },
  ],
  ending: [
    { art: "ay-endpatience", text: "Wealth, children, health, friends. Ayyub lost them all, and for eighteen years he never turned his back on his Lord.", ayat: ["38:44"] },
    { art: "ay-endgrateful", text: "And when it all came back, twice over, he was just as humble: I can never have enough of Your blessing. Patience in hardship, gratitude in ease.", hadith: H("bukhari", 3391, "Sahih al-Bukhari 3391", "locusts") },
    { art: "ay-endnext", text: "Next, we travel to the land of Madyan, where traders cheated with their scales, and a prophet called them back to fairness…", ayat: ["7:85"] },
  ],
  next: { id: "shuayb", art: "nextshuayb", text: "A rich trading town on the desert road, where people cheated with false weights. A prophet who stood up for honesty. This is the story of Shu'ayb…", ayat: ["11:84"] },
  sorts: {
    2: {
      title: "Patience or panic?",
      sub: "Ayyub lost everything and stayed patient. Sort each reaction.",
      bins: ["Patience", "Panic"],
      items: [
        ["\"Inna lillahi wa inna ilayhi raji'un\"", 0], ["\"This will wipe away my sins, in sha Allah\"", 0], ["Making du'a and asking for help", 0], ["Crying, but still trusting Allah", 0],
        ["\"Allah doesn't care about me\"", 1], ["Smashing things in anger", 1], ["\"I'm done with praying\"", 1], ["Blaming everyone around you", 1],
      ],
    },
  },
  play: {
    4: {
      title: "Be a better friend",
      sub: "Ayyub's friend thought his illness was a punishment. What would you do?",
      rounds: [
        { q: "A classmate's family is going through a hard time. Someone says 'they must have done something bad'. What do you say?", options: [
          ["Only Allah knows why. Let's see how we can help", true, "That's what Ayyub's friend should have said. Help, don't judge."],
          ["Yeah, probably", false, "The prophets were tested hardest of all. Hardship isn't proof of sin."],
          ["Spread it around", false, "Gossiping about someone's pain makes it heavier."],
        ] },
        { q: "Your friend has been ill for weeks and everyone has stopped visiting. What do you do?", options: [
          ["Keep visiting or messaging, like the two friends who didn't leave Ayyub", true, "Visiting the sick is a sunnah, and staying loyal is rare and precious."],
          ["Stop too, it's awkward", false, "Ayyub was left by almost everyone. Don't be one of them."],
          ["Wait until they're better", false, "People need friends most when they're struggling."],
        ] },
        { q: "You heard something hurtful someone said about your friend. Should you tell them?", options: [
          ["No, it would only hurt them more", true, "The friend told Ayyub what was said, and it added to his pain."],
          ["Yes, word for word", false, "Passing on hurtful words isn't honesty, it's more harm."],
          ["Tell everyone instead", false, "That's backbiting, which spreads the hurt further."],
        ] },
      ],
    },
    5: {
      title: "Ayyub's du'a",
      sub: "Build the du'a Ayyub made after eighteen years (21:83). Tap the Arabic words in order.",
      words: [["أَنِّي", "Indeed"], ["مَسَّنِيَ", "has touched me"], ["الضُّرُّ", "harm"], ["وَأَنتَ", "and You are"], ["أَرْحَمُ", "the most merciful"], ["الرَّاحِمِينَ", "of all who show mercy"]],
      say: "Anni massaniyad-durru wa anta arhamur-rahimin.",
      meaning: "“Harm has touched me, and You are the most merciful of all who show mercy.” Say it when something hurts.",
    },
    6: {
      title: "Relief is closer than you think",
      sub: "Ayyub waited eighteen years, then relief came in a moment. What would you do?",
      rounds: [
        { q: "You've been making du'a for something for months, and nothing has changed. What now?", options: [
          ["Keep asking. Allah answers in the best way and at the best time", true, "Ayyub asked for eighteen years. The answer came in one moment."],
          ["Stop, it doesn't work", false, "The Prophet ﷺ warned: don't say 'I prayed and wasn't answered' (Bukhari 6340)."],
          ["Get angry with Allah", false, "Ayyub never blamed Allah, not once."],
        ] },
        { q: "A friend says 'it's been so long, nothing will ever get better'. What do you tell them?", options: [
          ["Remember Ayyub: eighteen years, then a spring burst from the ground", true, "Hope in Allah's mercy is part of faith."],
          ["You're probably right", false, "Only those without faith lose hope in Allah's mercy (12:87)."],
          ["Just forget about it", false, "Better to keep hoping and keep making du'a."],
        ] },
        { q: "Things finally get better after a hard time. What's the first thing to do?", options: [
          ["Thank Allah, and stay humble", true, "Ayyub stayed humble even with gold falling on him."],
          ["Forget all about Allah now", false, "That's the opposite of Ayyub. Gratitude is how we keep blessings."],
          ["Brag about it", false, "Ayyub said: I can never have enough of Your blessing. Humble, not proud."],
        ] },
      ],
    },
    8: {
      title: "Keep your word",
      sub: "Ayyub took his oath seriously. What would you do?",
      rounds: [
        { q: "You promised to help a friend move house on Saturday. Now there's a better offer. What do you do?", options: [
          ["Keep your promise", true, "A believer's word means something. Ayyub kept his oath even after Allah made it easy."],
          ["Cancel with a made-up excuse", false, "Breaking a promise with a lie is two wrongs."],
          ["Just don't turn up", false, "Breaking promises is one of the signs of a hypocrite (Bukhari 33)."],
        ] },
        { q: "You said something in anger you now regret promising. What's the right way?", options: [
          ["Ask a scholar, and fix it the way Islam teaches", true, "Allah gave Ayyub a way out. Islam has rules for oaths (5:89)."],
          ["Just ignore it", false, "Oaths in Allah's name are serious."],
          ["Do the harmful thing anyway", false, "Allah didn't want Ayyub's loyal wife hurt, and found a merciful way."],
        ] },
        { q: "Someone stuck by you through a hard time. How do you treat them after?", options: [
          ["Thank them and honour them", true, "Ayyub's wife stayed for eighteen years. Allah made sure she wasn't hurt."],
          ["Forget about them now you're fine", false, "Loyalty deserves loyalty back."],
          ["Expect them to keep doing it", false, "Never take the people who stay for granted."],
        ] },
      ],
    },
  },
  order: [
    "Ayyub is blessed with wealth and family",
    "He loses his wealth and his children",
    "Illness strikes him for eighteen years",
    "A friend says he must have sinned",
    "He calls: harm has touched me",
    "He strikes the ground and a spring bursts out",
    "His family is given back, and as many again",
    "Golden locusts fall, and he gathers Allah's blessing",
  ],
};
