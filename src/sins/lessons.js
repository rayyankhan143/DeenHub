// Sins lessons for children: short animated videos for the big ones, and
// one-card stories for the small slips. Parents can share any of them with a
// child from /sins or the Family page (family task kind "sin", ref = id); the
// task ticks itself when the child finishes watching or reading.
//
// The stories are MADE UP (written with AI) and say so on screen. Only the
// Quran and hadith in them are real: ayat are fetched live from quran.com with
// Alafasy's recitation, and hadith Arabic is copied exactly from the
// fawazahmed0 hadith-api, always with the reference. Tone (owner's rule): help
// the child understand, never scare them off. Every video ends with
// saying sorry to Allah, fixing it, and a fair real-life consequence from the
// parent (no shouting, no hitting).
//
// A video shot:
//   say    narration (recorded by the narration Action, like the Surprise videos)
//   ar     { ayat: ["17:23"], ref } or { text, en, ref } (exact hadith Arabic)
//   at     the place: living | kitchen | bedroom | classroom | yard | shop |
//          street | mosque | garden | night | glow
//   cam    in | out | left | right | up | down | still
//   cast   people: P(who, x, { to, pose, arms, flip, walk, s, glasses }) who = boy | girl |
//          boy2 | girl2 | mum | dad | teacher | grandpa | shopkeeper
//   props  things: O(what, x, y, { to, s, fall })
//   fx     "rain" | "glow" | "hearts" | "sparkle" | "shake" | "stars" |
//          T(x, y, "🍪") thought bubble | S(x, y) speech bubble
// This file is also read by scripts/surprise.mjs, so it holds data only.

const P = (k, x, o = {}) => ({ k, x, ...o });
const O = (p, x, y, o = {}) => ({ p, x, y, ...o });
const T = (x, y, icon) => ({ think: icon, x, y });
const S = (x, y) => ({ speak: true, x, y });

export const MADE_UP = "Made-up story · written with AI";

export const SIN_VIDEOS = [
  {
    id: "lying",
    title: "The Broken Vase",
    sin: "Lying",
    icon: "🤥",
    kind: "Lying",
    ar: "الصِّدْقُ",
    mood: "light",
    lesson: "A lie can feel like an escape, but it sits heavy on the heart. Telling the truth is brave, and Allah loves it.",
    sources: ["Sahih al-Bukhari 6094"],
    talk: ["Why did Zayd feel heavy inside after the lie?", "What would you do if you broke something by accident?"],
    shots: [
      { at: "living", cam: "right", say: "This is Zayd. Mum had told him: no ball games inside the house.", cast: [P("boy", 500, { to: 760, walk: true })], props: [O("ball", 640, 790, { bounce: true }), O("vase", 1180, 600)] },
      { at: "living", cam: "in", say: "But the ball bounced. And bounced. And then, crash! Mum's favourite vase fell and broke.", cast: [P("boy", 700, { pose: "cover" })], props: [O("ball", 1100, 780), O("broken", 1180, 812)], fx: ["shake"] },
      { at: "living", cam: "left", say: "Mum came running. Zayd, what happened?", cast: [P("mum", 1260, { to: 1050, walk: true, flip: true }), P("boy", 650)], props: [O("broken", 900, 812), O("cat", 360, 812)], fx: [S(1050, 470)] },
      { at: "living", cam: "in", say: "Zayd was scared. The words just came out: It was the cat!", cast: [P("boy", 700, { arms: "reach" })], props: [O("cat", 380, 812)], fx: [T(800, 420, "😨"), S(720, 520)] },
      { at: "bedroom", cam: "down", say: "That night, Zayd could not sleep. The lie felt heavy, like a stone inside his chest.", cast: [P("boy", 800, { pose: "sit" })], fx: ["rain", "stars"] },
      { at: "glow", say: "He remembered what the Prophet ﷺ said:", ar: { text: "إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ، وَإِنَّ الرَّجُلَ لَيَصْدُقُ حَتَّى يَكُونَ صِدِّيقًا، وَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ، وَإِنَّ الرَّجُلَ لَيَكْذِبُ، حَتَّى يُكْتَبَ عِنْدَ اللَّهِ كَذَّابًا", en: "Truthfulness leads to righteousness, and righteousness leads to Paradise. A man keeps telling the truth until he becomes truthful. Lying leads to wickedness, and wickedness leads to the Fire, and a man keeps lying until he is written before Allah as a liar.", ref: "Sahih al-Bukhari 6094" } },
      { at: "kitchen", cam: "in", say: "In the morning, Zayd walked to Mum. It was me, not the cat. I broke it, and I lied. I'm sorry.", cast: [P("boy", 600, { to: 720, walk: true }), P("mum", 1000, { flip: true })], fx: [S(720, 560)] },
      { at: "kitchen", cam: "still", say: "Mum hugged him. Thank you for telling me. A vase can be glued, but a lie breaks trust, and Allah writes down every word.", cast: [P("boy", 760), P("mum", 900, { flip: true, arms: "give" })], fx: ["hearts"] },
      { at: "kitchen", cam: "out", say: "So the fair thing is this: no ball inside for a week, and you help me pay for a new vase from your pocket money.", cast: [P("boy", 700), P("mum", 960, { flip: true })], props: [O("coins", 820, 780)] },
      { at: "night", cam: "up", say: "Zayd asked Allah to forgive him. And the heavy stone was gone. Telling the truth is brave.", cast: [P("boy", 800, { pose: "dua" })], fx: ["glow", "sparkle"] },
    ],
  },
  {
    id: "stealing",
    title: "The Sweet in the Pocket",
    sin: "Stealing",
    icon: "🍬",
    kind: "Stealing",
    ar: "الأَمَانَةُ",
    mood: "gold",
    lesson: "Taking what isn't yours, even something small, is stealing. Give it back, say sorry, and Allah turns to the one who repents.",
    sources: ["Sahih al-Bukhari 2475", "Quran 5:39"],
    talk: ["Was it still stealing even though the sweet was small? Why?", "How did Amina fix what she did?"],
    shots: [
      { at: "shop", cam: "right", say: "Amina went to the corner shop with her dad. Rows and rows of colourful sweets.", cast: [P("dad", 420, { to: 560, walk: true }), P("girl", 560, { to: 700, walk: true }), P("shopkeeper", 1240, { flip: true })], props: [O("sweets", 980, 700)] },
      { at: "shop", cam: "in", say: "She wanted the strawberry ones. But she had no money left.", cast: [P("girl", 860)], props: [O("sweets", 1000, 700)], fx: [T(860, 420, "🍬")] },
      { at: "shop", cam: "in", say: "Nobody was looking. Quickly, she slipped one into her pocket.", cast: [P("girl", 900, { arms: "reach" }), P("dad", 300, { flip: true })], props: [O("sweets", 1000, 700)] },
      { at: "living", cam: "left", say: "At home, Dad found the wrapper. Amina, where did this come from?", cast: [P("dad", 1000, { flip: true, arms: "give" }), P("girl", 700)], props: [O("wrapper", 960, 640)], fx: [S(1000, 460)] },
      { at: "living", cam: "in", say: "Amina looked at her shoes. I took it, she whispered. It was only one.", cast: [P("girl", 760, { pose: "cover" })], fx: ["rain"] },
      { at: "glow", say: "Dad sat down with her. Stealing is a big sin, even a small sweet. The Prophet ﷺ said:", ar: { text: "وَلاَ يَسْرِقُ حِينَ يَسْرِقُ وَهْوَ مُؤْمِنٌ", en: "…and a thief is not a believer at the time he is stealing.", ref: "Sahih al-Bukhari 2475" } },
      { at: "glow", say: "But Allah also says that whoever repents and puts things right, Allah turns to them.", ar: { ayat: ["5:39"], ref: "Surah al-Ma'idah 5:39" } },
      { at: "living", cam: "still", say: "So we go back. You pay from your money box, and you say sorry to the shopkeeper yourself.", cast: [P("dad", 980, { flip: true }), P("girl", 720)], props: [O("piggy", 840, 790)] },
      { at: "shop", cam: "in", say: "Her voice was shaky. I took a sweet. Here is the money. I'm sorry. The shopkeeper smiled: Thank you for your honesty.", cast: [P("girl", 760, { arms: "give" }), P("shopkeeper", 1040, { flip: true })], props: [O("coins", 900, 690)], fx: ["hearts"] },
      { at: "street", cam: "out", say: "Walking home, Amina felt lighter than ever. Honest hands are clean hands.", cast: [P("dad", 600, { to: 900, walk: true }), P("girl", 720, { to: 1020, walk: true })], fx: ["sparkle"] },
    ],
  },
  {
    id: "parents",
    title: "Not Now, Mum!",
    sin: "Disobeying parents",
    icon: "🙉",
    kind: "Disobeying parents",
    ar: "بِرُّ الْوَالِدَيْنِ",
    mood: "light",
    lesson: "Allah tells us not even to say \"uff\" to our parents. Kindness to them is one of the most loved deeds.",
    sources: ["Quran 17:23", "Sahih al-Bukhari 5976"],
    talk: ["What is one way you can help your mum or dad today?", "How do you think Mum felt when Omar shouted?"],
    shots: [
      { at: "living", cam: "in", say: "Omar was on level nine of his game. Nothing else in the world mattered.", cast: [P("boy2", 760, { pose: "sit" })], props: [O("tablet", 820, 700)] },
      { at: "living", cam: "left", say: "Mum came in with heavy shopping bags. Omar, can you help me carry these, please?", cast: [P("mum", 1260, { to: 1060, walk: true, flip: true, arms: "carry" }), P("boy2", 700, { pose: "sit" })], props: [O("bags", 1120, 800)], fx: [S(1060, 470)] },
      { at: "living", cam: "in", say: "Uff, not now! Omar shouted, without looking up.", cast: [P("boy2", 760, { pose: "sit" })], props: [O("tablet", 820, 700)], fx: ["shake", S(780, 560)] },
      { at: "kitchen", cam: "still", say: "Mum carried the bags alone. She didn't say anything. But she looked very tired, and a little sad.", cast: [P("mum", 900, { arms: "carry" })], props: [O("bags", 980, 800)], fx: ["rain"] },
      { at: "living", cam: "in", say: "Later, Dad sat next to Omar. Do you know what Allah says about parents?", cast: [P("dad", 950, { pose: "sit", flip: true }), P("boy2", 700, { pose: "sit" })], fx: [S(950, 560)] },
      { at: "glow", ar: { ayat: ["17:23"], ref: "Surah al-Isra' 17:23" } },
      { at: "glow", say: "And the Prophet ﷺ named disobeying parents among the very biggest sins, right after worshipping others with Allah.", ar: { text: "الإِشْرَاكُ بِاللَّهِ، وَعُقُوقُ الْوَالِدَيْنِ", en: "Associating partners with Allah, and being undutiful to one's parents.", ref: "Sahih al-Bukhari 5976" } },
      { at: "living", cam: "still", say: "Dad said: so the tablet rests tonight. And there is something better you can do.", cast: [P("dad", 980, { flip: true }), P("boy2", 700)], props: [O("tablet", 1100, 640)] },
      { at: "kitchen", cam: "in", say: "Omar made Mum a cup of tea. I'm sorry I shouted, Mum. Next time, I'll help straight away.", cast: [P("boy2", 700, { to: 800, walk: true, arms: "give" }), P("mum", 1020, { flip: true })], props: [O("tea", 880, 640)], fx: ["hearts"] },
      { at: "night", cam: "up", say: "Mum smiled and made du'a for him. A parent's smile is a door to Jannah.", cast: [P("mum", 900, { pose: "dua", flip: true }), P("boy2", 700)], fx: ["glow", "sparkle"] },
    ],
  },
  {
    id: "backbiting",
    title: "Whispers at Lunch",
    sin: "Backbiting",
    icon: "🤫",
    kind: "Backbiting",
    ar: "الْغِيبَةُ",
    mood: "dust",
    lesson: "Backbiting is saying something about someone behind their back that they would not like. Speak about people only as you'd want them to speak about you.",
    sources: ["Quran 49:12", "Sahih Muslim 2589 (what backbiting is)"],
    talk: ["Is it backbiting if the thing you say is true?", "What can you do when friends start talking about someone who isn't there?"],
    shots: [
      { at: "classroom", cam: "right", say: "At lunch, Sara sat with her friends. Hana was sitting on her own, across the room.", cast: [P("girl", 520), P("girl2", 680, { flip: true }), P("girl2", 1280, { pose: "sit", s: 0.62 })] },
      { at: "classroom", cam: "in", say: "Sara leaned in and whispered: Did you see Hana's lunch? It smells so weird. And her shoes are so old.", cast: [P("girl", 620, { arms: "reach" }), P("girl2", 760, { flip: true })], fx: [S(620, 560)] },
      { at: "classroom", cam: "in", say: "Everybody giggled. Then Hana walked past. She had heard everything.", cast: [P("girl2", 980, { to: 1300, walk: true })], fx: ["rain"] },
      { at: "bedroom", cam: "down", say: "At home, Sara told Mum. But it's true, Mum. Her shoes really are old.", cast: [P("girl", 700, { pose: "sit" }), P("mum", 960, { flip: true })], fx: [S(720, 560)] },
      { at: "living", cam: "in", say: "Mum said: the Prophet ﷺ taught that backbiting is saying something true about someone that they would dislike. If it isn't true, it is even worse.", cast: [P("mum", 900, { pose: "sit", flip: true }), P("girl", 680, { pose: "sit" })] },
      { at: "glow", say: "Allah describes backbiting in a way we never forget:", ar: { ayat: ["49:12"], ref: "Surah al-Hujurat 49:12" } },
      { at: "living", cam: "still", say: "So tomorrow, Mum said, you will say sorry to Hana. And for one week, no phone chats with that group.", cast: [P("mum", 920, { flip: true }), P("girl", 700)], props: [O("phone", 1060, 640)] },
      { at: "classroom", cam: "in", say: "Next day, Sara sat beside Hana. I said unkind things about you. I'm really sorry. Can I sit with you?", cast: [P("girl", 700, { pose: "sit", s: 0.62 }), P("girl2", 900, { pose: "sit", s: 0.62, flip: true })], fx: [S(700, 620)] },
      { at: "yard", cam: "out", say: "Hana's lunch was her grandmother's recipe. Sara tried some. It was delicious. A kind tongue makes friends.", cast: [P("girl", 700), P("girl2", 880, { flip: true })], fx: ["hearts", "sparkle"] },
    ],
  },
  {
    id: "cheating",
    title: "Eyes on Another Paper",
    sin: "Cheating",
    icon: "📝",
    kind: "Cheating",
    ar: "مَنْ غَشَّ",
    mood: "light",
    lesson: "Cheating steals a mark you didn't earn. An honest 6 out of 10 is worth more than a cheated 10.",
    sources: ["Jami' at-Tirmidhi 1315 · Sahih"],
    talk: ["Why did Bilal feel empty with full marks?", "What could Bilal do before the next test?"],
    shots: [
      { at: "bedroom", cam: "in", say: "The night before the spelling test, Bilal played games instead of studying.", cast: [P("boy", 700, { pose: "sit" })], props: [O("tablet", 760, 700), O("book", 1040, 760)], fx: ["stars"] },
      { at: "classroom", cam: "in", say: "In the test, his mind went blank. Then he noticed his friend's paper, right there.", cast: [P("boy", 680, { pose: "sit", s: 0.62 }), P("boy2", 920, { pose: "sit", s: 0.62 })], props: [O("paper", 680, 720), O("paper", 920, 720)], fx: [T(680, 440, "❓")] },
      { at: "classroom", cam: "in", say: "He peeked, and copied. One word. Then another. Then all of them.", cast: [P("boy", 700, { pose: "sit", s: 0.62, arms: "reach" }), P("boy2", 920, { pose: "sit", s: 0.62 })], props: [O("paper", 700, 720)] },
      { at: "classroom", cam: "still", say: "Ten out of ten! But Bilal didn't feel happy. The mark wasn't really his.", cast: [P("boy", 760)], props: [O("star", 760, 460)], fx: ["rain"] },
      { at: "classroom", cam: "left", say: "The teacher noticed both papers had the same mistake. Bilal, can we talk?", cast: [P("teacher", 1060, { flip: true }), P("boy", 760)], fx: [S(1060, 470)] },
      { at: "glow", say: "The Prophet ﷺ once found a seller hiding wet grain under the dry. He said:", ar: { text: "مَنْ غَشَّ فَلَيْسَ مِنَّا", en: "Whoever cheats is not one of us.", ref: "Jami' at-Tirmidhi 1315 · Sahih" } },
      { at: "classroom", cam: "in", say: "Bilal told the truth. The teacher said: your mark becomes zero, and you take the test again on Friday.", cast: [P("teacher", 1000, { flip: true }), P("boy", 760, { pose: "cover" })], props: [O("paper", 880, 700)] },
      { at: "bedroom", cam: "in", say: "That week, Bilal studied every evening with Dad. Letter by letter.", cast: [P("boy", 700, { pose: "sit" }), P("dad", 980, { pose: "sit", flip: true })], props: [O("book", 840, 760)] },
      { at: "classroom", cam: "out", say: "On Friday he got seven out of ten. Seven, all his own. It was the best mark he ever had.", cast: [P("boy", 760, { arms: "raise" })], props: [O("star", 760, 440)], fx: ["sparkle", "hearts"] },
    ],
  },
  {
    id: "mocking",
    title: "The Boy with Big Glasses",
    sin: "Bullying and making fun",
    icon: "😢",
    kind: "Mocking and bullying",
    ar: "لَا يَسْخَرْ قَوْمٌ",
    mood: "dust",
    lesson: "Making fun of someone can hurt them deeply. Perhaps they are better than us with Allah. A Muslim is someone others are safe from.",
    sources: ["Quran 49:11", "Sahih al-Bukhari 10"],
    talk: ["Is it still bullying if you only laugh and don't say anything?", "What can you do when you see someone being teased?"],
    shots: [
      { at: "yard", cam: "right", say: "A new boy joined the school. He wore very big, very round glasses.", cast: [P("boy2", 520, { to: 760, walk: true, glasses: true })] },
      { at: "yard", cam: "in", say: "Some boys pointed and laughed: Four eyes! Owl face! Hamza laughed too, louder than anyone.", cast: [P("boy", 1000, { arms: "raise", flip: true }), P("boy", 1180, { flip: true, s: 0.66 }), P("boy2", 620, { glasses: true })], fx: [S(1000, 520)] },
      { at: "yard", cam: "still", say: "The new boy sat alone by the wall, holding his glasses in his hands.", cast: [P("boy2", 760, { pose: "sit", glasses: true })], fx: ["rain"] },
      { at: "classroom", cam: "in", say: "The teacher saw it all. Hamza, come and sit with me for a moment.", cast: [P("teacher", 1000, { flip: true, pose: "sit" }), P("boy", 760)], fx: [S(1000, 560)] },
      { at: "glow", say: "Allah says, do not let any people mock others. Perhaps they are better than them.", ar: { ayat: ["49:11"], ref: "Surah al-Hujurat 49:11" } },
      { at: "glow", say: "And the Prophet ﷺ said:", ar: { text: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ", en: "A Muslim is the one from whose tongue and hand the Muslims are safe.", ref: "Sahih al-Bukhari 10" } },
      { at: "classroom", cam: "still", say: "The teacher said: your break time tomorrow is with me. And you'll think about how to put this right.", cast: [P("teacher", 1000, { flip: true }), P("boy", 760, { pose: "cover" })] },
      { at: "yard", cam: "in", say: "Next day, Hamza walked up to the new boy. I'm sorry I laughed at you. I'm Hamza. Want to play football?", cast: [P("boy", 600, { to: 720, walk: true, arms: "give" }), P("boy2", 960, { flip: true, glasses: true })], props: [O("ball", 840, 800)], fx: [S(720, 560)] },
      { at: "yard", cam: "out", say: "His name was Yahya, and he was the best goalkeeper in the school. Those big glasses saw every ball.", cast: [P("boy", 600, { arms: "raise" }), P("boy2", 1000, { arms: "raise", flip: true, glasses: true })], props: [O("ball", 800, 600)], fx: ["sparkle", "hearts"] },
    ],
  },
  {
    id: "bad-words",
    title: "The Word That Slipped",
    sin: "Bad words",
    icon: "🤬",
    kind: "Bad words and swearing",
    ar: "قُلْ خَيْرًا",
    mood: "night",
    lesson: "Words are like arrows: once they fly, they can't come back. A believer doesn't curse or use foul words.",
    sources: ["Jami' at-Tirmidhi 1977 · Sahih", "Sahih al-Bukhari 6114 (the strong one)"],
    talk: ["What can you do instead when you feel really angry?", "Where do bad words usually come from? How can we keep away from them?"],
    shots: [
      { at: "bedroom", cam: "in", say: "Ali played an online game. The players in it used ugly words, all the time.", cast: [P("boy", 760, { pose: "sit" })], props: [O("tablet", 820, 700)], fx: [S(1100, 380)] },
      { at: "living", cam: "right", say: "One day, his little brother knocked over his tower of blocks.", cast: [P("boy", 600), P("boy2", 900, { s: 0.55, flip: true })], props: [O("blocks", 760, 800, { fall: true })], fx: ["shake"] },
      { at: "living", cam: "in", say: "And out it came. A bad word from the game. His brother's eyes went wide.", cast: [P("boy", 700, { arms: "raise" }), P("boy2", 940, { s: 0.55, flip: true, pose: "cover" })], fx: [S(720, 520)] },
      { at: "living", cam: "left", say: "Dad heard it from the kitchen door. Ali froze.", cast: [P("dad", 1250, { flip: true }), P("boy", 700)] },
      { at: "living", cam: "in", say: "Dad didn't shout. He knelt down. Ali, where did you learn that word?", cast: [P("dad", 960, { pose: "sit", flip: true }), P("boy", 720)], fx: [S(960, 560)] },
      { at: "glow", say: "The Prophet ﷺ said:", ar: { text: "لَيْسَ الْمُؤْمِنُ بِالطَّعَّانِ وَلاَ اللَّعَّانِ وَلاَ الْفَاحِشِ وَلاَ الْبَذِيءِ", en: "The believer does not insult, nor curse, nor is he obscene or foul-mouthed.", ref: "Jami' at-Tirmidhi 1977 · Sahih" } },
      { at: "living", cam: "still", say: "That game is gone for a week, Dad said. A game that fills your mouth with ugly words isn't worth it.", cast: [P("dad", 980, { flip: true }), P("boy", 720)], props: [O("tablet", 1100, 640)] },
      { at: "living", cam: "in", say: "And when you're angry? Dad said: the strong one is the one who controls himself when angry. Breathe, and say: a'udhu billah.", cast: [P("dad", 980, { flip: true }), P("boy", 720, { pose: "dua" })] },
      { at: "living", cam: "out", say: "Ali said sorry to his brother. Then they built the tower again, taller than before.", cast: [P("boy", 640, { pose: "sit" }), P("boy2", 900, { s: 0.55, flip: true })], props: [O("blocks", 780, 800)], fx: ["hearts", "sparkle"] },
    ],
  },
  {
    id: "promises",
    title: "I Promise, Tomorrow",
    sin: "Breaking promises",
    icon: "🤞",
    kind: "Breaking promises",
    ar: "إِذَا وَعَدَ",
    mood: "light",
    lesson: "A promise is a trust. Only promise what you mean to do, say in sha Allah, and then keep it.",
    sources: ["Sahih al-Bukhari 33"],
    talk: ["How did Noor feel each time Maryam didn't come?", "What promise can you keep this week?"],
    shots: [
      { at: "yard", cam: "right", say: "Maryam borrowed Noor's favourite book. I promise I'll give it back tomorrow!", cast: [P("girl", 640), P("girl2", 900, { flip: true, arms: "give" })], props: [O("book", 780, 620)], fx: [S(640, 560)] },
      { at: "bedroom", cam: "in", say: "Tomorrow came. Maryam forgot. Then the next day, she forgot again.", cast: [P("girl", 760, { pose: "sit" })], props: [O("book", 1060, 760), O("clock", 400, 380)] },
      { at: "yard", cam: "in", say: "Noor asked: Where's my book? Sorry, I promise tomorrow! Maryam said, for the fourth time.", cast: [P("girl", 640), P("girl2", 900, { flip: true })], fx: [S(900, 520), S(640, 560)] },
      { at: "yard", cam: "still", say: "Noor walked away quietly. She didn't believe Maryam's promises any more.", cast: [P("girl2", 900, { to: 1300, walk: true }), P("girl", 600)], fx: ["rain"] },
      { at: "living", cam: "in", say: "Mum found the book under Maryam's bed. Whose is this?", cast: [P("mum", 980, { flip: true, arms: "give" }), P("girl", 700)], props: [O("book", 900, 640)], fx: [S(980, 470)] },
      { at: "glow", say: "Mum told her what the Prophet ﷺ said about three bad signs:", ar: { text: "آيَةُ الْمُنَافِقِ ثَلاَثٌ إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ", en: "The signs of a hypocrite are three: when he speaks, he lies; when he promises, he breaks it; and when he is trusted, he betrays.", ref: "Sahih al-Bukhari 33" } },
      { at: "living", cam: "still", say: "So, Mum said, you'll take it back today, before you play. And no borrowing anything for two weeks.", cast: [P("mum", 980, { flip: true }), P("girl", 700)] },
      { at: "street", cam: "right", say: "Maryam ran all the way to Noor's house. Here's your book. I'm sorry I kept breaking my promise.", cast: [P("girl", 500, { to: 760, walk: true, arms: "give" }), P("girl2", 1000, { flip: true })], props: [O("book", 880, 640)] },
      { at: "yard", cam: "out", say: "From then on, Maryam promised less, said in sha Allah, and kept every word.", cast: [P("girl", 700), P("girl2", 900, { flip: true })], fx: ["hearts", "sparkle"] },
    ],
  },
  {
    id: "salah",
    title: "Just Five More Minutes",
    sin: "Missing salah",
    icon: "⏰",
    kind: "Missing salah",
    ar: "الصَّلَاةُ",
    mood: "dust",
    lesson: "Salah is not a chore between games: it is our meeting with Allah, five times a day. Pray it on time, and if one is missed, make it up straight away.",
    sources: ["Quran 20:14", "Sahih al-Bukhari 528"],
    talk: ["What makes it hard to pray on time? How can we fix that together?", "What did the river in the hadith mean?"],
    shots: [
      { at: "living", cam: "in", say: "The adhan for Asr sounded from the mosque. Ibrahim was building a castle in his game.", cast: [P("boy2", 760, { pose: "sit" })], props: [O("tablet", 820, 700)], fx: [S(1300, 300)] },
      { at: "living", cam: "still", say: "Just five more minutes, he said. Then another five. And another.", cast: [P("boy2", 760, { pose: "sit" })], props: [O("tablet", 820, 700), O("clock", 1200, 380)] },
      { at: "mosque", cam: "down", say: "The sun turned orange. Then it went down. The adhan for Maghrib began. Asr was gone.", fx: ["stars"] },
      { at: "living", cam: "in", say: "Ibrahim felt a sinking feeling. He had chosen a game over Allah.", cast: [P("boy2", 760, { pose: "cover" })], fx: ["rain"] },
      { at: "living", cam: "left", say: "Dad sat with him. Salah isn't a chore. It's our meeting with Allah, who gave us everything.", cast: [P("dad", 980, { pose: "sit", flip: true }), P("boy2", 720, { pose: "sit" })], fx: [S(980, 560)] },
      { at: "glow", say: "Allah says to establish prayer for His remembrance.", ar: { ayat: ["20:14"], ref: "Surah Taha 20:14" } },
      { at: "glow", say: "And the Prophet ﷺ said that the five prayers are like a river by your door, where you wash five times a day, until no dirt is left.", ar: { text: "فَذَلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهَا الْخَطَايَا", en: "That is the example of the five prayers: with them Allah wipes away sins.", ref: "Sahih al-Bukhari 528" } },
      { at: "living", cam: "still", say: "Dad said: first, we pray the Asr you missed, right now. And the game is only allowed after a prayer, never before it.", cast: [P("dad", 980, { flip: true }), P("boy2", 720)], props: [O("mat", 840, 812)] },
      { at: "mosque", cam: "in", say: "Ibrahim prayed Asr, then Maghrib, standing beside his dad.", cast: [P("dad", 900, { pose: "dua" }), P("boy2", 700, { pose: "dua" })], props: [O("mat", 800, 812)], fx: ["glow"] },
      { at: "night", cam: "up", say: "And he set an alarm with a new name: Meet Allah. The best appointment of the day.", cast: [P("boy2", 800)], props: [O("clock", 960, 560)], fx: ["sparkle"] },
    ],
  },
  {
    id: "jealousy",
    title: "The Shiny New Bicycle",
    sin: "Jealousy",
    icon: "😒",
    kind: "Jealousy (hasad)",
    ar: "لَا تَحَاسَدُوا",
    mood: "light",
    lesson: "Jealousy wishes good things away from others. Instead, say ma sha Allah, ask Allah for good for yourself, and be happy for your brother or sister.",
    sources: ["Sahih al-Bukhari 6065"],
    talk: ["What is the difference between wanting something and wishing someone else loses it?", "What can you say when a friend gets something nice?"],
    shots: [
      { at: "street", cam: "right", say: "Noor's cousin Layla came round on a shiny new bicycle, with a bell and a basket.", cast: [P("girl2", 400, { to: 760, walk: true }), P("girl", 1100, { flip: true })], props: [O("bike", 560, 790, { to: 920 })] },
      { at: "street", cam: "in", say: "Everyone crowded around it. Noor felt hot and prickly inside.", cast: [P("girl", 1000, { flip: true, arms: "cover" })], props: [O("bike", 760, 790)], fx: [T(1000, 420, "😠")] },
      { at: "street", cam: "in", say: "She thought: I wish it was mine. I wish hers would break.", cast: [P("girl", 900, { flip: true })], props: [O("bike", 700, 790)], fx: [T(900, 420, "🚲")] },
      { at: "yard", cam: "still", say: "When nobody was looking, Noor let the air out of the front tyre.", cast: [P("girl", 820, { arms: "reach" })], props: [O("bike", 700, 790)], fx: ["shake"] },
      { at: "yard", cam: "in", say: "Layla came back and saw it. Her face fell. Mum saw Noor's guilty face, and knew.", cast: [P("girl2", 640), P("girl", 880, { flip: true, pose: "cover" }), P("mum", 1200, { flip: true })], props: [O("bike", 760, 790)], fx: ["rain"] },
      { at: "glow", say: "Mum said, the Prophet ﷺ told us:", ar: { text: "لاَ تَبَاغَضُوا، وَلاَ تَحَاسَدُوا، وَلاَ تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا", en: "Do not hate one another, do not envy one another, do not turn your backs on one another, and be, O servants of Allah, brothers.", ref: "Sahih al-Bukhari 6065" } },
      { at: "yard", cam: "still", say: "So you'll pump the tyre back up, Mum said, and say sorry. And no bike ride for you this weekend.", cast: [P("mum", 1000, { flip: true }), P("girl", 760)], props: [O("bike", 600, 790)] },
      { at: "yard", cam: "in", say: "Noor pumped and pumped. Sorry, Layla. Your bike is beautiful. Ma sha Allah.", cast: [P("girl", 760, { arms: "reach" }), P("girl2", 1000, { flip: true })], props: [O("bike", 620, 790)], fx: [S(760, 560)] },
      { at: "street", cam: "out", say: "Layla smiled. Want a ride? Turns out, sharing joy feels better than any bicycle.", cast: [P("girl", 640, { to: 900, walk: true }), P("girl2", 500, { to: 760, walk: true })], props: [O("bike", 600, 790, { to: 860 })], fx: ["hearts", "sparkle"] },
    ],
  },
  {
    id: "arrogance",
    title: "The Fastest Boy in School",
    sin: "Showing off and pride",
    icon: "😤",
    kind: "Pride and showing off",
    ar: "وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا",
    mood: "dust",
    lesson: "Every talent is a gift from Allah. Pride makes us look down on people; humility makes us lift them up.",
    sources: ["Quran 31:18"],
    talk: ["What gift has Allah given you? How can you use it to help someone?", "How did the other children feel when Talha laughed?"],
    shots: [
      { at: "yard", cam: "right", say: "Talha won every race on sports day. He was the fastest boy in school.", cast: [P("boy", 300, { to: 1100, walk: true }), P("boy2", 200, { to: 800, walk: true, s: 0.66 })] },
      { at: "yard", cam: "in", say: "But he started to strut. He laughed at the slow runners: Snails! You're all snails!", cast: [P("boy", 760, { arms: "raise" }), P("boy2", 1100, { flip: true, s: 0.66 })], fx: [S(780, 520)] },
      { at: "yard", cam: "still", say: "One boy, Musab, always came last. He stopped coming to practice.", cast: [P("boy2", 760, { pose: "sit" })], fx: ["rain"] },
      { at: "yard", cam: "in", say: "In the final race, Talha looked back to laugh, and tripped. Down he went.", cast: [P("boy", 760, { pose: "lie" })], fx: ["shake"] },
      { at: "living", cam: "in", say: "At home, with a sore knee, Grandpa sat with him. Who gave you those fast legs, Talha?", cast: [P("grandpa", 960, { pose: "sit", flip: true }), P("boy", 700, { pose: "sit" })], fx: [S(960, 560)] },
      { at: "glow", say: "Allah says:", ar: { ayat: ["31:18"], ref: "Surah Luqman 31:18" } },
      { at: "living", cam: "still", say: "Grandpa said: for the next month, you don't race for medals. You coach Musab instead.", cast: [P("grandpa", 960, { flip: true }), P("boy", 720)] },
      { at: "yard", cam: "right", say: "Every morning, Talha ran beside Musab. Lift your knees! Breathe! You can do it!", cast: [P("boy", 400, { to: 900, walk: true }), P("boy2", 300, { to: 800, walk: true })] },
      { at: "yard", cam: "out", say: "On the next sports day, Musab came fourth. Talha cheered louder than anyone. That is real strength.", cast: [P("boy", 600, { arms: "raise" }), P("boy2", 900, { arms: "raise", flip: true })], fx: ["hearts", "sparkle"] },
    ],
  },
  {
    id: "animals",
    title: "The Baby Birds",
    sin: "Hurting animals",
    icon: "🐦",
    kind: "Hurting animals",
    ar: "رُدُّوا وَلَدَهَا إِلَيْهَا",
    mood: "wind",
    lesson: "Animals feel fear and pain, and Allah sees how we treat them. Mercy to animals brings Allah's mercy to us.",
    sources: ["Sunan Abi Dawud 2675 · Sahih", "Sahih al-Bukhari 2363 (the thirsty dog)"],
    talk: ["How do you think the mother bird felt?", "What kind thing can you do for an animal this week?"],
    shots: [
      { at: "garden", cam: "up", say: "In the garden tree, Zayd and his cousin found a nest with two tiny baby birds.", cast: [P("boy", 600), P("boy2", 780, { s: 0.62 })], props: [O("nest", 1080, 380)] },
      { at: "garden", cam: "in", say: "Let's keep them as pets! They took the babies down and put them in a shoebox.", cast: [P("boy", 900, { arms: "raise" }), P("boy2", 700, { s: 0.62 })], props: [O("box", 760, 790)] },
      { at: "garden", cam: "still", say: "Then the mother bird came back. She flew round and round the empty nest, calling and calling.", props: [O("nest", 1080, 380), O("bird", 900, 300, { circle: true })], fx: ["rain"] },
      { at: "garden", cam: "left", say: "Grandpa came out. Do you hear her? She is looking for her children.", cast: [P("grandpa", 1180, { flip: true }), P("boy", 760)], props: [O("box", 900, 790)], fx: [S(1180, 470)] },
      { at: "glow", say: "Grandpa said: companions of the Prophet ﷺ once took two chicks from a bird. When he came, he said:", ar: { text: "مَنْ فَجَعَ هَذِهِ بِوَلَدِهَا رُدُّوا وَلَدَهَا إِلَيْهَا", en: "Who has distressed this one by taking her young? Return her young to her.", ref: "Sunan Abi Dawud 2675 · Sahih" } },
      { at: "garden", cam: "in", say: "Carefully, gently, they put the babies back in the nest.", cast: [P("grandpa", 1000, { arms: "raise" }), P("boy", 780)], props: [O("nest", 1080, 380)] },
      { at: "garden", cam: "still", say: "The mother bird landed. The babies chirped. Everyone was quiet, and happy.", props: [O("nest", 1080, 380), O("bird", 1080, 340)], fx: ["hearts"] },
      { at: "garden", cam: "in", say: "Grandpa said: from today, you two fill a water bowl for the birds every morning. That's your job now.", cast: [P("grandpa", 1000, { flip: true }), P("boy", 700), P("boy2", 560, { s: 0.62 })], props: [O("water", 820, 800)] },
      { at: "garden", cam: "out", say: "The Prophet ﷺ told of a man forgiven for giving water to a thirsty dog. Mercy to animals is never small.", cast: [P("boy", 600), P("boy2", 760, { s: 0.62 })], props: [O("water", 900, 800), O("bird", 920, 760)], fx: ["sparkle"] },
    ],
  },
];

// Small slips: one card each, a short made-up story, what to do instead, and
// a source. "In short" lines are our own simple wording, not exact quotes.
export const SMALL_SINS = [
  { id: "crumbs", icon: "🍪", title: "The hidden crumbs", sin: "A little lie", story: "Hana ate a biscuit before dinner and brushed the crumbs under the sofa. When Mum asked, she said, \"Not me!\" Even a small lie is still a lie.", better: "Say \"It was me, sorry.\" It's much easier than hiding crumbs!", ref: "Sahih al-Bukhari 6094", short: "Truthfulness leads to goodness; lying leads to wrongdoing." },
  { id: "toy", icon: "🧸", title: "Taking without asking", sin: "Taking things", story: "Omar took his sister's new pens to school without asking, and lost the blue one.", better: "Always ask first. If you lose or break it, own up and replace it.", ref: "Quran 4:58", short: "Allah commands us to give back what we are trusted with." },
  { id: "homework", icon: "📚", title: "\"I've done it!\"", sin: "A little lie", story: "Bilal told Dad his homework was finished, so he could play. It wasn't even started.", better: "Say \"Not yet, I'll do it now.\" Then play with a clear heart.", ref: "Sahih al-Bukhari 33", short: "Lying when you speak is one of the signs the Prophet ﷺ warned about." },
  { id: "door", icon: "🚪", title: "The slammed door", sin: "Anger", story: "Sara didn't get the front seat, so she stomped upstairs and slammed her door so hard the pictures shook.", better: "Stop, breathe, say a'udhu billah, sit down, and talk when you're calm.", ref: "Sahih al-Bukhari 6114", short: "The strong one is the one who controls himself when angry." },
  { id: "food-waste", icon: "🍛", title: "Half a plate in the bin", sin: "Wasting food", story: "Ali took a huge plate of rice, ate three spoons, and threw the rest away.", better: "Take a little, finish it, and go back for more if you're still hungry.", ref: "Quran 7:31", short: "Eat and drink, but don't waste. Allah doesn't love those who waste." },
  { id: "complain-food", icon: "🤢", title: "\"Yuck, not this again!\"", sin: "Complaining about food", story: "Maryam pulled a face at Mum's lentils and said they were disgusting, in front of everyone.", better: "If you don't like something, quietly eat a little less. Say thank you to the cook.", ref: "Sahih al-Bukhari 5409", short: "The Prophet ﷺ never criticised food: he ate it if he liked it, and left it if he didn't." },
  { id: "salam", icon: "👋", title: "Ignoring a salam", sin: "Not answering salam", story: "Uncle said \"Assalamu alaikum!\" but Ibrahim kept staring at his phone.", better: "Look up, smile and say \"Wa alaikum assalam!\" It takes two seconds.", ref: "Quran 4:86", short: "When you are greeted, greet back with something better, or at least the same." },
  { id: "names", icon: "🙊", title: "Silly names", sin: "Name-calling", story: "Talha called his little brother \"baby\" every day, even when it made him cry.", better: "Call people by names they like. A nickname is only fun if they laugh too.", ref: "Quran 49:11", short: "Don't insult one another or call each other by bad names." },
  { id: "peeking", icon: "👀", title: "Reading the secret diary", sin: "Spying", story: "Noor found her sister's diary and read the private pages.", better: "Respect people's private things. If you're worried about someone, ask them or a parent.", ref: "Quran 49:12", short: "Do not spy on one another." },
  { id: "litter", icon: "🗑️", title: "The wrapper on the path", sin: "Littering", story: "Zayd dropped his crisp packet on the pavement. \"Someone will clean it.\"", better: "Keep it in your pocket until you find a bin. Even move rubbish others dropped!", ref: "Sahih al-Bukhari 2989", short: "Removing something harmful from the road is a charity." },
  { id: "bismillah", icon: "🥄", title: "Forgetting bismillah", sin: "Forgetting good manners", story: "Hamza was so hungry he dived into his food without a word, with his left hand.", better: "Say bismillah, eat with your right hand, and from what is in front of you. If you forget, say \"Bismillahi awwalahu wa akhirahu\".", ref: "Sahih al-Bukhari 5376", short: "The Prophet ﷺ taught a boy: say Allah's name, eat with your right hand, and from what is near you." },
  { id: "blame", icon: "👉", title: "Blaming your sister", sin: "Blaming others", story: "Amina spilled juice on the carpet and told Mum her little sister did it. Her sister got told off.", better: "Own up straight away, and help clean up. Blaming someone else is a lie AND unfair.", ref: "Quran 4:112", short: "Whoever does a wrong and then blames an innocent person carries a lie and a clear sin." },
  { id: "show-off", icon: "📱", title: "\"Mine is better!\"", sin: "Showing off", story: "Yusuf waved his new phone around at school and said everyone else's was rubbish.", better: "Thank Allah for what you have, quietly. Never make others feel small.", ref: "Quran 31:18", short: "Don't turn your cheek away from people in pride, and don't walk proudly." },
  { id: "chores", icon: "🧹", title: "Pretending to be asleep", sin: "Dodging chores", story: "When Dad asked for help washing up, Ali pretended to be fast asleep on the sofa.", better: "Jump up and help. Helping parents is worship, and the Prophet ﷺ helped at home too.", ref: "Sahih al-Bukhari 676", short: "'A'ishah said the Prophet ﷺ used to help his family at home, and when it was time to pray he went to pray." },
];

export const findSin = (id) => SIN_VIDEOS.find((v) => v.id === id) || SMALL_SINS.find((s) => s.id === id) || null;
export const sinTitle = (id) => { const s = findSin(id); return s ? `${s.icon} ${s.title}` : id; };

// The opening line of every Sins video.
export const sinOpening = (v) => `A made-up story about ${v.sin.toLowerCase()}. ${v.title}.`;
