// The story of Prophet Adam (peace be upon him), told in chapters of scenes.
// Each scene has our own short narration plus the real ayat (or a hadith) it is
// based on. The ayat are loaded from quran.com and the hadith from the hadith
// API and shown exactly as they are; the reference is always shown. We stay
// with the Quran and authentic hadith (as Ibn Kathir does when he grades
// reports) and leave out Isra'iliyyat details such as the serpent and the
// peacock, and names the Quran doesn't give (such as the names of the two sons).
// This file is also imported by the server to mark the quizzes.
//
// Scene "art" names match the animated scenes in Scenes.jsx.

// `api` is the number in the free hadith collection when it differs from the
// usual reference number (Sahih Muslim is numbered differently there).
const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });

export const ADAM = {
  id: "adam",
  title: "Adam",
  subtitle: "The first human, and the first prophet",
  sources: "Isra'iliyyat details (such as the serpent and the peacock) are left out, as Ibn Kathir advises.",
  chapters: [
    {
      n: 1,
      title: "Before Mankind",
      ar: "قبل البشر",
      scenes: [
        { art: "cosmos", text: "Long before any human walked the earth, Allah created the heavens and the earth. Everything that exists, He brought into being.", ayat: [] },
        { art: "lightborn", text: "He created the angels from light. The Prophet ﷺ told us that the angels were created from light, the jinn from smokeless fire, and Adam from what you have been told of.", hadith: H("muslim", 2996, "Sahih Muslim 2996", "light", 7495) },
        { art: "worship", text: "The angels worship Allah without tiring. They glorify Him night and day, and never slacken, and they never disobey His command.", ayat: ["21:19", "21:20"] },
        { art: "fireworld", text: "Before mankind, Allah had also created the jinn, from a scorching fire. They had free will, like us: some would obey, and some would not.", ayat: ["15:27"] },
        { art: "angels", text: "Then Allah told the angels: I am placing a khalifah, a successor, on the earth. The angels asked how this could be, when such a one might spread corruption, while they glorify Him. Allah answered: I know what you do not know.", ayat: ["2:30"] },
        { art: "wait", text: "A new creation was coming, unlike the angels and unlike the jinn: one with a body from the earth, a soul from Allah, and the freedom to choose.", ayat: [] },
      ],
      quiz: [
        ["What were the angels created from?", ["Clay", "Light", "Fire", "Water"], 1],
        ["What did Allah tell the angels He would place on the earth?", ["A khalifah (successor)", "A new angel", "A mountain of gold", "A great sea"], 0],
        ["What were the jinn created from?", ["Light", "Clay", "Fire", "Dust"], 2],
      ],
    },
    {
      n: 2,
      title: "From the Earth",
      ar: "من تراب الأرض",
      scenes: [
        { art: "handful", text: "Allah created Adam from a handful of earth gathered from all over the land. That is why his children come in every colour, and every nature: some gentle, some firm, some good, some not.", hadith: H("abudawud", 4693, "Sunan Abi Dawud 4693 · Sahih", "handful") },
        { art: "dust", text: "His beginning was dust. Allah needs nothing to create: He only says to a thing “Be”, and it is.", ayat: ["3:59"] },
        { art: "clay", text: "The dust was joined with water and became clay, sticky clay that holds its shape.", ayat: ["37:11"] },
        { art: "mud", text: "It became dark, altered mud, shaped and formed with care.", ayat: ["15:26"] },
        { art: "pottery", text: "Then the form was left to dry, until it was like pottery: hard clay that rings when it is struck.", ayat: ["55:14"] },
        { art: "roam", text: "While the form of Adam lay there, Iblis walked around it, looking at it. When he saw that it was hollow inside, he knew it was a creation that would not be able to control itself.", hadith: H("muslim", 2611, "Sahih Muslim 2611", "hollow", 6649) },
      ],
      game: "gather",
      lesson: {"text": "Allah made Adam from a handful of earth gathered from all over the land, so his children came in every colour, just like the earth. No colour is better than another. The best of people is the one most mindful of Allah.", "ar": "إِنَّ أَكْرَمَكُمْ عِندَ اللَّهِ أَتْقَاكُمْ", "ref": "Surah al-Hujurat 49:13 · the handful of earth: Sunan Abi Dawud 4693, sahih"},
      quiz: [
        ["Adam was created from earth taken from…", ["One single place", "All over the land", "The bottom of the sea", "The moon"], 1],
        ["What did the dry clay become like?", ["Glass", "Gold", "Pottery that rings when struck", "Ice"], 2],
        ["Who walked around Adam's form, looking at it?", ["Iblis", "An angel", "A lion", "No one"], 0],
      ],
    },
    {
      n: 3,
      title: "The Breath of Life",
      ar: "نفخ الروح",
      scenes: [
        { art: "spirit", text: "Allah had told the angels: when I have formed him and breathed into him of the soul I created, fall down before him in prostration.", ayat: ["15:28", "15:29"] },
        { art: "awaken", text: "Then the soul entered him, and the clay became a living man. Adam opened his eyes to a world he had never seen.", ayat: [] },
        { art: "sneeze", text: "The first thing Adam did was sneeze, and say: al-hamdu lillah, all praise is for Allah. And his Lord answered him with mercy.", hadith: H("tirmidhi", 3368, "Jami' at-Tirmidhi 3368 · Hasan", "sneez") },
        { art: "tall", text: "Adam was created tall, sixty cubits in height. His children have been growing shorter ever since.", hadith: H("bukhari", 3326, "Sahih al-Bukhari 3326", "60") },
        { art: "salam", text: "Allah told him to go and greet a gathering of angels and listen to their reply. He said: As-salamu alaykum. They replied: wa alaykum as-salam wa rahmatullah. It became the greeting of his children until the end of time.", hadith: H("bukhari", 3326, "Sahih al-Bukhari 3326", "salam") },
        { art: "friday", text: "And it was on a Friday that Adam was created. Friday, the Prophet ﷺ said, is the best day on which the sun rises.", hadith: H("muslim", 854, "Sahih Muslim 854", "friday", 1976) },
      ],
      quiz: [
        ["What did Adam say after he sneezed?", ["Subhan Allah", "Al-hamdu lillah", "Allahu akbar", "Nothing"], 1],
        ["How tall was Adam created?", ["Six feet", "Sixty cubits", "As tall as a tree", "As tall as a mountain"], 1],
        ["What greeting did Adam say to the angels?", ["Good morning", "Peace be upon you (As-salamu alaykum)", "Welcome", "Allahu akbar"], 1],
      ],
    },
    {
      n: 4,
      title: "The Names",
      ar: "الأسماء",
      scenes: [
        { art: "names", text: "Allah taught Adam the names of all things. Then He showed those things to the angels and asked them to tell Him their names, if they were truthful.", ayat: ["2:31"] },
        { art: "humble", text: "The angels answered with humility: Glory be to You. We have no knowledge except what You have taught us. You are the All-Knowing, the All-Wise.", ayat: ["2:32"] },
        { art: "knowledge", text: "Then Allah said: O Adam, tell them their names. And Adam named them, one by one, and the angels saw the wisdom in Allah's choice.", ayat: ["2:33"] },
        { art: "honour", text: "Knowledge was the honour Allah gave to mankind. To this day, He raises in rank those who believe and those who are given knowledge.", ayat: ["58:11"] },
      ],
      game: "memory",
      lesson: {"text": "Allah taught Adam the names of all things. Knowledge is a gift from Allah: it honoured Adam, so seek it, and thank the One who teaches.", "ar": "وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا", "ref": "Surah al-Baqarah 2:31"},
      quiz: [
        ["What did Allah teach Adam?", ["How to build houses", "The names of all things", "How to fly", "Poetry"], 1],
        ["What did the angels say when they were asked the names?", ["They knew all of them", "They only know what Allah has taught them", "They refused to answer", "They asked Iblis"], 1],
        ["Who told the angels the names?", ["Adam", "Iblis", "No one", "The stars"], 0],
      ],
    },
    {
      n: 5,
      title: "The Refusal",
      ar: "الإباء والاستكبار",
      scenes: [
        { art: "prostration", text: "The moment came. The angels prostrated, all of them together, out of obedience to Allah and honour for Adam. All except Iblis.", ayat: ["15:30", "15:31"] },
        { art: "pride", text: "Allah asked him what stopped him from prostrating when He commanded him. Iblis said: I am better than him. You created me from fire, and created him from clay.", ayat: ["7:12"] },
        { art: "rebel", text: "Iblis was not an angel. He was one of the jinn, and he chose to rebel against the command of his Lord.", ayat: ["18:50"] },
        { art: "expelled", text: "His pride brought him down. He was told to leave, disgraced, for there is no place there for the arrogant.", ayat: ["7:13"] },
        { art: "hourglass", text: "Instead of repenting, Iblis asked for time until the Day of Resurrection. He was given time, until a day already known.", ayat: ["15:36", "15:37", "15:38"] },
        { art: "vow", text: "Then he swore to sit in wait on the straight path, and to come at mankind from in front, from behind, from the right and from the left.", ayat: ["7:16", "7:17"] },
        { art: "shield", text: "But Allah answered: over My true servants you will have no authority, except those who choose to follow you.", ayat: ["15:42"] },
      ],
      game: "whispers",
      lesson: {"text": "Shaytan promised to come at us from every side. When a bad whisper comes, don't argue with it: seek refuge in Allah and move on.", "ar": "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ", "ref": "Surah al-A'raf 7:17 and 7:200"},
      quiz: [
        ["Who refused to prostrate to Adam?", ["The angels", "Iblis", "Adam's wife", "No one"], 1],
        ["Iblis was one of the…", ["Angels", "Jinn", "Humans", "Animals"], 1],
        ["Over whom will Shaytan have no authority?", ["No one", "Allah's true servants", "Only the angels", "The animals"], 1],
      ],
    },
    {
      n: 6,
      title: "The Garden",
      ar: "في الجنة",
      scenes: [
        { art: "pair", text: "From Adam, Allah created his wife, Hawwa, so that he would find peace and comfort with her. He was no longer alone.", ayat: ["7:189"] },
        { art: "garden", text: "They were told: live, you and your wife, in the Garden, and eat freely from it wherever you wish.", ayat: ["2:35"] },
        { art: "bliss", text: "In the Garden they would never be hungry, never be without clothing, never be thirsty, and never feel the heat of the sun.", ayat: ["20:118", "20:119"] },
        { art: "warning", text: "But they were warned: Iblis is an enemy to you and to your wife. Do not let him drive you out of the Garden, or you will suffer.", ayat: ["20:117"] },
        { art: "tree", text: "Everything was open to them except one thing: do not go near this one tree, or you will be among the wrongdoers.", ayat: ["7:19"] },
      ],
      quiz: [
        ["Why was Hawwa created for Adam?", ["To guard the Garden", "So he would find peace and comfort with her", "To name the animals", "To fight Iblis"], 1],
        ["What were Adam and his wife told not to do?", ["Leave the Garden", "Go near one tree", "Speak to the angels", "Sleep"], 1],
        ["What were they warned about?", ["That Iblis is their enemy", "That the rivers were dry", "That night would come", "Nothing"], 0],
      ],
    },
    {
      n: 7,
      title: "The Whisper and the Return",
      ar: "الوسوسة والتوبة",
      scenes: [
        { art: "whisper", text: "Then Shaytan began to whisper. Shall I show you the tree of eternity, he said, and a kingdom that never fades?", ayat: ["20:120"] },
        { art: "oath", text: "He told them their Lord had only forbidden the tree so they would not become angels or live forever, and he swore to them by Allah that he was a sincere adviser.", ayat: ["7:20", "7:21"] },
        { art: "forget", text: "Adam had been given a promise, but he forgot it, and he was not firm.", ayat: ["20:115"] },
        { art: "fall", text: "By deception, Shaytan brought them down. They ate from the tree, and at once they became aware of their bodies, and began covering themselves with leaves of the Garden.", ayat: ["7:22"] },
        { art: "call", text: "Then their Lord called to them: Did I not forbid you that tree, and tell you that Shaytan is a clear enemy to you?", ayat: [] },
        { art: "repent", text: "Unlike Iblis, they did not argue or blame. They turned straight back to their Lord: Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers.", ayat: ["7:23"] },
        { art: "accepted", text: "Adam received words from his Lord, and Allah accepted his repentance. He is the Accepting of repentance, the Most Merciful.", ayat: ["2:37"] },
      ],
      game: "order",
      lesson: {"text": "Adam and Hawwa slipped, then turned back to Allah straight away. Everyone makes mistakes. The best are those who say sorry to Allah quickly, with these very words.", "ar": "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", "ref": "Surah al-A'raf 7:23"},
      quiz: [
        ["What did Shaytan call the forbidden tree?", ["The tree of knowledge", "The tree of eternity", "The tree of light", "The tree of the sun"], 1],
        ["What did Adam and his wife do after their mistake?", ["Blamed Shaytan and argued", "Repented: “Our Lord, we have wronged ourselves…”", "Hid forever", "Did nothing"], 1],
        ["Did Allah accept Adam's repentance?", ["Yes, He is the Accepting of repentance", "No", "Only after 100 years", "We don't know"], 0],
      ],
    },
    {
      n: 8,
      title: "Life on Earth",
      ar: "الحياة على الأرض",
      scenes: [
        { art: "descent", text: "Then they were sent down to the earth. There they would have a place to settle and provision, for a time.", ayat: ["2:36"] },
        { art: "livedie", text: "On the earth you will live, Allah told them, and on it you will die, and from it you will be brought out again.", ayat: ["7:25"] },
        { art: "guidance", text: "And they were given a promise: guidance will come to you from Me. Whoever follows My guidance will have no fear, and will not grieve.", ayat: ["2:38"] },
        { art: "chosen", text: "Then his Lord chose him, turned to him in mercy, and guided him. Adam became the first of the prophets.", ayat: ["20:122"] },
        { art: "covenant", text: "Allah brought out from the children of Adam all of their descendants, and made them bear witness: Am I not your Lord? They all said: Yes, we bear witness.", ayat: ["7:172"] },
        { art: "earth", text: "From Adam and Hawwa, Allah spread out many men and women across the earth: every human who has ever lived.", ayat: ["4:1"] },
      ],
      quiz: [
        ["What did Allah promise as they went down to earth?", ["Guidance, and no fear or grief for those who follow it", "They would never return", "Nothing", "That Shaytan would be gone"], 0],
        ["What did all the descendants of Adam say when asked “Am I not your Lord?”", ["No", "Yes, we bear witness", "We don't know", "Nothing"], 1],
        ["Who came from Adam and Hawwa?", ["Only the prophets", "All of mankind", "The angels", "The jinn"], 1],
      ],
    },
    {
      n: 9,
      title: "The Two Sons",
      ar: "ابنا آدم",
      scenes: [
        { art: "offering", text: "Two of Adam's sons each brought an offering to Allah. It was accepted from one of them, and not from the other. The other said: I will kill you. His brother replied: Allah only accepts from those who fear Him.", ayat: ["5:27"] },
        { art: "brothers", text: "If you raise your hand to kill me, he said, I will not raise my hand to kill you. I fear Allah, the Lord of the worlds.", ayat: ["5:28"] },
        { art: "dark", text: "But his soul made the killing of his brother seem easy to him. He killed him, and became one of the losers.", ayat: ["5:30"] },
        { art: "crow", text: "Then Allah sent a crow, scratching at the ground, to show him how to cover his brother's body. Woe to me, he cried, could I not even be like this crow?", ayat: ["5:31"] },
        { art: "lives", text: "Because of this, Allah declared: whoever kills one innocent soul, it is as if he killed all of mankind. And whoever saves one life, it is as if he saved all of mankind.", ayat: ["5:32"] },
        { art: "first", text: "The Prophet ﷺ said that whenever a person is killed unjustly, a share of the burden falls on the first son of Adam, because he was the first to start killing.", hadith: H("bukhari", 3335, "Sahih al-Bukhari 3335", "first") },
      ],
      quiz: [
        ["From whom does Allah accept, as the good brother said?", ["Those who fear Him", "The strongest", "The oldest", "Everyone"], 0],
        ["What did Allah send to show the brother what to do?", ["An angel", "A crow", "A lion", "A storm"], 1],
        ["Saving one life is as if you saved…", ["One person only", "All of mankind", "Your family", "Nothing"], 1],
      ],
    },
  ],
  ending: [
    { art: "chosenline", text: "Allah chose Adam above the worlds, along with Nuh, the family of Ibrahim and the family of 'Imran. He taught his children to worship their Lord, and lived out his life on the earth.", ayat: ["3:33"] },
    { art: "heaven", text: "On the night of the Mi'raj, the Prophet ﷺ met Adam in the first heaven. On his right were the souls of his children bound for Paradise, and he smiled; on his left, those bound for the Fire, and he wept.", hadith: H("bukhari", 349, "Sahih al-Bukhari 349", "adam") },
    { art: "lesson", text: "Iblis fell through pride and never turned back. Adam slipped, then repented at once. The Prophet ﷺ said: every child of Adam makes mistakes, and the best of those who make mistakes are those who repent.", hadith: H("tirmidhi", 2499, "Jami' at-Tirmidhi 2499 · Hasan", "repent") },
  ],
  next: { id: "idris", art: "next", text: "Generations passed, and the children of Adam filled the earth. Then came a man of truth, whom Allah raised to a high station…", ayat: ["19:56", "19:57"] },
  // The "order" game: the events of the story, in the right order.
  order: [
    "Allah tells the angels about the khalifah",
    "Adam is formed from clay",
    "The soul is breathed into Adam",
    "Allah teaches Adam the names",
    "Iblis refuses to prostrate",
    "Shaytan whispers about the tree",
    "Adam and Hawwa repent",
  ],
  // The "memory" game: things to match with their names.
  names: [["☀️", "Sun"], ["🌙", "Moon"], ["⭐", "Star"], ["🌳", "Tree"], ["⛰️", "Mountain"], ["🌊", "Sea"], ["🐦", "Bird"], ["💧", "Water"]],
};


