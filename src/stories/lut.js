// The story of Prophet Lut (peace be upon him).
// Our own short narration, built on the real ayat (loaded live from quran.com)
// and authentic hadith. The sin of his people is named only as the Quran names
// it, without detail, since children read these stories. "My daughters" in
// 11:78 is explained as Ibn Kathir explains it: the women of his nation, for
// lawful marriage. This file is also imported by the server.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });

export const LUT = {
  id: "lut",
  title: "Lut",
  subtitle: "Standing alone for what is right",
  sources: "Told from the Quran and Sahih al-Bukhari. The sin of his people is mentioned only as the Quran mentions it. The city's name (Sodom) comes from the historians, as Ibn Kathir notes.",
  chapters: [
    {
      n: 1,
      title: "With Ibrahim",
      ar: "فآمن له لوط",
      scenes: [
        { art: "lt-believed", text: "Lut was the nephew of Ibrahim. When Ibrahim called his people to Allah, Lut believed in him.", ayat: ["29:26"] },
        { art: "lt-journey", text: "Together they left their land and travelled to the land Allah had blessed for all the worlds.", ayat: ["21:71"] },
        { art: "lt-wisdom", text: "Allah gave Lut wisdom and knowledge, and made him a messenger.", ayat: ["21:74", "37:133"] },
        { art: "lt-city", text: "Allah sent him to a group of cities near the Dead Sea. The historians call the main one Sodom. Its people were wealthy, and their land was green.", hadith: R("Ibn Kathir, Qasas al-Anbiya, on the story of Lut") },
        { art: "lt-favoured", text: "Allah counts Lut among those He favoured above the worlds, together with Isma'il, al-Yasa' and Yunus.", ayat: ["6:86"] },
      ],
      quiz: [
        ["How was Lut related to Ibrahim?", ["He was his nephew", "His son", "His father", "Not related"], 0],
        ["What did Allah give Lut?", ["Wisdom and knowledge", "A kingdom", "A ship", "Nothing"], 0],
        ["Who believed in Ibrahim when he called his people?", ["Lut", "The king", "Azar", "No one"], 0],
      ],
    },
    {
      n: 2,
      title: "A People Gone Astray",
      ar: "ما سبقكم بها من أحد",
      scenes: [
        { art: "lt-brother", text: "Lut said to them: will you not fear Allah? I am a trustworthy messenger to you. So fear Allah and obey me.", ayat: ["26:161", "26:162", "26:163"] },
        { art: "lt-noreward", text: "I ask you for no payment. My payment is only from the Lord of the worlds.", ayat: ["26:164"] },
        { art: "lt-shameful", text: "He said: you are doing a shameful thing that no one in all the worlds ever did before you.", ayat: ["7:80"] },
        { art: "lt-mates", text: "You leave the wives your Lord created for you. No, you are a people who go beyond every limit.", ayat: ["26:166"] },
        { art: "lt-road", text: "You rob travellers on the road, and you do evil openly in your gatherings.", ayat: ["29:29"] },
        { art: "lt-open", text: "And worst of all, they did it openly, and they were proud of it.", ayat: ["27:54"] },
      ],
      quiz: [
        ["What did Lut ask from his people as payment?", ["Nothing", "Gold", "Land", "A house"], 0],
        ["What was special about their sin?", ["No one in the worlds had done it before them", "It was small", "It was a secret", "Nothing"], 0],
        ["What did they do to travellers?", ["Robbed them on the road", "Welcomed them", "Gave them food", "Ignored them"], 0],
      ],
    },
    {
      n: 3,
      title: "Standing Alone",
      ar: "إني لعملكم من القالين",
      scenes: [
        { art: "lt-evict", text: "Their answer was only this: drive the family of Lut out of your city! They are people who want to keep themselves pure.", ayat: ["27:56"] },
        { art: "lt-purity", text: "Think about it: they wanted to throw a family out of the city for being clean and good.", ayat: ["7:82"] },
        { art: "lt-threat", text: "If you do not stop, O Lut, they warned, you will surely be one of those thrown out.", ayat: ["26:167"] },
        { art: "lt-hate", text: "Lut stood firm: I truly hate what you do.", ayat: ["26:168"] },
        { art: "lt-bringit", text: "They mocked him: bring us Allah's punishment, if you are truthful.", ayat: ["29:29"] },
        { art: "lt-support", text: "Lut turned to Allah: my Lord, help me against this corrupting people.", ayat: ["29:30"] },
      ],
      game: "choice",
      lesson: { text: "Lut stood alone against a whole city, and they wanted to throw him out for being pure. Doing right can make you unpopular. Allah is with you anyway, and in the end, the right side wins.", ar: "رَبِّ انصُرْنِي عَلَى الْقَوْمِ الْمُفْسِدِينَ", ref: "Surah al-'Ankabut 29:30" },
      quiz: [
        ["Why did the people want to drive Lut's family out?", ["Because they kept themselves pure", "Because they were thieves", "Because they were poor", "No reason"], 0],
        ["What did Lut say about their deed?", ["I truly hate what you do", "It's fine", "I will join you", "Nothing"], 0],
        ["Who did Lut ask for help?", ["Allah", "The king", "His neighbours", "No one"], 0],
      ],
    },
    {
      n: 4,
      title: "The Angels Set Out",
      ar: "رسلنا",
      scenes: [
        { art: "lt-atibrahim", text: "Allah answered Lut's du'a. Angels came to Ibrahim first, with good news of Ishaq. Then Ibrahim asked: what is your mission, O messengers?", ayat: ["15:57"] },
        { art: "lt-mission", text: "They said: we have been sent to a criminal people, to send down on them stones of baked clay, marked by your Lord for those who go too far.", ayat: ["51:32", "51:33", "51:34"] },
        { art: "lt-exceptfamily", text: "Except the family of Lut. We will save them all, except his wife. Allah has decreed she will be among those who stay behind.", ayat: ["15:59", "15:60"] },
        { art: "lt-ibrahimpleads", text: "Ibrahim, tender-hearted, said: but Lut is in that city! They said: we know best who is in it.", ayat: ["29:32"] },
        { art: "lt-decided", text: "O Ibrahim, leave this. The command of your Lord has come.", ayat: ["11:76"] },
        { art: "lt-travel", text: "And the angels, in the form of men, set out towards the city of Lut.", ayat: [] },
      ],
      quiz: [
        ["Whom did the angels visit first?", ["Ibrahim", "The king", "Lut's wife", "No one"], 0],
        ["Who would be saved?", ["Lut's family, except his wife", "Everyone", "No one", "Only the angels"], 0],
        ["What did Ibrahim say about the city?", ["Lut is in it!", "Destroy it quickly", "I don't care", "Nothing"], 0],
      ],
    },
    {
      n: 5,
      title: "A Hard Day",
      ar: "يوم عصيب",
      scenes: [
        { art: "lt-arrive", text: "When the messengers came to Lut, he was worried for them and felt helpless. He said: this is a hard day.", ayat: ["11:77"] },
        { art: "lt-unknown", text: "He said: you are people I do not know. They said: we have come to you with what they used to doubt. We have come with the truth.", ayat: ["15:62", "15:63", "15:64"] },
        { art: "lt-rushing", text: "Then his people came rushing towards his house, excited at the news of the strangers.", ayat: ["15:67", "11:78"] },
        { art: "lt-guests", text: "Lut stood at the door: these are my guests, so do not shame me. Fear Allah, and do not disgrace me.", ayat: ["15:68", "15:69"] },
        { art: "lt-daughters", text: "He said: here are my daughters, they are purer for you. Ibn Kathir explains he meant the women of his nation: marry them, in the lawful way Allah made. Is there not one sensible man among you?", ayat: ["11:78"] },
        { art: "lt-strong", text: "They refused. Lut said: if only I had strength against you, or a powerful support to turn to.", ayat: ["11:80"] },
        { art: "lt-powerful", text: "The Prophet ﷺ said: may Allah have mercy on Lut. He wished for a powerful support, and he already had one: Allah.", hadith: H("bukhari", 3375, "Sahih al-Bukhari 3375", "lot") },
      ],
      game: "words",
      lesson: { text: "Lut felt all alone, wishing for someone strong on his side. But Allah, the strongest support of all, was already with him. When you feel alone in doing right, remember you never are.", ar: "رَبِّ نَجِّنِي وَأَهْلِي مِمَّا يَعْمَلُونَ", ref: "Surah ash-Shu'ara 26:169 · Sahih al-Bukhari 3375" },
      quiz: [
        ["How did Lut feel when the guests arrived?", ["Worried for them: a hard day", "Happy", "Angry with them", "Bored"], 0],
        ["What did Lut ask his people?", ["Don't shame me with my guests", "Come in", "Bring food", "Leave the city"], 0],
        ["Who was Lut's 'powerful support', as the Prophet ﷺ said?", ["Allah", "His tribe", "An army", "No one"], 0],
      ],
    },
    {
      n: 6,
      title: "\"They Will Never Reach You\"",
      ar: "لن يصلوا إليك",
      scenes: [
        { art: "lt-reveal", text: "The guests said: O Lut, we are messengers from your Lord. They will never reach you.", ayat: ["11:81"] },
        { art: "lt-blinded", text: "The crowd tried to force their way to the guests, and Allah wiped away their sight. Taste My punishment and My warning!", ayat: ["54:37"] },
        { art: "lt-night", text: "So leave with your family in the last part of the night, and walk behind them. Let none of you look back. Go on to where you are commanded.", ayat: ["15:65"] },
        { art: "lt-wife", text: "Except your wife. What strikes them will strike her too. She had been on her people's side all along.", ayat: ["11:81"] },
        { art: "lt-morning", text: "Their appointed time is the morning. Is the morning not near?", ayat: ["11:81"] },
      ],
      quiz: [
        ["What did the angels promise Lut?", ["They will never reach you", "You will be king", "Stay here", "Nothing"], 0],
        ["When did Lut leave the city?", ["In the last part of the night", "At noon", "Never", "A year later"], 0],
        ["What were they told not to do as they left?", ["Look back", "Run", "Talk", "Pray"], 0],
      ],
    },
    {
      n: 7,
      title: "Upside Down",
      ar: "جعلنا عاليها سافلها",
      scenes: [
        { art: "lt-leaving", text: "Lut and his family walked out into the dark, faces forward, never looking back.", ayat: ["15:65"] },
        { art: "lt-beforedawn", text: "Allah saved the family of Lut before dawn, a favour from Him. That is how He rewards whoever is grateful.", ayat: ["54:34", "54:35"] },
        { art: "lt-shriek", text: "The blast seized the city at sunrise.", ayat: ["15:73"] },
        { art: "lt-upsidedown", text: "When Our command came, Allah says, We turned the city upside down, and rained on them stones of baked clay, layer upon layer.", ayat: ["11:82"] },
        { art: "lt-marked", text: "Each stone was marked by your Lord. And such punishment is never far from the wrongdoers.", ayat: ["11:83"] },
        { art: "lt-onehouse", text: "In all those cities, only one house of Muslims was found.", ayat: ["51:36"] },
      ],
      quiz: [
        ["When did the blast seize the city?", ["At sunrise", "At midnight", "At noon", "Never"], 0],
        ["What happened to the city?", ["It was turned upside down", "It grew bigger", "It moved", "Nothing"], 0],
        ["How many houses of Muslims were found there?", ["One", "Ten", "None", "Hundreds"], 0],
      ],
    },
    {
      n: 8,
      title: "A Sign on the Road",
      ar: "آية بينة",
      scenes: [
        { art: "lt-leftasign", text: "Allah left of that city a clear sign for people who use their minds.", ayat: ["29:35"] },
        { art: "lt-pass", text: "You pass by their ruins in the morning, and at night. Will you not think?", ayat: ["37:137", "37:138"] },
        { art: "lt-wifeexample", text: "Allah gives Lut's wife as an example: she lived in the house of a righteous prophet, but she betrayed him in faith, and being close to him did not save her.", ayat: ["66:10"] },
        { art: "lt-mercy", text: "And Allah admitted Lut into His mercy. He was one of the righteous.", ayat: ["21:75"] },
        { art: "lt-remember", text: "We have made the Quran easy to remember. So is there anyone who will remember?", ayat: ["54:40"] },
      ],
      game: "order",
      lesson: { text: "Lut's wife lived in a prophet's house, and it didn't save her. Being near good people isn't enough. Each of us must choose to believe and do good ourselves.", ref: "Surah at-Tahrim 66:10" },
      quiz: [
        ["What did Allah leave of the city?", ["A clear sign", "Nothing at all", "A palace", "A garden"], 0],
        ["Why wasn't Lut's wife saved?", ["She betrayed him in faith", "She was too old", "She was lost", "She was saved"], 0],
        ["Where did Allah admit Lut?", ["Into His mercy", "Into the city", "Into a cave", "Nowhere"], 0],
      ],
    },
  ],
  ending: [
    { art: "lt-endsign", text: "Indeed in that is a sign, but most of them were not believers. And your Lord is the Almighty, the Most Merciful.", ayat: ["26:174", "26:175"] },
    { art: "lt-endstand", text: "One man, one family, against a whole city. Lut never gave in. And Allah never left him alone.", ayat: [] },
    { art: "lt-endbaby", text: "Far to the south, in a dry valley with no water and no people, Ibrahim had left something precious in Allah's care…", ayat: ["14:37"] },
  ],
  next: { id: "ismail", art: "nextismail", text: "A mother and her baby, alone in the valley of Makkah. A water-skin running dry. And a promise: Allah will not neglect us. This is the story of Isma'il…", ayat: ["14:37"] },
  play: {
    3: {
      title: "Stand firm",
      sub: "Lut stood alone for what was right. What would you do?",
      rounds: [
        { q: "Everyone in your group is watching a video you know is haram. They say \"don't be boring\". What do you do?", options: [
          ["Say no politely, and do something else", true, "Lut's people mocked him for keeping himself pure. Being 'boring' for Allah is a badge of honour."],
          ["Watch it so they don't laugh at you", false, "That's giving in to pressure. Lut faced much worse and never gave in."],
          ["Watch it but feel bad", false, "Feeling bad is good, but walking away is better."],
        ] },
        { q: "A friend says \"everyone does it, so it can't be wrong\". Is that true?", options: [
          ["No. Right and wrong come from Allah, not from how many people do it", true, "A whole city did wrong. Lut was right on his own."],
          ["Yes, if everyone does it, it's fine", false, "In Lut's city almost everyone did wrong, and it was still wrong."],
          ["Only if adults do it too", false, "Allah decides what is right, not the crowd."],
        ] },
        { q: "You stood up for what's right and now people are being mean to you. What helps most?", options: [
          ["Make du'a like Lut, and stay patient", true, "Lut said: my Lord, help me against the corrupting people. Allah answered him."],
          ["Give up so they stop", false, "Lut kept going, and Allah saved him in the end."],
          ["Get revenge", false, "Lut didn't take revenge. He turned to Allah."],
        ] },
      ],
    },
    5: {
      title: "Lut's du'a",
      sub: "Build the du'a Lut made for himself and his family (26:169). Tap the Arabic words in order.",
      words: [["رَبِّ", "My Lord"], ["نَجِّنِي", "save me"], ["وَأَهْلِي", "and my family"], ["مِمَّا", "from what"], ["يَعْمَلُونَ", "they do"]],
      say: "Rabbi najjini wa ahli mimma ya'malun.",
      meaning: "“My Lord, save me and my family from what they do.” A du'a for keeping your family safe from bad around you.",
    },
  },
  order: [
    "Lut believes in Ibrahim",
    "Allah sends Lut to the cities",
    "Lut warns them about their shameful deed",
    "They threaten to drive him out",
    "The angels visit Ibrahim",
    "The angels arrive at Lut's house",
    "Lut's family leaves by night",
    "The city is turned upside down",
  ],
};
