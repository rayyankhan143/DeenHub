// The story of Prophet Nuh (peace be upon him), told in chapters of scenes.
// Our own short narration, built on the real ayat (loaded live from quran.com)
// and authentic hadith. Details found only in Isra'iliyyat (the size of the
// ark, the names of the son and wife, the raven and the dove) are left out.
// This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });

export const NUH = {
  id: "nuh",
  title: "Nuh",
  subtitle: "Patience through 950 years, and the Ark",
  sources: "Details found only in Isra'iliyyat, such as the size of the ark, the names of Nuh's son and wife, and the raven and the dove, are left out.",
  chapters: [
    {
      n: 1,
      title: "The Righteous Men",
      ar: "رجال صالحون",
      scenes: [
        { art: "village", text: "For ten centuries after Adam, his children worshipped Allah alone, as Ibn 'Abbas explained.", hadith: R("Reported from Ibn 'Abbas by al-Hakim in al-Mustadrak and at-Tabari · graded sahih") },
        { art: "fivemen", text: "Among the people were righteous men, loved and respected by all. Their names were Wadd, Suwa', Yaghuth, Ya'uq and Nasr.", hadith: H("bukhari", 4920, "Sahih al-Bukhari 4920", "pious") },
        { art: "statues", text: "When these men died, Shaytan whispered to the people: set up statues in the places where they used to sit, and call them by their names, to remember them. The people did it, but they did not worship them.", ayat: [] },
        { art: "forgotten", text: "Then that generation passed away, and knowledge was forgotten. The generations after them began to worship the statues.", hadith: H("bukhari", 4920, "Sahih al-Bukhari 4920", "worship") },
        { art: "darkness", text: "This was the first time that worship was given to something other than Allah on the earth. One small step, then another, and the people had drifted far away.", ayat: [] },
        { art: "idolnames", text: "Allah later named these same idols in the Quran, as Nuh's people clung to them.", ayat: ["71:23"] },
      ],
      quiz: [
        ["Who were Wadd, Suwa', Yaghuth, Ya'uq and Nasr at first?", ["Kings", "Righteous men", "Angels", "Animals"], 1],
        ["Why were the statues first made?", ["To worship them", "To remember the righteous men", "To sell them", "To scare people"], 1],
        ["When did people start worshipping the statues?", ["Straight away", "After knowledge was forgotten", "Never", "In the time of Musa"], 1],
      ],
    },
    {
      n: 2,
      title: "The First Messenger",
      ar: "أول الرسل",
      scenes: [
        { art: "sent", text: "Then Allah sent Nuh to his people: warn your people before a painful punishment comes to them.", ayat: ["71:1"] },
        { art: "warner", text: "Nuh stood before them: O my people, I am a clear warner to you. Worship Allah, fear Him, and obey me.", ayat: ["71:2", "71:3"] },
        { art: "nodeity", text: "Worship Allah, he told them. You have no god other than Him. I fear for you the punishment of a tremendous Day.", ayat: ["7:59"] },
        { art: "firstmsg", text: "Nuh was the first of the messengers Allah sent to the people of the earth. On the Day of Judgment, people will come to him and call him by this.", hadith: H("bukhari", 3340, "Sahih al-Bukhari 3340", "first") },
        { art: "trust", text: "I am a trustworthy messenger to you, he said. I ask you for no payment. My reward is only from the Lord of the worlds.", ayat: ["26:107", "26:108", "26:109"] },
        { art: "forgive", text: "If you obey, he promised, Allah will forgive your sins and give you time until an appointed term.", ayat: ["71:4"] },
      ],
      quiz: [
        ["What did Nuh call his people to?", ["Worship the statues", "Worship Allah alone", "Build a city", "Leave their land"], 1],
        ["What payment did Nuh ask for?", ["Gold", "Land", "None: his reward is from Allah", "A palace"], 2],
        ["Nuh was the first of the…", ["Kings", "Messengers sent to the people of the earth", "Builders", "Angels"], 1],
      ],
    },
    {
      n: 3,
      title: "Night and Day",
      ar: "ليلًا ونهارًا",
      scenes: [
        { art: "nightday", text: "Nuh called his people by night and by day. But his calling only made them run further away.", ayat: ["71:5", "71:6"] },
        { art: "ears", text: "Every time he called them so that Allah would forgive them, they put their fingers in their ears, covered themselves with their clothes, and grew more stubborn and proud.", ayat: ["71:7"] },
        { art: "openly", text: "He called them openly, in front of everyone. Then he spoke to them in public, and in private, one by one.", ayat: ["71:8", "71:9"] },
        { art: "rain", text: "Ask your Lord for forgiveness, he said. He is ever Forgiving. He will send rain from the sky upon you in abundance.", ayat: ["71:10", "71:11"] },
        { art: "rivers", text: "He will give you wealth and children, and give you gardens, and give you rivers.", ayat: ["71:12"] },
        { art: "signs", text: "What is wrong with you, that you do not respect the greatness of Allah? He created you in stages. He made seven heavens in layers, made the moon a light and the sun a lamp.", ayat: ["71:13", "71:14", "71:15", "71:16"] },
        { art: "growth", text: "Allah made you grow from the earth like plants. He will return you into it and bring you out again. And He spread the earth out for you, to walk its wide paths.", ayat: ["71:17", "71:18", "71:19", "71:20"] },
      ],
      game: "signs",
      lesson: {"text": "Nuh pointed his people to the rain, the rivers, the sun and the moon. Everything around you is a sign pointing to Allah. And asking Allah's forgiveness brings blessings down.", "ar": "اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا", "ref": "Surah Nuh 71:10-16"},
      quiz: [
        ["What did his people do when Nuh called them?", ["Listened carefully", "Put their fingers in their ears", "Became Muslim", "Built a mosque"], 1],
        ["What did Nuh say would come if they asked for forgiveness?", ["Rain, wealth, children, gardens and rivers", "Nothing", "A storm", "Darkness"], 0],
        ["In Surah Nuh, what did Allah make the sun?", ["A lamp", "A stone", "A mirror", "A star"], 0],
      ],
    },
    {
      n: 4,
      title: "The Chiefs Mock",
      ar: "سخرية الملأ",
      scenes: [
        { art: "chiefs", text: "The chiefs of his people, the proud and powerful, answered: we see you as nothing but a man like us, and we see only the lowest of us following you.", ayat: ["11:27"] },
        { art: "weak", text: "Shall we believe you, they said, when the lowest people follow you?", ayat: ["26:111"] },
        { art: "noreject", text: "Nuh refused to turn away the poor believers. I will not drive away those who believe, he said. They will meet their Lord.", ayat: ["11:29"] },
        { art: "notreasures", text: "I do not say that I have the treasures of Allah, nor that I know the unseen, nor that I am an angel.", ayat: ["11:31"] },
        { art: "error", text: "They said: we see you in clear error. He answered: O my people, there is no error in me. I am a messenger from the Lord of the worlds.", ayat: ["7:60", "7:61"] },
        { art: "madman", text: "They denied him, called him a madman, and he was driven back with threats.", ayat: ["54:9"] },
      ],
      quiz: [
        ["What did the chiefs say about those who followed Nuh?", ["They were the lowest of them", "They were kings", "They were angels", "Nothing"], 0],
        ["Did Nuh drive away the poor believers?", ["Yes", "No, never", "Only some", "He asked them to leave"], 1],
        ["What did Nuh say he did NOT have?", ["The treasures of Allah, or knowledge of the unseen", "A family", "Faith", "A voice"], 0],
      ],
    },
    {
      n: 5,
      title: "950 Years",
      ar: "ألف سنة إلا خمسين",
      scenes: [
        { art: "years", text: "Nuh stayed among his people a thousand years less fifty: nine hundred and fifty years of calling them to Allah.", ayat: ["29:14"] },
        { art: "seasons", text: "Generation after generation was born, grew old and passed away. And still Nuh kept calling, with patience.", ayat: [] },
        { art: "plot", text: "They plotted a tremendous plot. They told each other: never leave your gods. Never leave Wadd, nor Suwa', nor Yaghuth, Ya'uq and Nasr.", ayat: ["71:22", "71:23"] },
        { art: "stone", text: "They threatened him: if you do not stop, O Nuh, you will surely be stoned.", ayat: ["26:116"] },
        { art: "bringit", text: "They said: O Nuh, you have argued with us, and argued too much. Bring us what you threaten us with, if you are truthful.", ayat: ["11:32"] },
        { art: "nomore", text: "Then Allah revealed to Nuh: none of your people will believe, except those who already have. So do not grieve over what they do.", ayat: ["11:36"] },
      ],
      game: "steady",
      lesson: {"text": "Nuh called his people for 950 years and never gave up. Our job is to keep doing what is right. The results are in Allah's hands.", "ref": "Surah al-'Ankabut 29:14"},
      quiz: [
        ["How long did Nuh call his people?", ["50 years", "950 years", "10 years", "100 years"], 1],
        ["What did his people say to each other?", ["Let us follow Nuh", "Never leave your gods", "Let us build a ship", "Let us pray"], 1],
        ["What did Allah reveal to Nuh?", ["Many more will believe", "None will believe except those who already have", "Leave the city", "Stop calling"], 1],
      ],
    },
    {
      n: 6,
      title: "The Du'a",
      ar: "الدعاء",
      scenes: [
        { art: "overpowered", text: "After centuries of patience, Nuh called upon his Lord: I am overpowered, so help me.", ayat: ["54:10"] },
        { art: "lord", text: "My Lord, he said, they have disobeyed me, and followed those whose wealth and children only increased them in loss.", ayat: ["71:21"] },
        { art: "nodisbeliever", text: "My Lord, do not leave upon the earth a single one of the disbelievers. If You leave them, they will mislead Your servants.", ayat: ["71:26", "71:27"] },
        { art: "forgiveme", text: "My Lord, forgive me and my parents, and whoever enters my house as a believer, and the believing men and believing women.", ayat: ["71:28"] },
        { art: "answered", text: "Nuh had called upon Us, Allah says, and how excellent We are as the One who answers.", ayat: ["37:75"] },
        { art: "saved", text: "Allah answered him, and saved him and his family from the great distress.", ayat: ["21:76"] },
      ],
      quiz: [
        ["What did Nuh say in his du'a in Surah al-Qamar?", ["I am overpowered, so help me", "Give me wealth", "Make me a king", "I give up"], 0],
        ["Who did Nuh ask Allah to forgive in Surah Nuh?", ["Only himself", "Himself, his parents and the believers", "His enemies", "No one"], 1],
        ["How did Allah describe Himself after Nuh's du'a?", ["The most excellent One who answers", "Far away", "Silent", "Angry"], 0],
      ],
    },
    {
      n: 7,
      title: "The Ark",
      ar: "الفلك",
      scenes: [
        { art: "build", text: "Allah commanded: build the ship under Our eyes and by Our inspiration. And do not speak to Me about those who did wrong. They will be drowned.", ayat: ["11:37"] },
        { art: "planks", text: "Nuh built it, as Allah describes it: a vessel of planks and nails.", ayat: ["54:13"] },
        { art: "mockship", text: "Every time the chiefs of his people passed by, they mocked him. Nuh said: if you mock us, we will mock you just as you mock.", ayat: ["11:38"] },
        { art: "know", text: "And you will come to know who will receive a punishment that disgraces him, and on whom a lasting punishment will fall.", ayat: ["11:39"] },
        { art: "oven", text: "Then Allah's command came, and the oven gushed with water. That was the sign.", ayat: [] },
        { art: "pairs", text: "Allah said: load into it two of every kind, a male and a female, and your family, except those already decreed, and those who believed. And only a few believed with him.", ayat: ["11:40"] },
      ],
      game: "pairs",
      lesson: {"text": "Nuh built the ark while the chiefs laughed at him. Do what Allah asks even when people mock you. They mocked the ark, and the ark is what saved.", "ref": "Surah Hud 11:38"},
      quiz: [
        ["Who told Nuh how to build the ship?", ["His people", "Allah, by inspiration", "The chiefs", "No one"], 1],
        ["What did the chiefs do when they passed by the ship?", ["Helped him", "Mocked him", "Prayed", "Bought it"], 1],
        ["How many of each kind of animal went aboard?", ["One", "Two: a male and a female", "Ten", "None"], 1],
      ],
    },
    {
      n: 8,
      title: "The Flood",
      ar: "الطوفان",
      scenes: [
        { art: "skygates", text: "Allah opened the gates of the sky with pouring water.", ayat: ["54:11"] },
        { art: "springs", text: "And He made the earth burst with springs, and the waters met for a matter already decreed.", ayat: ["54:12"] },
        { art: "bismillah", text: "Nuh said: embark in it. In the name of Allah is its sailing and its anchoring. My Lord is Forgiving, Merciful.", ayat: ["11:41"] },
        { art: "waves", text: "The ark sailed on with them through waves like mountains. And Nuh called to his son, who stood apart: O my son, come aboard with us, and do not be with the disbelievers.", ayat: ["11:42"] },
        { art: "mountain", text: "His son said: I will take refuge on a mountain to protect me from the water. Nuh said: today there is no protector from Allah's decree, except for whom He has mercy. And the waves came between them, and he was among the drowned.", ayat: ["11:43"] },
        { art: "wife", text: "Nuh's wife was not saved either. Allah gives her as an example: she was married to a righteous servant, but betrayed him in faith, and being close to him did not help her.", ayat: ["66:10"] },
      ],
      game: "order",
      lesson: {"text": "Nuh's son ran to a mountain instead of answering his father's call. Nothing can protect us from Allah's decree except His mercy, so hold on to it.", "ar": "لَا عَاصِمَ الْيَوْمَ مِنْ أَمْرِ اللَّهِ إِلَّا مَن رَّحِمَ", "ref": "Surah Hud 11:43"},
      quiz: [
        ["What did Nuh say as they boarded?", ["Hurry up", "In the name of Allah is its sailing and its anchoring", "Goodbye", "Nothing"], 1],
        ["Where did Nuh's son say he would take refuge?", ["On a mountain", "In the ark", "In a cave", "In a tower"], 0],
        ["What were the waves like?", ["Small ripples", "Like mountains", "Like a river", "There were no waves"], 1],
      ],
    },
    {
      n: 9,
      title: "On al-Judi",
      ar: "على الجودي",
      scenes: [
        { art: "swallow", text: "Then it was said: O earth, swallow your water. O sky, hold back. The water sank, the matter was done, and the ship came to rest on al-Judi.", ayat: ["11:44"] },
        { art: "judi", text: "And it was said: away with the wrongdoing people.", ayat: [] },
        { art: "plea", text: "Nuh called to his Lord: my Lord, my son is of my family, and Your promise is true, and You are the most just of judges.", ayat: ["11:45"] },
        { art: "notfamily", text: "Allah said: O Nuh, he is not of your family. His deeds were not righteous. So do not ask Me about what you have no knowledge of.", ayat: ["11:46"] },
        { art: "refuge", text: "Nuh turned back at once: My Lord, I seek refuge in You from asking You about what I have no knowledge of. Unless You forgive me and have mercy on me, I will be among the losers.", ayat: ["11:47"] },
        { art: "descend", text: "It was said: O Nuh, go down in peace from Us, with blessings on you and on the nations that will come from those with you.", ayat: ["11:48"] },
        { art: "sign", text: "Allah left it as a sign. Then is there anyone who will take heed?", ayat: ["54:15"] },
      ],
      quiz: [
        ["Where did the ark come to rest?", ["On al-Judi", "In Makkah", "On the moon", "In the sea"], 0],
        ["Why was Nuh's son not of his family, as Allah said?", ["He lived far away", "His deeds were not righteous", "He was too young", "He was a king"], 1],
        ["How did Nuh go down from the ark?", ["In peace and with blessings", "In fear", "Alone", "He stayed in it"], 0],
      ],
    },
  ],
  ending: [
    { art: "descendants", text: "Allah made the descendants of Nuh the ones who remained on the earth, and left for him a good mention among later generations: peace be upon Nuh among the worlds.", ayat: ["37:77", "37:78", "37:79"] },
    { art: "grateful", text: "Allah called him a grateful servant.", ayat: ["17:3"] },
    { art: "witness", text: "On the Day of Judgment, Nuh's people will deny that he ever warned them. And the Prophet ﷺ and his ummah will stand as witnesses that he did.", hadith: H("bukhari", 3339, "Sahih al-Bukhari 3339", "noah") },
  ],
  next: { id: "hud", art: "nexthud", text: "Generations later, the children of those saved with Nuh grew mighty. The people of 'Ad rose up, tall and strong, and proud. To them Allah sent their brother, Hud…", ayat: ["7:65"] },
  // Chapter 3: the signs Nuh pointed to.
  signs: [["🌧️", "Rain"], ["🌙", "Moon"], ["☀️", "Sun"], ["🌳", "Gardens"], ["🏞️", "Rivers"], ["🌱", "Plants"], ["🌌", "Heavens"], ["🌍", "Earth"]],
  // Chapter 7: two of every kind.
  pairs: [["🐪", "Camels"], ["🐑", "Sheep"], ["🐎", "Horses"], ["🐄", "Cows"], ["🐐", "Goats"], ["🕊️", "Birds"], ["🦁", "Lions"], ["🐘", "Elephants"]],
  // Chapter 8: put the events in order.
  order: [
    "Righteous men die and statues are set up",
    "Allah sends Nuh to his people",
    "Nuh calls them by night and by day",
    "The chiefs mock the believers",
    "Nuh builds the ark",
    "The oven gushes with water",
    "The waves rise like mountains",
  ],
};
