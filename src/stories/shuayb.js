// The story of Prophet Shu'ayb (peace be upon him), sent to Madyan. The Quran
// tells it in Surahs al-A'raf (7:85-93), Hud (11:84-95), ash-Shu'ara
// (26:176-191), al-'Ankabut (29:36-37) and al-Hijr (15:78-79). What the
// scholars of tafsir add (the heat and the cloud) is marked as theirs, and
// where the scholars differ (was the old man of Madyan in Musa's story
// Shu'ayb?) we say so. This file is also imported by the server to mark the
// quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya");
const TAFSIR = R("Ibn Kathir, Tafsir of 26:189, from Ibn 'Abbas and others");

export const SHUAYB = {
  id: "shuayb",
  title: "Shu'ayb",
  subtitle: "Honest weights and fair trade",
  sources: "Told from the Quran (7:85-93, 11:84-95, 26:176-191, 29:36-37, 15:78-79, 83:1-6), Sahih al-Bukhari, Sahih Muslim and Sunan Ibn Majah. What the scholars of tafsir add is marked as theirs, and where they differ we say so. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The Road of Madyan",
      ar: "وإلى مدين أخاهم شعيبا",
      scenes: [
        { art: "sh-road", text: "On the old caravan road between Arabia and Sham, near the Gulf of Aqaba, there was a town called Madyan. The Quran says its ruins lie on a road travellers still use.", ayat: ["15:79"] },
        { art: "sh-market", text: "Caravans stopped there to buy and sell. Madyan grew rich on trade. Its markets were full, and its people wanted for nothing.", ayat: ["11:84"] },
        { art: "sh-thicket", text: "The Quran also tells of the people of the Aykah, the thick woods, who denied the messengers. Many scholars, like Ibn Kathir, say these were the same people of Madyan. Allah knows best.", ayat: ["26:176"] },
        { art: "sh-brother", text: "To Madyan, Allah sent one of their own, their brother Shu'ayb. He said: my people, worship Allah, and look forward to the Last Day.", ayat: ["29:36"] },
        { art: "sh-khatib", text: "Some of the early scholars called Shu'ayb the preacher among the prophets, because of how beautifully he answered his people. You'll hear his words soon.", hadith: KATHIR },
        { art: "sh-lut", text: "He came not long after Lut. Shu'ayb himself told his people: the people of Lut are not far from you.", ayat: ["11:89"] },
      ],
    },
    {
      n: 2,
      title: "Short Measures",
      ar: "ولا تنقصوا المكيال والميزان",
      scenes: [
        { art: "sh-cheat", text: "But Madyan had a sickness. When its traders bought, they demanded full measure. When they sold, they gave a little less.", ayat: ["83:2", "83:3"] },
        { art: "sh-thumb", text: "A thumb on the scale. A weight shaved thin. A measure with a false bottom. Small tricks, a little each time, and they all added up.", ayat: ["11:85"] },
        { art: "sh-roads", text: "And it wasn't only the market. They sat on the roads, threatening travellers, and turning people away from Allah's path.", ayat: ["7:86"] },
        { art: "sh-corrupt", text: "Shu'ayb told them: don't cheat people out of what is theirs, and don't spread corruption in the land.", ayat: ["26:183"] },
        { art: "sh-woe", text: "Allah later sent down a whole surah about this sin. It begins: woe to those who give short measure!", ayat: ["83:1"] },
        { art: "sh-day", text: "Don't they think they'll be raised up, on a mighty Day, the Day when all people will stand before the Lord of the worlds?", ayat: ["83:4", "83:5", "83:6"] },
      ],
      game: "sort",
      lesson: { text: "Cheating doesn't have to be big to count. A few grams, a hidden fault, a small lie to close a deal: Allah sees all of it. Be honest even when nobody would ever find out.", ar: "وَيْلٌ لِّلْمُطَفِّفِينَ", ref: "Surah al-Mutaffifin 83:1" },
    },
    {
      n: 3,
      title: "Give Full Measure",
      ar: "أوفوا الكيل",
      scenes: [
        { art: "sh-call", text: "Shu'ayb stood up in Madyan and said: my people, worship Allah, you have no god but Him. Clear proof has come to you from your Lord. So give full measure and weight.", ayat: ["7:85"] },
        { art: "sh-trust", text: "Won't you be mindful of Allah? I am a trustworthy messenger to you.", ayat: ["26:177", "26:178"] },
        { art: "sh-nopay", text: "And I'm not asking you for any payment. My reward is only with the Lord of the worlds.", ayat: ["26:180"] },
        { art: "sh-balance", text: "Give full measure, and don't be of those who cause others loss. And weigh with a straight, even balance.", ayat: ["26:181", "26:182"] },
        { art: "sh-baqiyyah", text: "Then he said something every trader should remember: what Allah leaves you, earned honestly, is better for you, if you truly believe.", ayat: ["11:86"] },
        { art: "sh-few", text: "And remember when you were few, and He made you many. And look at how things ended for those who spread corruption.", ayat: ["7:86"] },
      ],
      game: "scales",
      lesson: { text: "Honest money may look smaller, but it has barakah in it. Cheated money looks bigger, and slips away. What Allah leaves you, earned honestly, is better.", ar: "بَقِيَّتُ اللَّهِ خَيْرٌ لَّكُمْ", ref: "Surah Hud 11:86" },
    },
    {
      n: 4,
      title: "Does Your Prayer Command You?",
      ar: "أصلاتك تأمرك",
      scenes: [
        { art: "sh-mock", text: "They laughed at him. Shu'ayb, does your prayer tell you that we should leave what our fathers worshipped, or stop doing what we like with our own money?", ayat: ["11:87"] },
        { art: "sh-business", text: "They thought prayer had nothing to do with business. But Islam reaches into the market too. The Prophet ﷺ once put his hand into a pile of grain and found it wet underneath. He said: whoever cheats is not one of us.", hadith: R("Sahih Muslim 102") },
        { art: "sh-reform", text: "Shu'ayb answered gently: I only want to put things right, as much as I can. My success comes only from Allah. In Him I trust, and to Him I turn.", ayat: ["11:88"] },
        { art: "sh-practice", text: "And he lived what he taught. He told them: I don't want to go and do the very thing I'm telling you not to do. Allah warns those who say what they don't do.", ayat: ["61:2", "61:3"] },
        { art: "sh-warning", text: "My people, don't let your quarrel with me bring on you what hit the people of Nuh, or Hud, or Salih. And the people of Lut are not far from you.", ayat: ["11:89"] },
        { art: "sh-forgive", text: "Ask your Lord to forgive you, then turn back to Him. My Lord is Most Merciful, Most Loving.", ayat: ["11:90"] },
      ],
      game: "choice",
      lesson: { text: "Islam isn't only for the prayer mat. How you buy, sell, work and keep your word is part of your deen too. And the best way to teach is to live it first.", ar: "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ", ref: "Surah Hud 11:88" },
    },
    {
      n: 5,
      title: "If Not for Your Family",
      ar: "ولولا رهطك لرجمناك",
      scenes: [
        { art: "sh-weak", text: "They said: Shu'ayb, we don't understand much of what you say. You're weak among us. If it weren't for your family, we would have stoned you.", ayat: ["11:91"] },
        { art: "sh-dearer", text: "He said: my people, is my family more important to you than Allah? You've thrown Him behind your backs! My Lord surrounds everything you do.", ayat: ["11:92"] },
        { art: "sh-work", text: "So do what you can, and I'll do what I must. You'll soon know who gets a disgracing punishment, and who is lying. Wait and watch. I'm watching with you.", ayat: ["11:93"] },
        { art: "sh-expel", text: "The proud chiefs threatened: we will drive you and the believers out of our town, unless you come back to our religion. He said: even if we hate it?", ayat: ["7:88"] },
        { art: "sh-lies", text: "We would be inventing a lie against Allah if we went back, after Allah saved us from it. In Allah we put our trust.", ayat: ["7:89"] },
        { art: "sh-dua", text: "Then he raised his hands: our Lord, judge between us and our people with the truth. You are the best of judges.", ayat: ["7:89"] },
      ],
      game: "words",
      lesson: { text: "When people pressure you to give up what's right, you don't need to fight them with insults. Shu'ayb stayed calm, stayed firm, and handed the matter to Allah.", ar: "عَلَى اللَّهِ تَوَكَّلْنَا", ref: "Surah al-A'raf 7:89" },
    },
    {
      n: 6,
      title: "Bring Down the Sky",
      ar: "فأسقط علينا كسفا من السماء",
      scenes: [
        { art: "sh-losers", text: "The chiefs warned the people: if you follow Shu'ayb, you'll be the losers. Honest trade, they said, would ruin them.", ayat: ["7:90"] },
        { art: "sh-magic", text: "They called him bewitched: you're only a man like us, and we think you're a liar.", ayat: ["26:185", "26:186"] },
        { art: "sh-dare", text: "Then they dared him: so make a piece of the sky fall on us, if you're telling the truth!", ayat: ["26:187"] },
        { art: "sh-knows", text: "Shu'ayb didn't boast or threaten. He only said: my Lord knows best what you are doing.", ayat: ["26:188"] },
        { art: "sh-believers", text: "To the few who believed, he said: if some of you believe and some don't, be patient until Allah judges between us. He is the best of judges.", ayat: ["7:87"] },
      ],
      game: "steady",
      lesson: { text: "Being mocked for doing the right thing is old. It happened to Shu'ayb. Answer calmly, stay patient, and remember that Allah knows exactly what everyone is doing.", ar: "رَبِّي أَعْلَمُ بِمَا تَعْمَلُونَ", ref: "Surah ash-Shu'ara 26:188" },
    },
    {
      n: 7,
      title: "The Day of the Shadow",
      ar: "عذاب يوم الظلة",
      scenes: [
        { art: "sh-heat", text: "The scholars of tafsir say a terrible heat came down on Madyan. No shade cooled them, and no water helped.", hadith: TAFSIR },
        { art: "sh-cloud", text: "Then a dark cloud appeared over the land. They ran out and crowded together under its shade, glad of the relief.", hadith: TAFSIR },
        { art: "sh-zullah", text: "But it was the punishment they had asked for. Allah says: the punishment of the Day of the Shadow seized them. It was the punishment of a terrible day.", ayat: ["26:189"] },
        { art: "sh-shout", text: "A mighty blast seized those who did wrong. And Allah saved Shu'ayb and those who believed with him, by His mercy.", ayat: ["11:94"] },
        { art: "sh-quake", text: "The earth shook beneath them, and morning found them lying lifeless in their homes.", ayat: ["7:91"] },
        { art: "sh-never", text: "It was as if they had never lived there at all. Away with Madyan, just as Thamud was taken away.", ayat: ["11:95"] },
      ],
    },
    {
      n: 8,
      title: "How Could I Grieve?",
      ar: "فكيف آسى على قوم كافرين",
      scenes: [
        { art: "sh-losers2", text: "The ones who said following Shu'ayb would make people losers? They were the real losers.", ayat: ["7:92"] },
        { art: "sh-turned", text: "Shu'ayb turned away from the ruins and said: my people, I delivered my Lord's messages to you and gave you sincere advice. So how can I grieve for people who refused to believe?", ayat: ["7:93"] },
        { art: "sh-sign", text: "Allah says: in this there is a sign, but most of them were not believers. And your Lord is the Almighty, the Most Merciful.", ayat: ["26:190", "26:191"] },
        { art: "sh-highway", text: "Their ruins lie on an open road. Traders who still pass that way can look, and think.", ayat: ["15:79"] },
        { art: "sh-oldman", text: "In Musa's story there's an old man of Madyan whose daughters watered their sheep at a well. Many say he was Shu'ayb. Other scholars say the Quran doesn't name him. Allah knows best.", ayat: ["28:23"] },
        { art: "sh-unknown", text: "How long Shu'ayb lived after, and where he is buried, isn't known from any authentic source. For what isn't known, the Prophet ﷺ taught us: don't believe it and don't deny it.", hadith: H("bukhari", 4485, "Sahih al-Bukhari 4485", "believe") },
      ],
    },
    {
      n: 9,
      title: "Honest Trade Today",
      ar: "وأقيموا الوزن بالقسط",
      scenes: [
        { art: "sh-blessed", text: "The Prophet ﷺ said: if the buyer and seller tell the truth and are open about faults, their deal is blessed. If they lie and hide things, the blessing is wiped out.", hadith: H("bukhari", 2079, "Sahih al-Bukhari 2079", "blessed") },
        { art: "sh-lenient", text: "And he said: may Allah have mercy on someone who is easy-going when he sells, when he buys, and when he asks for what he's owed.", hadith: H("bukhari", 2076, "Sahih al-Bukhari 2076", "lenient") },
        { art: "sh-oath", text: "He warned: swearing oaths may sell the goods, but it wipes out Allah's blessing in them.", hadith: H("bukhari", 2087, "Sahih al-Bukhari 2087", "swearing") },
        { art: "sh-famine", text: "And he warned that whenever people cheat in measure and weight, they are hit by hard years, hardship and unjust rulers.", hadith: R("Sunan Ibn Majah 4019 · graded hasan by al-Albani") },
        { art: "sh-mizan", text: "Allah raised the sky and set up the balance, so that you don't cheat with the balance. So weigh with justice, and don't make the scale fall short.", ayat: ["55:7", "55:8", "55:9"] },
        { art: "sh-best", text: "Give full measure when you measure, and weigh with an even balance. That is better, and the best in the end.", ayat: ["17:35"] },
      ],
      game: "order",
      lesson: { text: "Shu'ayb's message is for every seller online, every shop, every job: be honest about faults, don't swear to make a sale, give people their full right. That's where the barakah is.", ar: "وَأَقِيمُوا الْوَزْنَ بِالْقِسْطِ", ref: "Surah ar-Rahman 55:9" },
    },
  ],
  ending: [
    { art: "sh-endscale", text: "A whole town was destroyed, not for one huge crime, but for a thousand small cheats, and for refusing to stop when they were warned.", ayat: ["11:85"] },
    { art: "sh-endtrust", text: "Shu'ayb gave them everything: the truth, sincere advice and endless patience. Be the honest trader he called for.", ayat: ["11:88"] },
    { art: "sh-endnext", text: "Not far from Madyan, in Egypt, a cruel Pharaoh ruled. A baby was about to be born whom he feared. And one day, that baby, grown and running for his life, would sit down by the well of Madyan…", ayat: ["28:4"] },
  ],
  next: { id: "musa", art: "nextmusa", text: "Egypt, under a Pharaoh who called himself a god. A basket on the Nile, a staff, a sea split in two. This is the story of Musa and Harun…", ayat: ["28:3"] },
  sorts: {
    2: {
      title: "Honest or cheating?",
      sub: "Madyan was destroyed for small cheats. Sort each deal.",
      bins: ["Honest", "Cheating"],
      items: [
        ["Telling a buyer about a scratch on the phone", 0], ["Giving a little extra to be safe", 0], ["Refunding someone you overcharged by mistake", 0], ["Showing the bad fruit on top, not hiding it", 0],
        ["Hiding a crack under a sticker", 1], ["Swearing \"it's brand new\" when it isn't", 1], ["Filling the box with paper to look full", 1], ["Buying full weight, selling a bit short", 1],
      ],
    },
  },
  play: {
    4: {
      title: "Deen in the market",
      sub: "Madyan thought prayer had nothing to do with business. What would you do?",
      rounds: [
        { q: "You're selling your old games console online. One controller sometimes sticks. What do you write?", options: [
          ["Say clearly that one controller sometimes sticks", true, "Being open about faults puts blessing in the deal (Bukhari 2079)."],
          ["Leave it out, they'll never know", false, "Hiding a fault is cheating. 'Whoever cheats is not one of us' (Muslim 102)."],
          ["Say 'perfect condition, I swear'", false, "Swearing to sell wipes out the blessing (Bukhari 2087)."],
        ] },
        { q: "A shopkeeper gives you too much change by mistake. What do you do?", options: [
          ["Go back and give it to them", true, "That's exactly the honesty Shu'ayb called for."],
          ["Keep it, it was their mistake", false, "It still isn't yours. Taking it is depriving people of their due (11:85)."],
          ["Keep it and brag to friends", false, "That's two wrongs, not one."],
        ] },
        { q: "Your friend tells you to stop 'bringing religion into everything' when you refuse to cheat on a group project. What do you say?", options: [
          ["Calmly explain that honesty is part of my deen, everywhere", true, "Shu'ayb's people said the same thing, and he answered gently (11:88)."],
          ["Give in so they stop teasing", false, "Pleasing people by disobeying Allah is a bad trade."],
          ["Insult them back", false, "Shu'ayb stayed calm and kind, even when mocked."],
        ] },
      ],
    },
    5: {
      title: "Shu'ayb's du'a",
      sub: "Build the du'a Shu'ayb made when he was threatened (7:89). Tap the Arabic words in order.",
      words: [["رَبَّنَا", "Our Lord"], ["افْتَحْ", "judge"], ["بَيْنَنَا", "between us"], ["وَبَيْنَ", "and"], ["قَوْمِنَا", "our people"], ["بِالْحَقِّ", "with the truth"], ["وَأَنتَ", "and You are"], ["خَيْرُ", "the best"], ["الْفَاتِحِينَ", "of judges"]],
      say: "Rabbanaf-tah baynana wa bayna qawmina bil-haqqi wa anta khayrul-fatihin.",
      meaning: "“Our Lord, judge between us and our people with the truth, and You are the best of judges.”",
    },
  },
  order: [
    "Madyan grows rich on the caravan road",
    "Its traders cheat with short measures",
    "Shu'ayb calls them to worship Allah and weigh fairly",
    "They mock him: does your prayer command you?",
    "They threaten to stone him and drive him out",
    "They dare him to bring down the sky",
    "A cloud brings the punishment of the Day of the Shadow",
    "Shu'ayb and the believers are saved",
  ],
};
