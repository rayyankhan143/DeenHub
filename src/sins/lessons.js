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
// A video shot here holds only what is heard and read:
//   say    narration (recorded by the narration Action, like the Surprise videos)
//   ar     { ayat: ["17:23"], ref } or { text, en, ref } (exact hadith Arabic)
// What is seen (place, people, props, camera, timing) is in staging.js, one
// entry per shot, and is merged in below.
// This file is also read by scripts/surprise.mjs, so it holds data only.
import { STAGING } from "./staging.js";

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
      { say: "This is Zayd. Mum had told him: no ball games inside the house." },
      { say: "But the ball bounced. And bounced. And then, crash! Mum's favourite vase fell and broke." },
      { say: "Mum came running. Zayd, what happened?" },
      { say: "Zayd was scared. The words just came out: It was the cat!" },
      { say: "That night, Zayd could not sleep. The lie felt heavy, like a stone inside his chest." },
      { say: "He remembered what the Prophet ﷺ said:", ar: { text: "إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ، وَإِنَّ الرَّجُلَ لَيَصْدُقُ حَتَّى يَكُونَ صِدِّيقًا، وَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ، وَإِنَّ الرَّجُلَ لَيَكْذِبُ، حَتَّى يُكْتَبَ عِنْدَ اللَّهِ كَذَّابًا", en: "Truthfulness leads to righteousness, and righteousness leads to Paradise. A man keeps telling the truth until he becomes truthful. Lying leads to wickedness, and wickedness leads to the Fire, and a man keeps lying until he is written before Allah as a liar.", ref: "Sahih al-Bukhari 6094" } },
      { say: "In the morning, Zayd walked to Mum. It was me, not the cat. I broke it, and I lied. I'm sorry." },
      { say: "Mum hugged him. Thank you for telling me. A vase can be glued, but a lie breaks trust, and Allah writes down every word." },
      { say: "So the fair thing is this: no ball inside for a week, and you help me pay for a new vase from your pocket money." },
      { say: "Zayd asked Allah to forgive him. And the heavy stone was gone. Telling the truth is brave." },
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
      { say: "Amina went to the corner shop with her dad. Rows and rows of colourful sweets." },
      { say: "She wanted the strawberry ones. But she had no money left." },
      { say: "Nobody was looking. Quickly, she slipped one into her pocket." },
      { say: "At home, Dad found the wrapper. Amina, where did this come from?" },
      { say: "Amina looked at her shoes. I took it, she whispered. It was only one." },
      { say: "Dad sat down with her. Stealing is a big sin, even a small sweet. The Prophet ﷺ said:", ar: { text: "وَلاَ يَسْرِقُ حِينَ يَسْرِقُ وَهْوَ مُؤْمِنٌ", en: "…and a thief is not a believer at the time he is stealing.", ref: "Sahih al-Bukhari 2475" } },
      { say: "But Allah also says that whoever repents and puts things right, Allah turns to them.", ar: { ayat: ["5:39"], ref: "Surah al-Ma'idah 5:39" } },
      { say: "So we go back. You pay from your money box, and you say sorry to the shopkeeper yourself." },
      { say: "Her voice was shaky. I took a sweet. Here is the money. I'm sorry. The shopkeeper smiled: Thank you for your honesty." },
      { say: "Walking home, Amina felt lighter than ever. Honest hands are clean hands." },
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
      { say: "Omar was on level nine of his game. Nothing else in the world mattered." },
      { say: "Mum came in with heavy shopping bags. Omar, can you help me carry these, please?" },
      { say: "Uff, not now! Omar shouted, without looking up." },
      { say: "Mum carried the bags alone. She didn't say anything. But she looked very tired, and a little sad." },
      { say: "Later, Dad sat next to Omar. Do you know what Allah says about parents?" },
      { ar: { ayat: ["17:23"], ref: "Surah al-Isra' 17:23" } },
      { say: "And the Prophet ﷺ named disobeying parents among the very biggest sins, right after worshipping others with Allah.", ar: { text: "الإِشْرَاكُ بِاللَّهِ، وَعُقُوقُ الْوَالِدَيْنِ", en: "Associating partners with Allah, and being undutiful to one's parents.", ref: "Sahih al-Bukhari 5976" } },
      { say: "Dad said: so the tablet rests tonight. And there is something better you can do." },
      { say: "Omar made Mum a cup of tea. I'm sorry I shouted, Mum. Next time, I'll help straight away." },
      { say: "Mum smiled and made du'a for him. A parent's smile is a door to Jannah." },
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
      { say: "At lunch, Sara sat with her friends. Hana was sitting on her own, across the room." },
      { say: "Sara leaned in and whispered: Did you see Hana's lunch? It smells so weird. And her shoes are so old." },
      { say: "Everybody giggled. Then Hana walked past. She had heard everything." },
      { say: "At home, Sara told Mum. But it's true, Mum. Her shoes really are old." },
      { say: "Mum said: the Prophet ﷺ taught that backbiting is saying something true about someone that they would dislike. If it isn't true, it is even worse." },
      { say: "Allah describes backbiting in a way we never forget:", ar: { ayat: ["49:12"], ref: "Surah al-Hujurat 49:12" } },
      { say: "So tomorrow, Mum said, you will say sorry to Hana. And for one week, no phone chats with that group." },
      { say: "Next day, Sara sat beside Hana. I said unkind things about you. I'm really sorry. Can I sit with you?" },
      { say: "Hana's lunch was her grandmother's recipe. Sara tried some. It was delicious. A kind tongue makes friends." },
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
      { say: "The night before the spelling test, Bilal played games instead of studying." },
      { say: "In the test, his mind went blank. Then he noticed his friend's paper, right there." },
      { say: "He peeked, and copied. One word. Then another. Then all of them." },
      { say: "Ten out of ten! But Bilal didn't feel happy. The mark wasn't really his." },
      { say: "The teacher noticed both papers had the same mistake. Bilal, can we talk?" },
      { say: "The Prophet ﷺ once found a seller hiding wet grain under the dry. He said:", ar: { text: "مَنْ غَشَّ فَلَيْسَ مِنَّا", en: "Whoever cheats is not one of us.", ref: "Jami' at-Tirmidhi 1315 · Sahih" } },
      { say: "Bilal told the truth. The teacher said: your mark becomes zero, and you take the test again on Friday." },
      { say: "That week, Bilal studied every evening with Dad. Letter by letter." },
      { say: "On Friday he got seven out of ten. Seven, all his own. It was the best mark he ever had." },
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
      { say: "A new boy joined the school. He wore very big, very round glasses." },
      { say: "Some boys pointed and laughed: Four eyes! Owl face! Hamza laughed too, louder than anyone." },
      { say: "The new boy sat alone by the wall, holding his glasses in his hands." },
      { say: "The teacher saw it all. Hamza, come and sit with me for a moment." },
      { say: "Allah says, do not let any people mock others. Perhaps they are better than them.", ar: { ayat: ["49:11"], ref: "Surah al-Hujurat 49:11" } },
      { say: "And the Prophet ﷺ said:", ar: { text: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ", en: "A Muslim is the one from whose tongue and hand the Muslims are safe.", ref: "Sahih al-Bukhari 10" } },
      { say: "The teacher said: your break time tomorrow is with me. And you'll think about how to put this right." },
      { say: "Next day, Hamza walked up to the new boy. I'm sorry I laughed at you. I'm Hamza. Want to play football?" },
      { say: "His name was Yahya, and he was the best goalkeeper in the school. Those big glasses saw every ball." },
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
      { say: "Ali played an online game. The players in it used ugly words, all the time." },
      { say: "One day, his little brother knocked over his tower of blocks." },
      { say: "And out it came. A bad word from the game. His brother's eyes went wide." },
      { say: "Dad heard it from the kitchen door. Ali froze." },
      { say: "Dad didn't shout. He knelt down. Ali, where did you learn that word?" },
      { say: "The Prophet ﷺ said:", ar: { text: "لَيْسَ الْمُؤْمِنُ بِالطَّعَّانِ وَلاَ اللَّعَّانِ وَلاَ الْفَاحِشِ وَلاَ الْبَذِيءِ", en: "The believer does not insult, nor curse, nor is he obscene or foul-mouthed.", ref: "Jami' at-Tirmidhi 1977 · Sahih" } },
      { say: "That game is gone for a week, Dad said. A game that fills your mouth with ugly words isn't worth it." },
      { say: "And when you're angry? Dad said: the strong one is the one who controls himself when angry. Breathe, and say: a'udhu billah." },
      { say: "Ali said sorry to his brother. Then they built the tower again, taller than before." },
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
      { say: "Maryam borrowed Noor's favourite book. I promise I'll give it back tomorrow!" },
      { say: "Tomorrow came. Maryam forgot. Then the next day, she forgot again." },
      { say: "Noor asked: Where's my book? Sorry, I promise tomorrow! Maryam said, for the fourth time." },
      { say: "Noor walked away quietly. She didn't believe Maryam's promises any more." },
      { say: "Mum found the book under Maryam's bed. Whose is this?" },
      { say: "Mum told her what the Prophet ﷺ said about three bad signs:", ar: { text: "آيَةُ الْمُنَافِقِ ثَلاَثٌ إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ", en: "The signs of a hypocrite are three: when he speaks, he lies; when he promises, he breaks it; and when he is trusted, he betrays.", ref: "Sahih al-Bukhari 33" } },
      { say: "So, Mum said, you'll take it back today, before you play. And no borrowing anything for two weeks." },
      { say: "Maryam ran all the way to Noor's house. Here's your book. I'm sorry I kept breaking my promise." },
      { say: "From then on, Maryam promised less, said in sha Allah, and kept every word." },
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
      { say: "The adhan for Asr sounded from the mosque. Ibrahim was building a castle in his game." },
      { say: "Just five more minutes, he said. Then another five. And another." },
      { say: "The sun turned orange. Then it went down. The adhan for Maghrib began. Asr was gone." },
      { say: "Ibrahim felt a sinking feeling. He had chosen a game over Allah." },
      { say: "Dad sat with him. Salah isn't a chore. It's our meeting with Allah, who gave us everything." },
      { say: "Allah says to establish prayer for His remembrance.", ar: { ayat: ["20:14"], ref: "Surah Taha 20:14" } },
      { say: "And the Prophet ﷺ said that the five prayers are like a river by your door, where you wash five times a day, until no dirt is left.", ar: { text: "فَذَلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهَا الْخَطَايَا", en: "That is the example of the five prayers: with them Allah wipes away sins.", ref: "Sahih al-Bukhari 528" } },
      { say: "Dad said: first, we pray the Asr you missed, right now. And the game is only allowed after a prayer, never before it." },
      { say: "Ibrahim prayed Asr, then Maghrib, standing beside his dad." },
      { say: "And he set an alarm with a new name: Meet Allah. The best appointment of the day." },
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
      { say: "Noor's cousin Layla came round on a shiny new bicycle, with a bell and a basket." },
      { say: "Everyone crowded around it. Noor felt hot and prickly inside." },
      { say: "She thought: I wish it was mine. I wish hers would break." },
      { say: "When nobody was looking, Noor let the air out of the front tyre." },
      { say: "Layla came back and saw it. Her face fell. Mum saw Noor's guilty face, and knew." },
      { say: "Mum said, the Prophet ﷺ told us:", ar: { text: "لاَ تَبَاغَضُوا، وَلاَ تَحَاسَدُوا، وَلاَ تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا", en: "Do not hate one another, do not envy one another, do not turn your backs on one another, and be, O servants of Allah, brothers.", ref: "Sahih al-Bukhari 6065" } },
      { say: "So you'll pump the tyre back up, Mum said, and say sorry. And no bike ride for you this weekend." },
      { say: "Noor pumped and pumped. Sorry, Layla. Your bike is beautiful. Ma sha Allah." },
      { say: "Layla smiled. Want a ride? Turns out, sharing joy feels better than any bicycle." },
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
      { say: "Talha won every race on sports day. He was the fastest boy in school." },
      { say: "But he started to strut. He laughed at the slow runners: Snails! You're all snails!" },
      { say: "One boy, Musab, always came last. He stopped coming to practice." },
      { say: "In the final race, Talha looked back to laugh, and tripped. Down he went." },
      { say: "At home, with a sore knee, Grandpa sat with him. Who gave you those fast legs, Talha?" },
      { say: "Allah says:", ar: { ayat: ["31:18"], ref: "Surah Luqman 31:18" } },
      { say: "Grandpa said: for the next month, you don't race for medals. You coach Musab instead." },
      { say: "Every morning, Talha ran beside Musab. Lift your knees! Breathe! You can do it!" },
      { say: "On the next sports day, Musab came fourth. Talha cheered louder than anyone. That is real strength." },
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
      { say: "In the garden tree, Zayd and his cousin found a nest with two tiny baby birds." },
      { say: "Let's keep them as pets! They took the babies down and put them in a shoebox." },
      { say: "Then the mother bird came back. She flew round and round the empty nest, calling and calling." },
      { say: "Grandpa came out. Do you hear her? She is looking for her children." },
      { say: "Grandpa said: companions of the Prophet ﷺ once took two chicks from a bird. When he came, he said:", ar: { text: "مَنْ فَجَعَ هَذِهِ بِوَلَدِهَا رُدُّوا وَلَدَهَا إِلَيْهَا", en: "Who has distressed this one by taking her young? Return her young to her.", ref: "Sunan Abi Dawud 2675 · Sahih" } },
      { say: "Carefully, gently, they put the babies back in the nest." },
      { say: "The mother bird landed. The babies chirped. Everyone was quiet, and happy." },
      { say: "Grandpa said: from today, you two fill a water bowl for the birds every morning. That's your job now." },
      { say: "The Prophet ﷺ told of a man forgiven for giving water to a thirsty dog. Mercy to animals is never small." },
    ],
  },
];

for (const v of SIN_VIDEOS) v.shots = v.shots.map((s, i) => ({ ...(STAGING[v.id]?.[i] || { at: "glow" }), ...s }));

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

// Two quick questions after each video (right answer written first; the page
// mixes the order). Answering both right on one of the 4 videos that carry a
// gift (random for each account, see sinGiftLessons in src/gifts/Gifts.jsx)
// unwraps it. Which ones is never shown.
export const SIN_GIFT_COUNT = 4;
export const SIN_CHECKS = {
  lying: [["What did Zayd say broke the vase?", ["The cat", "The wind", "His sister", "The ball by itself"]], ["What did Mum say a lie breaks?", ["Trust", "The vase", "The window", "A promise to the cat"]]],
  stealing: [["What did Amina take from the shop?", ["One sweet", "A drink", "A toy car", "Some crisps"]], ["How did Amina put it right?", ["She paid and said sorry herself", "She hid the wrapper", "Dad paid without telling anyone", "She gave the sweet to her friend"]]],
  parents: [["What was Mum carrying when she asked Omar for help?", ["Heavy shopping bags", "A basket of washing", "A big box of books", "A tray of tea"]], ["What did Omar do to say sorry?", ["Made Mum a cup of tea", "Bought Mum flowers", "Cleaned his room", "Gave Mum his tablet"]]],
  backbiting: [["What is backbiting?", ["Saying something true about someone that they would dislike", "Saying something untrue about someone behind their back", "Telling someone what another person said about them", "Laughing at someone in front of everyone"]], ["What was special about Hana's lunch?", ["It was her grandmother's recipe", "It came from a shop", "It was very spicy", "Her friend made it"]]],
  cheating: [["What did Bilal do the night before the test?", ["Played games instead of studying", "Studied with Dad", "Went to bed early", "Read a story"]], ["What mark did Bilal get on Friday, all his own?", ["Seven out of ten", "Ten out of ten", "Zero", "Five out of ten"]]],
  mocking: [["Why did the boys laugh at the new boy?", ["His very big, round glasses", "His old shoes", "His lunch", "His bag"]], ["What turned out to be special about Yahya?", ["He was the best goalkeeper in the school", "He was the fastest runner in the school", "He was the best reader in the class", "He could draw better than anyone"]]],
  "bad-words": [["Where did Ali learn the bad word?", ["From an online game", "From his brother", "From a film", "From school"]], ["What did Dad say to do when you are angry?", ["Breathe and say a'udhu billah", "Count to ten and walk away", "Shout into a pillow first", "Go outside and run it off"]]],
  promises: [["What did Maryam borrow from Noor?", ["Her favourite book", "Her bike", "Her pencil case", "Her doll"]], ["What did Maryam do from then on?", ["Promised less, said in sha Allah and kept every word", "Wrote every promise down in a little notebook", "Asked Mum to remind her of each promise", "Never borrowed anything from anyone again"]]],
  salah: [["Which prayer did Ibrahim miss?", ["Asr", "Fajr", "Dhuhr", "Isha"]], ["What did the hadith compare the five prayers to?", ["A river by your door", "Five bright stars", "A tall tree", "A key to a house"]]],
  jealousy: [["What did Noor do to Layla's bicycle?", ["Let the air out of the tyre", "Hid the bell", "Scratched the paint", "Took the basket"]], ["What did Noor say when she said sorry?", ["Your bike is beautiful, ma sha Allah", "I wish it was mine", "It was an accident", "I'll buy you a new one"]]],
  arrogance: [["What happened in the final race?", ["Talha looked back to laugh and tripped", "Musab won the race", "The race was cancelled", "Talha's shoe came off"]], ["What did Grandpa give Talha to do for a month?", ["Coach Musab", "Run every morning alone", "Give away his medals", "Stay off sports day"]]],
  animals: [["Where did the children put the baby birds?", ["In a shoebox", "In a cage", "In their bedroom", "In a basket"]], ["What job did Grandpa give them every morning?", ["Fill a water bowl for the birds", "Feed the cat", "Clean the garden", "Build a bird house"]]],
};
