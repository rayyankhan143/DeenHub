// The story of Prophet Dawud (peace be upon him). The Quran tells it in
// al-Baqarah (2:246-251), al-Anbiya (21:78-80), Saba' (34:10-11) and Sad
// (38:17-26). The tales told about the two disputants from the stories of
// Bani Isra'il are left out, as Ibn Kathir and others advise. The prophet who
// appointed Talut is not named in the Quran, and we say so. This file is also
// imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya");
const TALES = R("Ibn Kathir, Tafsir of 38:24: the stories told about this from Bani Isra'il are not reliable, so we keep to the Quran");

export const DAWUD = {
  id: "dawud",
  title: "Dawud",
  subtitle: "Goliath, the Zabur and the mountains that praised",
  sources: "Told from the Quran (2:246-251, 4:163, 17:55, 21:78-80, 34:10-11, 38:17-26), Sahih al-Bukhari and Sahih Muslim. Where the Quran gives no name or detail, we say so, and the doubtful tales about the two disputants are left out. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "Give Us a King",
      ar: "ابعث لنا ملكا",
      scenes: [
        { art: "dw-after", text: "Long after Musa, the Children of Isra'il had grown weak. Enemies had beaten them and taken their land.", ayat: ["2:246"] },
        { art: "dw-homes", text: "They said it themselves: we have been driven out of our homes, away from our children.", ayat: ["2:246"] },
        { art: "dw-prophet", text: "They had a prophet among them. The Quran doesn't tell us his name. Some scholars say he was called Shamwil. Allah knows best.", hadith: KATHIR },
        { art: "dw-ask", text: "Their leaders came to him and said: send us a king, and we'll fight in the way of Allah.", ayat: ["2:246"] },
        { art: "dw-doubt", text: "Their prophet knew them well. He said: what if fighting is ordered for you, and then you don't fight? They said: why wouldn't we fight, when we've lost our homes and children?", ayat: ["2:246"] },
        { art: "dw-turn", text: "But when fighting was ordered, they turned away, all except a few. And Allah knows the wrongdoers.", ayat: ["2:246"] },
      ],
    },
    {
      n: 2,
      title: "Talut the King",
      ar: "إن الله قد بعث لكم طالوت ملكا",
      scenes: [
        { art: "dw-talut", text: "Their prophet told them: Allah has sent you Talut as your king.", ayat: ["2:247"] },
        { art: "dw-rich", text: "Straight away they complained. How can he be king over us? We deserve it more than him, and he hasn't even been given much wealth!", ayat: ["2:247"] },
        { art: "dw-chose", text: "Their prophet said: Allah has chosen him over you, and given him more knowledge and more strength of body. Allah gives His kingdom to whoever He wills.", ayat: ["2:247"] },
        { art: "dw-chest", text: "And the sign of his kingship: the Ark will come to you, carried by the angels.", ayat: ["2:248"] },
        { art: "dw-sakinah", text: "In it is calm and peace from your Lord, and what was left behind by the family of Musa and the family of Harun. That is a sign for you, if you are believers.", ayat: ["2:248"] },
        { art: "dw-march", text: "So Talut gathered an army and set out to face their enemy.", ayat: ["2:249"] },
      ],
    },
    {
      n: 3,
      title: "The River",
      ar: "إن الله مبتليكم بنهر",
      scenes: [
        { art: "dw-river", text: "On the way, in the heat, they reached a river. Talut said: Allah is going to test you with this river.", ayat: ["2:249"] },
        { art: "dw-test", text: "Whoever drinks from it is not with me. Whoever doesn't taste it is with me, except one who takes a single handful.", ayat: ["2:249"] },
        { art: "dw-drank", text: "They were so thirsty. And most of them drank from it, all but a few.", ayat: ["2:249"] },
        { art: "dw-few", text: "So only a small group crossed the river with Talut: the ones who could control themselves.", ayat: ["2:249"] },
        { art: "dw-badr", text: "The companions of the Prophet ﷺ used to say: the believers at Badr were as many as those who crossed the river with Talut, a little over three hundred and ten. And only believers crossed with him.", hadith: H("bukhari", 3958, "Sahih al-Bukhari 3958", "river") },
        { art: "dw-tired", text: "And even some of those who crossed lost heart when they saw the enemy. They said: we have no strength today against Jalut and his soldiers.", ayat: ["2:249"] },
      ],
      game: "choice",
      lesson: { text: "The river was a small test before a big one. People who can't say no to a drink of water won't stand firm in a battle. Self-control in small things builds strength for the big ones.", ar: "إِلَّا مَنِ اغْتَرَفَ غُرْفَةً بِيَدِهِ", ref: "Surah al-Baqarah 2:249" },
    },
    {
      n: 4,
      title: "A Small Army",
      ar: "كم من فئة قليلة",
      scenes: [
        { art: "dw-jalut", text: "On the other side stood Jalut, a mighty warrior, with a huge army behind him.", ayat: ["2:249"] },
        { art: "dw-small", text: "But those who were sure they would meet Allah said: how many times has a small group beaten a big army, by Allah's permission!", ayat: ["2:249"] },
        { art: "dw-sabr", text: "And Allah is with the patient.", ayat: ["2:249"] },
        { art: "dw-face", text: "The two armies came face to face. The believers were few. The enemy filled the plain.", ayat: ["2:250"] },
        { art: "dw-duaarmy", text: "So they raised their hands and said: our Lord, pour patience on us,", ayat: ["2:250"] },
        { art: "dw-feet", text: "make our feet firm, and help us against the people who disbelieve.", ayat: ["2:250"] },
      ],
      game: "words",
      lesson: { text: "The believers didn't count soldiers, they counted on Allah. When you face something bigger than you, an exam, a fear, a bully, ask for patience and firm feet, like they did.", ar: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا", ref: "Surah al-Baqarah 2:250" },
    },
    {
      n: 5,
      title: "Dawud and Jalut",
      ar: "وقتل داوود جالوت",
      scenes: [
        { art: "dw-young", text: "In Talut's small army was a young man named Dawud.", ayat: ["2:251"] },
        { art: "dw-sling", text: "The Quran doesn't tell us how the fight went. Scholars of history say Dawud used a sling and stones, and many tafsir books tell it that way. Allah knows best.", hadith: KATHIR },
        { art: "dw-strike", text: "What the Quran does tell us is this: they defeated them by Allah's permission,", ayat: ["2:251"] },
        { art: "dw-killed", text: "and Dawud killed Jalut.", ayat: ["2:251"] },
        { art: "dw-kingdom", text: "And Allah gave Dawud kingship and wisdom, and taught him whatever He willed.", ayat: ["2:251"] },
        { art: "dw-earth", text: "If Allah didn't hold back some people by means of others, the earth would be full of corruption. But Allah is generous to all the worlds.", ayat: ["2:251"] },
      ],
      game: "sling",
      lesson: { text: "Dawud wasn't the biggest or the oldest. But victory comes by Allah's permission, not by size. Do your part with all you have, and trust Allah with the result.", ar: "فَهَزَمُوهُم بِإِذْنِ اللَّهِ", ref: "Surah al-Baqarah 2:251" },
    },
    {
      n: 6,
      title: "Iron in His Hands",
      ar: "وألنا له الحديد",
      scenes: [
        { art: "dw-iron", text: "Allah gave Dawud a gift no one had before: We made iron soft for him.", ayat: ["34:10"] },
        { art: "dw-mail", text: "Make full coats of armour, Allah told him,", ayat: ["34:11"] },
        { art: "dw-measure", text: "and measure the links well. And all of you, do good. I see what you do.", ayat: ["34:11"] },
        { art: "dw-protect", text: "We taught him how to make armour for you, to protect you in your battles. So will you be grateful?", ayat: ["21:80"] },
        { art: "dw-hands", text: "He was a king, and yet he worked. The Prophet ﷺ said: no one has ever eaten better food than what he earned with his own hands. And Allah's prophet Dawud used to eat from the work of his own hands.", hadith: H("bukhari", 2072, "Sahih al-Bukhari 2072", "own hands") },
        { art: "dw-grateful", text: "Allah said to his family: work, family of Dawud, in thankfulness. But few of My servants are truly thankful.", ayat: ["34:13"] },
      ],
      game: "match",
      lesson: { text: "Dawud could have lived off the treasury, but he chose to earn. Honest work, even when you don't need to, is something prophets did. And using your skills to protect people is a way of thanking Allah.", ar: "اعْمَلُوا آلَ دَاوُودَ شُكْرًا", ref: "Surah Saba' 34:13" },
    },
    {
      n: 7,
      title: "The Mountains Praised With Him",
      ar: "يا جبال أوبي معه",
      scenes: [
        { art: "dw-zabur", text: "Allah gave Dawud a book: the Zabur.", ayat: ["17:55"] },
        { art: "dw-mountains", text: "And when Dawud praised Allah, the mountains joined in. Allah said: O mountains, repeat Our praise with him, and you birds too!", ayat: ["34:10"] },
        { art: "dw-birds", text: "We made the mountains glorify Us with him, in the evening and after sunrise. And the birds gathered, all of them turning to Allah with him.", ayat: ["38:18", "38:19"] },
        { art: "dw-voice", text: "His voice was famous. When the Prophet ﷺ heard Abu Musa reciting Quran beautifully, he said: you have been given one of the sweet voices of the family of Dawud.", hadith: H("bukhari", 5048, "Sahih al-Bukhari 5048", "david") },
        { art: "dw-saddle", text: "And reciting was made easy for him. The Prophet ﷺ said: Dawud would order his animals to be saddled, and finish reciting the Zabur before they were ready.", hadith: H("bukhari", 3417, "Sahih al-Bukhari 3417", "zabur") },
        { art: "dw-fast", text: "The Prophet ﷺ said: the most beloved fast to Allah is the fast of Dawud: he fasted one day and ate the next. And the most beloved prayer is his: he slept half the night, prayed a third, and slept a sixth.", hadith: H("bukhari", 3420, "Sahih al-Bukhari 3420", "alternate") },
      ],
    },
    {
      n: 8,
      title: "Two Men Over the Wall",
      ar: "وهل أتاك نبأ الخصم",
      scenes: [
        { art: "dw-wall", text: "Has the story of the two disputing men reached you? They climbed over the wall into Dawud's private place of prayer.", ayat: ["38:21"] },
        { art: "dw-afraid", text: "Dawud was startled. They said: don't be afraid. We're two people in a dispute. Judge between us with truth, and don't be unfair.", ayat: ["38:22"] },
        { art: "dw-ewes", text: "One said: this is my brother. He has ninety-nine ewes, and I have only one. And he said: give her to me, and he beat me in the argument.", ayat: ["38:23"] },
        { art: "dw-judge", text: "Dawud said: he has wronged you by asking to add your ewe to his. Many partners wrong each other, except those who believe and do good, and how few they are.", ayat: ["38:24"] },
        { art: "dw-repent", text: "Then Dawud realised that Allah had tested him. He asked his Lord to forgive him, fell down bowing, and turned to Allah. And Allah forgave him.", ayat: ["38:24", "38:25"] },
        { art: "dw-sajdah", text: "What the test was, the Quran doesn't say, and the tales told about it from Bani Isra'il can't be trusted. But we know this: the Prophet ﷺ made sajdah when he recited this verse of Surah Sad.", hadith: H("bukhari", 1069, "Sahih al-Bukhari 1069", "prostrat") },
      ],
    },
    {
      n: 9,
      title: "A Khalifah on Earth",
      ar: "إنا جعلناك خليفة في الأرض",
      scenes: [
        { art: "dw-khalifah", text: "Allah said: O Dawud, We have made you a khalifah on earth. So judge between people with the truth.", ayat: ["38:26"] },
        { art: "dw-desire", text: "And don't follow your own desires, or they will lead you away from Allah's path.", ayat: ["38:26"] },
        { art: "dw-field", text: "One night, a flock of sheep strayed into someone's field and ate it bare. The owners came to Dawud for judgment.", ayat: ["21:78"] },
        { art: "dw-son", text: "With Dawud sat his young son, Sulayman. Allah was a witness to their judgment.", ayat: ["21:78"] },
        { art: "dw-order", text: "We made Sulayman understand it. And to each of them We gave wisdom and knowledge. You'll hear how in the next story.", ayat: ["21:79"] },
        { art: "dw-heir", text: "And to Dawud We gave Sulayman. What an excellent servant! He always turned back to Allah.", ayat: ["38:30"] },
      ],
      game: "order",
      lesson: { text: "Dawud was a king, a soldier, a craftsman and a prophet, and Allah still told him: don't follow your desires. Power, talent and popularity are a test. Use them with justice.", ar: "فَاحْكُم بَيْنَ النَّاسِ بِالْحَقِّ", ref: "Surah Sad 38:26" },
    },
  ],
  ending: [
    { art: "dw-endstone", text: "A small army, a young man and one stone. Victory came by Allah's permission.", ayat: ["2:251"] },
    { art: "dw-endnight", text: "A king who fasted every other day, stood at night in prayer, and ate from his own work. Remember Our servant Dawud, a man of strength, who always turned back to Allah.", ayat: ["38:17"] },
    { art: "dw-endnext", text: "His son would rule after him. A king who heard the ants speak, spoke with a hoopoe, and commanded the wind…", ayat: ["27:16"] },
  ],
  next: { id: "sulayman", art: "nextsulayman", text: "A kingdom no one after him would have: wind, jinn, birds and a throne carried in the blink of an eye. This is the story of Sulayman…", ayat: ["38:35"] },
  play: {
    3: {
      title: "The river test",
      sub: "Talut's army was tested by a river. Self-control in small things matters. What would you do?",
      rounds: [
        { q: "You're fasting, it's hot, and your friends are drinking cold drinks right in front of you. What do you do?", options: [
          ["Stay strong, and wait for iftar", true, "Like those who crossed the river: control first, reward later."],
          ["Take one sip, nobody's watching", false, "Allah is always watching. The test is exactly when nobody else is."],
          ["Break the fast, it's too hard", false, "Most of Talut's army gave in. Be one of the few."],
        ] },
        { q: "You said you'd study for one hour before gaming. Thirty minutes in, you want to stop. What now?", options: [
          ["Finish the hour, then play", true, "Small promises to yourself build real strength."],
          ["Play now, study 'later'", false, "'Later' is where most plans drown."],
          ["Give up on studying today", false, "That's drinking the whole river."],
        ] },
        { q: "A friend says: 'just one look won't hurt' about something haram on their phone. What do you do?", options: [
          ["Look away and change the subject", true, "One handful was allowed. More than that was a fall."],
          ["Look once to see what it is", false, "The 'just once' sip was how most of them failed."],
          ["Look, and promise yourself it's the last time", false, "The test is now, not next time."],
        ] },
      ],
    },
    4: {
      title: "The du'a before battle",
      sub: "Build the du'a the believers made facing Jalut's army (2:250). Tap the Arabic words in order.",
      words: [["رَبَّنَا", "Our Lord"], ["أَفْرِغْ", "pour"], ["عَلَيْنَا", "on us"], ["صَبْرًا", "patience"], ["وَثَبِّتْ", "and make firm"], ["أَقْدَامَنَا", "our feet"], ["وَانصُرْنَا", "and help us"], ["عَلَى", "against"], ["الْقَوْمِ", "the people"], ["الْكَافِرِينَ", "who disbelieve"]],
      say: "Rabbana afrigh 'alayna sabran wa thabbit aqdamana wansurna 'alal-qawmil-kafirin.",
      meaning: "“Our Lord, pour upon us patience, make our feet firm, and give us victory over the disbelieving people.”",
    },
  },
  match: {
    6: {
      title: "The gifts of Dawud",
      sub: "Allah gave Dawud many gifts. Match each picture with its gift.",
      pairs: [["⛓️", "Soft iron"], ["🛡️", "Coats of armour"], ["⛰️", "Praising mountains"], ["🕊️", "Birds that gathered"], ["📜", "The Zabur"], ["👑", "Kingship"], ["⚖️", "Wise judgment"], ["🎙️", "A beautiful voice"]],
    },
  },
  order: [
    "Bani Isra'il ask their prophet for a king",
    "Allah sends Talut as king",
    "The Ark returns, carried by angels",
    "Most of the army drinks from the river",
    "The few make du'a before Jalut's army",
    "Dawud kills Jalut",
    "Allah makes iron soft for Dawud",
    "Two men climb the wall of his prayer room",
  ],
};
