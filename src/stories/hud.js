// The story of Prophet Hud (peace be upon him) and the people of 'Ad.
// Our own short narration, built on the real ayat (loaded live from quran.com)
// and authentic hadith. Ibn Kathir's chapter on Hud also relies on the Quran;
// details from weak reports (the names of their envoys, the exact size of
// their bodies) are left out. This file is also imported by the server.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });

export const HUD = {
  id: "hud",
  title: "Hud",
  subtitle: "The people of 'Ad and their towering pride",
  sources: "Told from the Quran and Sahih al-Bukhari. Reports about the exact height of 'Ad and the names of their envoys are weak, so they are left out.",
  chapters: [
    {
      n: 1,
      title: "After the Flood",
      ar: "بعد الطوفان",
      scenes: [
        { art: "hd-after", text: "Many generations after the flood, the children of those saved with Nuh spread across the earth. In the south of Arabia, among the great curving sand dunes of al-Ahqaf, lived a people called 'Ad.", ayat: ["46:21"] },
        { art: "hd-successors", text: "Allah made them successors after the people of Nuh, and gave them great strength and size. Remember the favours of Allah, they were told, so that you may succeed.", ayat: ["7:69"] },
        { art: "hd-iram", text: "Their city was Iram, the city of lofty pillars. Nothing like them had ever been created in the land.", ayat: ["89:6", "89:7", "89:8"] },
        { art: "hd-gardens", text: "Allah provided them with everything: herds of grazing animals and many children, gardens and flowing springs.", ayat: ["26:132", "26:133", "26:134"] },
        { art: "hd-strong", text: "They were tall and strong. When they struck, they struck hard. No people around them could stand against them.", ayat: ["26:130"] },
        { art: "hd-forgot", text: "But with every blessing they grew further from the One who gave it. They forgot the lesson of the flood, and began to worship idols they had carved with their own hands.", ayat: [] },
      ],
      quiz: [
        ["Where did the people of 'Ad live?", ["Al-Ahqaf, the curving sand dunes", "Egypt", "On an island", "In the mountains of Makkah"], 0],
        ["What was Iram known for?", ["Its lofty pillars", "Its river", "Its ships", "Its small houses"], 0],
        ["Whose successors were 'Ad?", ["The people of Nuh", "The people of Musa", "The angels", "No one"], 0],
      ],
    },
    {
      n: 2,
      title: "Towers of Pride",
      ar: "آية بكل ريع",
      scenes: [
        { art: "hd-towers", text: "On every high place they built a tall monument, a sign to show off, built only for amusement.", ayat: ["26:128"] },
        { art: "hd-fortress", text: "They built palaces and fortresses as if they would live in them forever.", ayat: ["26:129"] },
        { art: "hd-tyrants", text: "And when they took hold of others, they did it as cruel tyrants, with no mercy for the weak.", ayat: ["26:130"] },
        { art: "hd-whogreater", text: "They were arrogant upon the earth, without any right, and said: who is greater than us in strength?", ayat: ["41:15"] },
        { art: "hd-allahgreater", text: "Did they not see that Allah, who created them, is far greater than them in strength? Yet they kept rejecting His signs.", ayat: ["41:15"] },
        { art: "hd-tyrant", text: "They followed the orders of every stubborn tyrant among them, and turned away from the truth.", ayat: ["11:59"] },
      ],
      game: "sort",
      lesson: { text: "'Ad asked: who is greater than us in strength? Allah, who made their strength, was greater. Whatever we have, our strength, brains or money, is a gift from Allah. Thank Him for it, and never look down on anyone.", ar: "أَوَلَمْ يَرَوْا أَنَّ اللَّهَ الَّذِي خَلَقَهُمْ هُوَ أَشَدُّ مِنْهُمْ قُوَّةً", ref: "Surah Fussilat 41:15" },
      quiz: [
        ["Why did 'Ad build monuments on every high place?", ["To pray", "To show off, for amusement", "To watch for enemies", "To store food"], 1],
        ["What did 'Ad say in their pride?", ["Who is greater than us in strength?", "We are weak", "Allah is the Greatest", "Help us"], 0],
        ["Who is greater in strength than 'Ad, as Allah reminds them?", ["Allah, who created them", "Their idols", "Their kings", "Nobody"], 0],
      ],
    },
    {
      n: 3,
      title: "Their Brother Hud",
      ar: "أخاهم هودًا",
      scenes: [
        { art: "hd-sent", text: "So to 'Ad, Allah sent one of their own: their brother Hud. O my people, he said, worship Allah. You have no god other than Him. Will you not fear Him?", ayat: ["7:65"] },
        { art: "hd-trusty", text: "I am a trustworthy messenger to you. So fear Allah and obey me.", ayat: ["26:125", "26:126"] },
        { art: "hd-noreward", text: "O my people, I ask you for no reward for this. My reward is only from the One who created me. Will you not use your minds?", ayat: ["11:51"] },
        { art: "hd-istighfar", text: "O my people, ask your Lord for forgiveness, then turn back to Him. He will send the sky down on you with plenty of rain, and add strength to your strength.", ayat: ["11:52"] },
        { art: "hd-remember", text: "Do you wonder that a reminder has come to you from your Lord, through a man from among you, to warn you? Remember the favours of Allah, so that you may succeed.", ayat: ["7:69"] },
        { art: "hd-fear", text: "I fear for you, Hud told them, the punishment of a terrible day.", ayat: ["26:135"] },
      ],
      quiz: [
        ["Who did Allah send to 'Ad?", ["Their brother Hud", "Nuh", "An angel", "A king"], 0],
        ["What did Hud say istighfar would bring?", ["Rain and more strength", "Gold", "Nothing", "A storm"], 0],
        ["What reward did Hud ask for?", ["A palace", "None, his reward is from Allah", "Camels", "To be their king"], 1],
      ],
    },
    {
      n: 4,
      title: "\"You Are Foolish\"",
      ar: "إنا لنراك في سفاهة",
      scenes: [
        { art: "hd-chiefs", text: "The chiefs of his people who disbelieved said: we see you in foolishness, and we think you are one of the liars.", ayat: ["7:66"] },
        { art: "hd-calm", text: "Hud answered calmly: O my people, there is no foolishness in me. I am a messenger from the Lord of the worlds. I bring you the messages of my Lord, and I am a sincere, trustworthy adviser to you.", ayat: ["7:67", "7:68"] },
        { art: "hd-noproof", text: "They said: O Hud, you have brought us no clear proof. We will not leave our gods just because you say so, and we will not believe in you.", ayat: ["11:53"] },
        { art: "hd-possessed", text: "We only say that one of our gods has struck you with madness.", ayat: ["11:54"] },
        { art: "hd-fathers", text: "Have you come so that we worship Allah alone, and leave what our fathers worshipped?", ayat: ["7:70"] },
        { art: "hd-names", text: "Hud said: do you argue with me about mere names, which you and your fathers made up, for which Allah sent down no authority? Then wait, and I will wait with you.", ayat: ["7:71"] },
      ],
      quiz: [
        ["What did the chiefs call Hud?", ["Wise", "Foolish and a liar", "A king", "An angel"], 1],
        ["How did Hud answer their insults?", ["He insulted them back", "Calmly: I am a sincere adviser to you", "He ran away", "He stayed silent forever"], 1],
        ["What were their idols, according to Hud?", ["Mere names they made up", "Powerful helpers", "Angels", "Prophets"], 0],
      ],
    },
    {
      n: 5,
      title: "One Man Against a Nation",
      ar: "إني توكلت على الله",
      scenes: [
        { art: "hd-witness", text: "Hud stood alone before the mightiest nation on earth and said: I call Allah to witness, and you be witnesses too, that I am free of everything you worship besides Him.", ayat: ["11:54"] },
        { art: "hd-plot", text: "So plot against me, all of you together, and give me no time at all.", ayat: ["11:55"] },
        { art: "hd-tawakkul", text: "I have put my trust in Allah, my Lord and your Lord. There is no creature that moves, except that He holds it by its forelock. My Lord is on a straight path.", ayat: ["11:56"] },
        { art: "hd-unharmed", text: "And not one of them could touch him. The strongest people on earth could not harm one man who trusted in Allah.", ayat: [] },
        { art: "hd-conveyed", text: "If you turn away, Hud said, I have already given you the message I was sent with. My Lord will bring another people in your place, and you cannot harm Him at all.", ayat: ["11:57"] },
      ],
      game: "words",
      lesson: { text: "Hud was one man facing a whole nation of giants, and he wasn't afraid, because every creature is in Allah's hand. When something scares you, do your best, then trust Allah with the rest.", ar: "إِنِّي تَوَكَّلْتُ عَلَى اللَّهِ رَبِّي وَرَبِّكُم", ref: "Surah Hud 11:56" },
      quiz: [
        ["What did Hud dare his people to do?", ["Plot against him, all together", "Build a tower", "Leave the city", "Follow their fathers"], 0],
        ["In whom did Hud put his trust?", ["His tribe", "Allah, my Lord and your Lord", "His wealth", "The chiefs"], 1],
        ["What does Allah hold every creature by?", ["Its forelock", "Its hand", "A rope", "Nothing"], 0],
      ],
    },
    {
      n: 6,
      title: "\"Bring It On\"",
      ar: "فأتنا بما تعدنا",
      scenes: [
        { art: "hd-same", text: "They said: it is all the same to us whether you warn us or not. This is just the way of the people before us, and we will not be punished.", ayat: ["26:136", "26:137", "26:138"] },
        { art: "hd-bringit", text: "Have you come to turn us away from our gods? Then bring us what you threaten us with, if you are truthful!", ayat: ["46:22"] },
        { art: "hd-knowledge", text: "Hud said: the knowledge of when it will come is only with Allah. I only convey what I was sent with. But I see that you are a people acting in ignorance.", ayat: ["46:23"] },
        { art: "hd-anger", text: "Already, he warned them, punishment and anger from your Lord have fallen due upon you.", ayat: ["7:71"] },
        { art: "hd-drought", text: "Ibn Kathir mentions that the rain had been held back from them for a long time, so the land was dry and they longed for clouds. Hud had told them the way to rain: ask your Lord for forgiveness.", hadith: R("Ibn Kathir, Qasas al-Anbiya, on the story of Hud") },
        { art: "hd-waiting", text: "But they would not ask forgiveness. They turned to their idols, and waited for the clouds.", ayat: [] },
      ],
      quiz: [
        ["What did 'Ad dare Hud to do?", ["Bring the punishment, if he was truthful", "Build a ship", "Leave", "Pray for them"], 0],
        ["Who knows when the punishment comes?", ["Only Allah", "Hud", "The chiefs", "The idols"], 0],
        ["What did 'Ad say about the warning?", ["It's all the same to us", "We are afraid", "We repent", "Thank you"], 0],
      ],
    },
    {
      n: 7,
      title: "The Cloud",
      ar: "عارض ممطرنا",
      scenes: [
        { art: "hd-cloud", text: "Then one day, a great cloud appeared on the horizon, coming towards their valleys. They cheered: this is a cloud that will bring us rain!", ayat: ["46:24"] },
        { art: "hd-notrain", text: "No! It is what you were asking to hurry: a wind, carrying a painful punishment.", ayat: ["46:24"] },
        { art: "hd-wind", text: "A screaming, freezing, violent wind was sent upon them.", ayat: ["69:6"] },
        { art: "hd-sevennights", text: "Allah let it loose on them for seven nights and eight days without a pause.", ayat: ["69:7"] },
        { art: "hd-palms", text: "You would have seen the people thrown down, like the hollow trunks of fallen palm trees.", ayat: ["69:7", "54:20"] },
        { art: "hd-dwellings", text: "It destroyed everything by the command of its Lord. When it was over, nothing could be seen of them except their empty dwellings.", ayat: ["46:25"] },
      ],
      game: "choice",
      lesson: { text: "'Ad saw a cloud and thought only of rain. The Prophet ﷺ, when he saw strong wind, would ask Allah for its good and seek refuge from its harm. A believer is never careless with Allah's signs, and never stops hoping in His mercy.", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَأَعُوذُ بِكَ مِنْ شَرِّهَا", ref: "Sahih Muslim 899" },
      quiz: [
        ["What did 'Ad think the cloud was bringing?", ["Rain", "Snow", "Birds", "Nothing"], 0],
        ["How long did the wind blow?", ["One hour", "Seven nights and eight days", "A whole year", "Three days"], 1],
        ["What were the fallen people likened to?", ["Hollow trunks of palm trees", "Leaves", "Stones", "Feathers"], 0],
      ],
    },
    {
      n: 8,
      title: "Saved by Mercy",
      ar: "نجيناه برحمة",
      scenes: [
        { art: "hd-saved", text: "But when Allah's command came, He saved Hud and those who believed with him, by a mercy from Him, from a harsh punishment.", ayat: ["11:58"] },
        { art: "hd-remains", text: "Do you see any remains of them now?", ayat: ["69:8"] },
        { art: "hd-hearing", text: "Allah had given them hearing, sight and hearts, more than any people. But none of it helped them, because they kept rejecting the signs of Allah.", ayat: ["46:26"] },
        { art: "hd-sabawind", text: "Centuries later, the Prophet ﷺ said: I was helped by the east wind, and 'Ad were destroyed by the west wind.", hadith: H("bukhari", 1035, "Sahih al-Bukhari 1035", "dabur") },
        { art: "hd-worry", text: "And whenever the Prophet ﷺ saw clouds or strong wind, worry showed on his face. 'A'ishah asked him why. He said: how can I be sure it holds no punishment? A people were punished by wind, and they saw it and said, this cloud will bring us rain.", hadith: H("bukhari", 4829, "Sahih al-Bukhari 4829", "cloud") },
        { art: "hd-sign", text: "Indeed, in that is a sign. But most of them were not believers. And your Lord is the Almighty, the Most Merciful.", ayat: ["26:139", "26:140"] },
      ],
      game: "order",
      lesson: { text: "'Ad had the biggest bodies, the strongest buildings and the sharpest minds, and none of it helped them. Only belief and Allah's mercy saved Hud and the believers.", ref: "Surah al-Ahqaf 46:26 · Surah Hud 11:58" },
      quiz: [
        ["Who was saved?", ["Hud and the believers with him", "Everyone", "Only the chiefs", "No one"], 0],
        ["Which wind destroyed 'Ad, as the Prophet ﷺ said?", ["The west wind", "The east wind", "A warm breeze", "No wind"], 0],
        ["What did the Prophet ﷺ feel when he saw strong winds?", ["Worry, remembering 'Ad", "Nothing", "Joy only", "Anger"], 0],
      ],
    },
  ],
  ending: [
    { art: "hd-thatwasad", text: "That was 'Ad. They rejected the signs of their Lord, disobeyed His messengers, and followed every stubborn tyrant.", ayat: ["11:59"] },
    { art: "hd-endmercy", text: "So We saved him and those with him by mercy from Us, Allah says, and cut off those who denied Our signs.", ayat: ["7:72"] },
    { art: "hd-dunes", text: "Their towers fell, and the sand of al-Ahqaf covered their city. Only their story remains, so that we never ask: who is greater than us in strength?", ayat: [] },
  ],
  next: { id: "salih", art: "nextsalih", text: "Generations passed, and another mighty people rose up in the north. They carved their homes out of the mountains. They were Thamud, and to them Allah sent their brother, Salih…", ayat: ["7:73"] },
  // Chapter 2: pride or humility?
  sorts: {
    2: {
      title: "Pride or humility?",
      sub: "'Ad were destroyed by pride. Sort each one: is it pride, or humility?",
      bins: ["Humility", "Pride"],
      items: [
        ["Saying al-hamdu lillah when you win", 0], ["Thanking the person who helped you", 0], ["Admitting you were wrong", 0], ["Helping someone weaker than you", 0],
        ["Showing off your new things", 1], ["Laughing at someone who is poor", 1], ["\"Nobody is better than me!\"", 1], ["Refusing good advice", 1],
      ],
    },
  },
  play: {
    5: {
      title: "Hud's words of trust",
      sub: "Build the words Hud said when the whole nation stood against him (11:56). Tap the Arabic words in order.",
      words: [["إِنِّي", "Indeed I"], ["تَوَكَّلْتُ", "have put my trust"], ["عَلَى", "in"], ["اللَّهِ", "Allah"], ["رَبِّي", "my Lord"], ["وَرَبِّكُم", "and your Lord"]],
      say: "Inni tawakkaltu 'ala Allahi Rabbi wa Rabbikum.",
      meaning: "“I have put my trust in Allah, my Lord and your Lord.” Say it when you feel small and afraid.",
    },
    7: {
      title: "Storms and blessings",
      sub: "What would a believer do?",
      rounds: [
        { q: "A huge storm is blowing outside your window. What should you say?", options: [
          ["Ask Allah for its good, and seek refuge in Him from its harm", true, "That is exactly what the Prophet ﷺ did when strong wind blew (Sahih Muslim 899)."],
          ["Curse the wind for being so annoying", false, "The wind only does what Allah commands. The Prophet ﷺ taught us not to curse it, but to ask Allah for its good."],
          ["Nothing, storms don't mean anything", false, "Everything in nature is from Allah. The Prophet ﷺ always remembered Him when the weather changed."],
        ] },
        { q: "It finally rains after a long dry spell. What's the sunnah?", options: [
          ["Say: O Allah, make it a beneficial rain", true, "The Prophet ﷺ would say \"Allahumma sayyiban nafi'a\" when it rained (Sahih al-Bukhari 1032)."],
          ["Complain that you can't play outside", false, "Rain is a mercy that gives life to the land. Thank Allah for it."],
          ["Thank your lucky stars", false, "Rain comes from Allah alone, not from the stars or luck."],
        ] },
        { q: "Your team wins the match. A friend says \"we're the best, nobody can beat us!\" What do you say?", options: [
          ["Al-hamdu lillah, Allah let us win today", true, "Strength and success are gifts from Allah. 'Ad forgot that and said: who is greater than us in strength?"],
          ["Yes! We're unbeatable!", false, "That's how 'Ad spoke. Allah, who gave them strength, was greater than them."],
          ["The other team is rubbish anyway", false, "Mocking others is pride. A believer wins with humility."],
        ] },
        { q: "Someone gives you good advice, but you don't like hearing it. What's best?", options: [
          ["Think about it honestly, and thank them", true, "Hud was a sincere adviser. 'Ad called him foolish instead of listening, and lost everything."],
          ["Tell them they're foolish", false, "That is exactly what the chiefs of 'Ad said to Hud."],
          ["Ignore it, you know better", false, "Pride stops us from hearing the truth. Listening is a sign of a humble heart."],
        ] },
      ],
    },
  },
  // Chapter 8: put the events in order.
  order: [
    "'Ad become successors after the people of Nuh",
    "They build monuments on every high place",
    "Allah sends their brother Hud",
    "The chiefs call him foolish",
    "Hud puts his trust in Allah",
    "They dare him to bring the punishment",
    "A cloud appears over their valleys",
    "Hud and the believers are saved",
  ],
};
