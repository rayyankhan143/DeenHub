// The story of Prophet Idris (peace be upon him).
// Very little is known about Idris for certain. The Quran names him twice
// (19:56–58 and 21:85–86) and authentic hadith tell us the Prophet ﷺ met him
// in the fourth heaven. That is all. So this story does not invent events:
// it stays with what Allah said about him, explains each of those words with
// other ayat and authentic hadith, and says openly which popular tales are
// not established (as Ibn Kathir does).
// This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
// A report that isn't in the free hadith collection: only its reference is shown.
const R = (ref) => ({ book: null, ref });

export const IDRIS = {
  id: "idris",
  title: "Idris",
  subtitle: "A man of truth, raised to a high station",
  sources: "Very little is known about Idris for certain, so this story stays with the Quran and authentic hadith, and says clearly which popular tales are not established.",
  chapters: [
    {
      n: 1,
      title: "After Adam",
      ar: "بعد آدم",
      scenes: [
        { art: "generations", text: "Adam passed away, and his children became families, and the families became peoples, spreading out across the earth.", ayat: [] },
        { art: "onecommunity", text: "At first, mankind was one community, all upon the worship of Allah alone. Then they differed, and Allah sent prophets to bring good news and to warn.", ayat: ["2:213"] },
        { art: "centuries", text: "A man asked the Prophet ﷺ how long there was between Adam and Nuh. He answered: ten centuries.", hadith: R("Sahih Ibn Hibban and al-Mustadrak of al-Hakim, from Abu Umamah · graded sahih") },
        { art: "lamp", text: "Through those long centuries, the light Adam had taught was carried from parents to children, like a lamp passed from hand to hand.", ayat: [] },
        { art: "book", text: "Somewhere in that long age lived a prophet whom Allah honours by name in the Quran: Idris.", ayat: ["19:56"] },
        { art: "when", text: "Exactly when he lived, the Quran does not say. Many scholars, among them Ibn Ishaq and Ibn Kathir, held that he came before Nuh. Imam al-Bukhari wrote: it is said that he was the grandfather of Nuh's father. Allah knows best.", hadith: R("Sahih al-Bukhari, Book of the Prophets, chapter on Idris (heading)") },
      ],
      quiz: [
        ["How was mankind at first?", ["Divided into many religions", "One community, worshipping Allah alone", "Without any prophets ever", "Living only in one city"], 1],
        ["What did the Prophet ﷺ say was between Adam and Nuh?", ["Ten centuries", "One year", "Ten days", "Nothing"], 0],
        ["Does the Quran tell us exactly when Idris lived?", ["Yes, the exact year", "No, and scholars said Allah knows best", "Yes, after 'Isa", "Yes, in the time of Musa"], 1],
      ],
    },
    {
      n: 2,
      title: "Named in the Book",
      ar: "واذكر في الكتاب",
      scenes: [
        { art: "scroll", text: "Allah tells His Prophet ﷺ: And mention in the Book, Idris. He was a man of truth, and a prophet.", ayat: ["19:56"] },
        { art: "twoplaces", text: "Idris is named in the Quran only twice: here in Surah Maryam, and again in Surah al-Anbiya, with Isma'il and Dhul-Kifl.", ayat: ["21:85"] },
        { art: "company", text: "In Surah Maryam he is named in a line of honoured prophets: Zakariyya, Yahya, 'Isa, Ibrahim, Musa, Harun and Isma'il, and then Idris.", ayat: [] },
        { art: "silence", text: "The Quran does not tell us the name of his people, the land he lived in, or the events of his life. What Allah chose to tell us is what we need.", ayat: [] },
        { art: "honest", text: "So in this story we will not fill the gaps with guesses. We will stay with what Allah said about him and what the Prophet ﷺ told us, and learn from every word.", ayat: [] },
      ],
      quiz: [
        ["How many times is Idris named in the Quran?", ["Once", "Twice", "Ten times", "He is not named"], 1],
        ["In which two surahs is Idris named?", ["Al-Baqarah and Yusuf", "Maryam and al-Anbiya", "Al-Fatihah and Ya-Sin", "Hud and Nuh"], 1],
        ["What do we do when the Quran is silent about details?", ["Make up a good story", "Stay with what is authentic and say Allah knows best", "Copy any old book", "Guess"], 1],
      ],
    },
    {
      n: 3,
      title: "A Man of Truth",
      ar: "صدّيقًا",
      scenes: [
        { art: "siddiq", text: "Allah called Idris a siddiq: someone completely truthful. True in his words, true in his faith, and true in what he did.", ayat: [] },
        { art: "path", text: "The Prophet ﷺ taught that truthfulness leads to righteousness, and righteousness leads to Paradise. A person keeps telling the truth until he becomes truthful.", hadith: H("bukhari", 6094, "Sahih al-Bukhari 6094", "truth") },
        { art: "withtruthful", text: "Allah tells the believers: fear Allah, and be with those who are truthful.", ayat: ["9:119"] },
        { art: "blessed", text: "The truthful are in high company. Whoever obeys Allah and His Messenger will be with those He has blessed: the prophets, the truthful, the martyrs and the righteous.", ayat: ["4:69"] },
        { art: "dayoftruth", text: "On the Day of Judgment, Allah will say: this is the Day when the truthful will benefit from their truthfulness.", ayat: ["5:119"] },
      ],
      game: "sort",
      lesson: {"text": "Allah called Idris a siddiq, a man of truth. The Prophet ﷺ said truthfulness leads to goodness, and goodness leads to Paradise.", "ref": "Surah Maryam 19:56 · Sahih al-Bukhari 6094"},
      quiz: [
        ["What does siddiq mean?", ["A king", "Someone completely truthful", "A traveller", "A builder"], 1],
        ["Where does truthfulness lead, as the Prophet ﷺ taught?", ["To righteousness, then Paradise", "To wealth", "To fame", "Nowhere"], 0],
        ["Who are the truthful in company with, in Surah an-Nisa?", ["The prophets, the martyrs and the righteous", "Kings", "No one", "The angels only"], 0],
      ],
    },
    {
      n: 4,
      title: "Among the Patient",
      ar: "من الصابرين",
      scenes: [
        { art: "patient", text: "Allah also tells us that Idris was patient. He names him with Isma'il and Dhul-Kifl: all of them were among the patient.", ayat: ["21:85"] },
        { art: "steady", text: "Patience means holding firm: keeping up the worship of Allah, keeping away from what He forbids, and accepting what He decrees without complaint against Him.", ayat: [] },
        { art: "withpatient", text: "Seek help through patience and prayer, Allah says. Truly, Allah is with the patient.", ayat: ["2:153"] },
        { art: "tested", text: "Allah tests people with some fear and hunger, and loss of wealth, lives and crops. And He says: give good news to the patient.", ayat: ["2:155"] },
        { art: "return", text: "The patient are those who, when hardship strikes them, say: we belong to Allah, and to Him we will return.", ayat: ["2:156"] },
        { art: "measure", text: "And the patient will be given their reward without measure.", ayat: ["39:10"] },
      ],
      game: "steady",
      lesson: {"text": "Idris was among the patient. Patience is holding on to what is right when it is hard, and Allah is with those who do it.", "ar": "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", "ref": "Surah al-Anbiya 21:85 · Surah al-Baqarah 2:153"},
      quiz: [
        ["Who is named with Idris among the patient?", ["Isma'il and Dhul-Kifl", "Fir'awn and Haman", "Qarun", "No one"], 0],
        ["Allah is with…", ["The patient", "The proud", "The wealthy", "The loud"], 0],
        ["What do the patient say when hardship strikes?", ["It's not fair", "We belong to Allah, and to Him we will return", "Nothing", "Why me?"], 1],
      ],
    },
    {
      n: 5,
      title: "Into His Mercy",
      ar: "في رحمتنا",
      scenes: [
        { art: "mercy", text: "Allah says of Idris and those named with him: We admitted them into Our mercy. Truly, they were of the righteous.", ayat: ["21:86"] },
        { art: "righteous", text: "Righteous: the Quran's word for the best of people. Even Ibrahim asked his Lord: grant me wisdom, and join me with the righteous.", ayat: ["26:83"] },
        { art: "favoured", text: "Right after naming Idris, Allah says: these are the ones He favoured among the prophets, from the children of Adam, and from those He carried with Nuh, and from those He guided and chose.", ayat: ["19:58"] },
        { art: "weeping", text: "When the verses of the Most Merciful were recited to them, they fell down in prostration, weeping.", ayat: [] },
        { art: "sajdah", text: "This verse is one of the places of prostration in the Quran. When believers recite it, they too prostrate, following the prophets.", ayat: [] },
      ],
      quiz: [
        ["What did Allah say about Idris in Surah al-Anbiya?", ["We admitted him into Our mercy; he was of the righteous", "He was a king", "He built a city", "Nothing"], 0],
        ["What did the prophets do when the verses of the Most Merciful were recited?", ["Left", "Fell in prostration, weeping", "Laughed", "Slept"], 1],
        ["Which du'a did Ibrahim make?", ["Make me rich", "Join me with the righteous", "Make me famous", "Make me a king"], 1],
      ],
    },
    {
      n: 6,
      title: "Raised to a High Station",
      ar: "مكانًا عليًّا",
      scenes: [
        { art: "raised", text: "And We raised him to a high station, Allah says.", ayat: ["19:57"] },
        { art: "night", text: "Many centuries later, Allah took His Messenger Muhammad ﷺ by night from al-Masjid al-Haram to al-Masjid al-Aqsa, and from there up through the heavens.", ayat: ["17:1"] },
        { art: "gates", text: "At each heaven, Jibril asked for the gate to be opened, and they were welcomed. In the first heaven was Adam. In the second, 'Isa and Yahya. In the third, Yusuf.", ayat: [] },
        { art: "fourth", text: "In the fourth heaven was Idris. He welcomed the Prophet ﷺ and prayed for good for him. And the Prophet ﷺ recited: and We raised him to a high station.", hadith: H("muslim", 162, "Sahih Muslim 162", "idris", 411) },
        { art: "brother", text: "Idris greeted him with honour: Welcome, O righteous prophet and righteous brother.", hadith: H("bukhari", 3342, "Sahih al-Bukhari 3342", "idris") },
        { art: "station", text: "Scholars explained the high station as the honour of prophethood and his rank with Allah, and some pointed to his place in the fourth heaven, as the hadith shows. Allah knows best.", ayat: [] },
      ],
      game: "order",
      lesson: {"text": "Allah raised Idris to a high station. Real honour doesn't come from fame or money. It comes from Allah, through truth and worship.", "ref": "Surah Maryam 19:57"},
      quiz: [
        ["In which heaven did the Prophet ﷺ meet Idris?", ["The first", "The fourth", "The seventh", "He did not meet him"], 1],
        ["How did Idris greet the Prophet ﷺ?", ["Welcome, righteous prophet and righteous brother", "Who are you?", "Go back", "He was silent"], 0],
        ["Who was in the first heaven?", ["Adam", "Musa", "Ibrahim", "Idris"], 0],
      ],
    },
    {
      n: 7,
      title: "Tales We Leave Out",
      ar: "ما لم يثبت",
      scenes: [
        { art: "tales", text: "Over the centuries, many tales were told about Idris. You may hear that he was the first to write with a pen, the first to sew clothes, or that he studied the stars.", ayat: [] },
        { art: "sources", text: "Most of these come from old books of the People of the Book, called Isra'iliyyat, or from reports with weak chains. Ibn Kathir himself warned that many such stories about Idris are not reliable.", ayat: [] },
        { art: "rule", text: "The Prophet ﷺ gave us a rule for such reports: do not believe them and do not deny them. Say: we believe in Allah and what was revealed to us.", hadith: H("bukhari", 4485, "Sahih al-Bukhari 4485", "believe") },
        { art: "scale", text: "So we weigh every story. The Quran and authentic hadith are certain. Anything else we hold back on, and say: Allah knows best.", ayat: [] },
        { art: "humble", text: "Not knowing everything is not a weakness. The angels themselves said: Glory be to You, we have no knowledge except what You have taught us.", ayat: ["2:32"] },
      ],
      game: "sort",
      lesson: {"text": "We only say about Allah's prophets what is authentic. When we don't know, we are not ashamed to say: Allah knows best.", "ar": "وَلَا تَقْفُ مَا لَيْسَ لَكَ بِهِ عِلْمٌ", "ref": "Surah al-Isra 17:36"},
      quiz: [
        ["What are Isra'iliyyat?", ["Verses of the Quran", "Reports from old books of the People of the Book", "Sahih hadith", "Arabic poems"], 1],
        ["Is it authentic that Idris was the first to write with a pen?", ["Yes, the Quran says so", "No, it is not established", "Yes, in Sahih al-Bukhari", "Yes, in Surah Maryam"], 1],
        ["What did the Prophet ﷺ teach about such reports?", ["Believe all of them", "Neither believe nor deny them", "Burn them", "Teach them as facts"], 1],
      ],
    },
    {
      n: 8,
      title: "The Lessons of Idris",
      ar: "دروس من إدريس",
      scenes: [
        { art: "fewwords", text: "Allah described Idris in only a few words, yet each word is a whole life: truthful, a prophet, patient, righteous, raised high.", ayat: [] },
        { art: "remembered", text: "People are often remembered for their wealth or their power. Idris is remembered, until the end of time, for his truth and his patience.", ayat: [] },
        { art: "mention", text: "Ibrahim asked his Lord for this kind of honour: grant me a good mention among the generations to come.", ayat: ["26:84"] },
        { art: "written", text: "You may never be famous. But the Prophet ﷺ said that a person who keeps telling the truth is written with Allah as truthful. That is a mention that never fades.", hadith: H("bukhari", 6094, "Sahih al-Bukhari 6094", "truth") },
      ],
      quiz: [
        ["What is Idris remembered for?", ["His wealth", "His truth and patience", "His army", "His palace"], 1],
        ["What did Ibrahim ask for in Surah ash-Shu'ara?", ["Gold", "A good mention among later generations", "A long life", "A big house"], 1],
        ["Who is written with Allah as truthful?", ["Someone who keeps telling the truth", "Someone famous", "Someone rich", "No one"], 0],
      ],
    },
  ],
  ending: [
    { art: "idrisend", text: "Idris remains in the memory of the believers: a man of truth and a prophet, whom Allah raised to a high station.", ayat: ["19:56", "19:57"] },
    { art: "honestend", text: "That is all that is authentically known about Idris. A short story, but a true one. And a true story is worth more than a long tale.", ayat: [] },
  ],
  next: { id: "nuh", art: "nextnuh", text: "Generations passed. The people began to honour righteous men so much that, slowly, they began to worship them. Then Allah sent Nuh to his people…", ayat: ["71:1"] },
  // "Put in order" (chapter 6): the Night Journey, up to the fourth heaven.
  order: [
    "Al-Masjid al-Haram in Makkah",
    "Al-Masjid al-Aqsa",
    "First heaven: Adam",
    "Second heaven: 'Isa and Yahya",
    "Third heaven: Yusuf",
    "Fourth heaven: Idris",
  ],
  sorts: {
    3: {
      title: "Truthful or not?",
      sub: "Sort each habit: does it belong to a siddiq?",
      bins: ["Truthful", "Not truthful"],
      items: [
        ["Keeping a promise", 0], ["Telling the truth when it's hard", 0], ["Saying sorry when you were wrong", 0], ["Giving back the right change", 0],
        ["A small lie to get out of trouble", 1], ["Copying in a test", 1], ["Breaking a promise", 1], ["Exaggerating a story to impress", 1],
      ],
    },
    7: {
      title: "Authentic or not established?",
      sub: "Sort what we know about Idris: is it from the Quran or authentic hadith?",
      bins: ["Authentic", "Not established"],
      items: [
        ["He was a man of truth", 0], ["He was a prophet", 0], ["He was among the patient", 0], ["The Prophet ﷺ met him in the fourth heaven", 0], ["Allah raised him to a high station", 0],
        ["He was the first to write with a pen", 1], ["He was the first to sew clothes", 1], ["An angel carried him on its wing", 1], ["He invented the study of the stars", 1],
      ],
    },
  },
};

