// The story of Prophet Sulayman (peace be upon him), son of Dawud. The Quran
// tells it in an-Naml (27:15-44), Saba' (34:12-14), Sad (38:30-40) and
// al-Anbiya (21:78-82). Names the Quran doesn't give (the queen of Saba', the
// man with knowledge of the Book) are marked as what historians say, and where
// scholars explain a verse in more than one way we say so. This file is also
// imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya");
const DIFFER = R("Tafsir Ibn Kathir and at-Tabari on 38:31-33: the scholars explain these verses in more than one way");

export const SULAYMAN = {
  id: "sulayman",
  title: "Sulayman",
  subtitle: "A kingdom like no other",
  sources: "Told from the Quran (21:78-82, 27:15-44, 34:12-14, 38:30-40), Sahih al-Bukhari and Sunan an-Nasa'i. Names the Quran doesn't give are marked as what historians say, and where scholars explain a verse differently we say so. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The Heir of Dawud",
      ar: "وورث سليمان داوود",
      scenes: [
        { art: "su-inherit", text: "Sulayman inherited from Dawud, not gold, but prophethood, knowledge and the kingdom.", ayat: ["27:16"] },
        { art: "su-birdspeech", text: "He said: O people, we have been taught the speech of the birds, and given a share of everything.", ayat: ["27:16"] },
        { art: "su-favour", text: "This is truly a clear favour from Allah.", ayat: ["27:16"] },
        { art: "su-twowomen", text: "Even as a young man he was wise. The Prophet ﷺ told of two women, each with a baby. A wolf came and took one of the babies. Each mother said: it took yours, this one is mine.", hadith: H("bukhari", 3427, "Sahih al-Bukhari 3427", "knife") },
        { art: "su-knife", text: "Dawud judged for the older woman. Then they went to Sulayman. He said: bring me a knife, and I'll cut the child in two, half for each of you.", hadith: H("bukhari", 3427, "Sahih al-Bukhari 3427", "knife") },
        { art: "su-mother", text: "The younger woman cried out: don't! May Allah have mercy on you, he's hers! And Sulayman gave the child to her. A real mother would rather lose her child than see him hurt.", hadith: H("bukhari", 3427, "Sahih al-Bukhari 3427", "knife") },
      ],
    },
    {
      n: 2,
      title: "The Field and the Sheep",
      ar: "ففهمناها سليمان",
      scenes: [
        { art: "su-crop", text: "Remember Dawud and Sulayman, when they judged about a field, when people's sheep strayed into it at night and ate it.", ayat: ["21:78"] },
        { art: "su-twojudge", text: "The Quran gives the case, not every detail. Ibn Kathir and other scholars of tafsir say Dawud judged that the sheep be given to the field's owner, to pay for the damage.", hadith: R("Tafsir Ibn Kathir on 21:78-79, from Ibn Mas'ud and others") },
        { art: "su-fair", text: "Sulayman suggested something gentler: the field's owner keeps the sheep for a while and lives off their milk and wool, while the shepherd replants the field. When it grows back, each gets his own again.", hadith: R("Tafsir Ibn Kathir on 21:78-79, from Ibn Mas'ud and others") },
        { art: "su-understand", text: "Allah says: We made Sulayman understand it.", ayat: ["21:79"] },
        { art: "su-both", text: "And to each of them We gave wisdom and knowledge. Allah didn't blame Dawud. Both had tried their very best.", ayat: ["21:79"] },
        { art: "su-ijtihad", text: "The Prophet ﷺ said: if a judge does his best and gets it right, he has two rewards. If he does his best and gets it wrong, he still has one.", hadith: H("bukhari", 7352, "Sahih al-Bukhari 7352", "reward") },
      ],
    },
    {
      n: 3,
      title: "A Kingdom Like No Other",
      ar: "وهب لي ملكا لا ينبغي لأحد من بعدي",
      scenes: [
        { art: "su-dua", text: "Sulayman prayed: my Lord, forgive me, and give me a kingdom that no one after me will have. You are the Giver.", ayat: ["38:35"] },
        { art: "su-wind", text: "So Allah put the wind under his command. Its morning journey was a month's travel, and its evening journey a month's travel.", ayat: ["34:12"] },
        { art: "su-copper", text: "And Allah made a spring of molten copper flow for him.", ayat: ["34:12"] },
        { art: "su-jinn", text: "And some of the jinn worked in front of him, by his Lord's permission. Any of them who turned from Allah's command would taste the punishment of the blaze.", ayat: ["34:12"] },
        { art: "su-build", text: "They made for him whatever he wished: high places of prayer, statues, basins as big as ponds, and cooking pots too big to move.", ayat: ["34:13"] },
        { art: "su-pillar", text: "The Prophet ﷺ once caught a jinn who tried to disturb his prayer. He wanted to tie him to a pillar of the mosque. Then he remembered his brother Sulayman's du'a, and let him go.", hadith: H("bukhari", 461, "Sahih al-Bukhari 461", "solomon") },
      ],
      game: "words",
      lesson: { text: "Sulayman began his du'a with: forgive me. Even when asking for the biggest thing, he asked for forgiveness first. Start your du'as the same way.", ar: "رَبِّ اغْفِرْ لِي وَهَبْ لِي مُلْكًا", ref: "Surah Sad 38:35" },
    },
    {
      n: 4,
      title: "Say: In Shaa Allah",
      ar: "ولقد فتنا سليمان",
      scenes: [
        { art: "su-horses", text: "One evening, fine horses were shown to Sulayman, horses trained for the path of Allah.", ayat: ["38:31"] },
        { art: "su-differ", text: "What happened next, the scholars explain in two ways. Some say the horses made him miss a prayer and he gave them up for Allah. Others say he stroked their legs and necks with love, because they were for jihad. Allah knows best.", hadith: DIFFER },
        { art: "su-insha", text: "And Allah tested him. The Prophet ﷺ told us: Sulayman once said, tonight I'll go round to my wives, and each will have a son who will fight for Allah. Someone with him said: say, in shaa Allah. But he didn't say it.", hadith: H("bukhari", 3424, "Sahih al-Bukhari 3424", "if allah will") },
        { art: "su-half", text: "And only one of them had a child, and he was born incomplete. The Prophet ﷺ said: if he had said in shaa Allah, they would all have fought for Allah.", hadith: H("bukhari", 3424, "Sahih al-Bukhari 3424", "if allah will") },
        { art: "su-body", text: "Allah says: We tested Sulayman, and placed a body on his throne. Then he turned back to Us.", ayat: ["38:34"] },
        { art: "su-turned", text: "Never say about anything: I'll do it tomorrow, without adding: if Allah wills. Sulayman was an excellent servant, because he always turned back to Allah.", ayat: ["18:23", "18:24"] },
      ],
      game: "choice",
      lesson: { text: "Making plans is good. But every plan depends on Allah. Saying in shaa Allah isn't a way of saying 'maybe not', it's saying: I'll try my best, and it's Allah who makes it happen.", ar: "إِلَّا أَن يَشَاءَ اللَّهُ", ref: "Surah al-Kahf 18:24" },
    },
    {
      n: 5,
      title: "The Valley of the Ants",
      ar: "يا أيها النمل",
      scenes: [
        { art: "su-army", text: "Sulayman's army was gathered for him: jinn, people and birds, all marching in ranks.", ayat: ["27:17"] },
        { art: "su-valley", text: "Then they came to the valley of the ants.", ayat: ["27:18"] },
        { art: "su-ant", text: "One ant called out: ants! Get into your homes, so Sulayman and his army don't crush you,", ayat: ["27:18"] },
        { art: "su-unaware", text: "without even noticing. She didn't blame them. She knew they wouldn't do it on purpose.", ayat: ["27:18"] },
        { art: "su-smile", text: "Sulayman heard her, and he smiled, laughing at what she said.", ayat: ["27:19"] },
        { art: "su-shukr", text: "And he said: my Lord, inspire me to be thankful for the blessings You gave me and my parents, and to do good that pleases You. And by Your mercy, put me among Your righteous servants.", ayat: ["27:19"] },
      ],
      game: "ants",
      lesson: { text: "The ant looked after her whole community, and even made excuses for others. And the greatest king on earth stopped his army for an ant, then thanked Allah. Care for the small, and stay grateful when you're big.", ar: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ", ref: "Surah an-Naml 27:19" },
    },
    {
      n: 6,
      title: "The Hoopoe",
      ar: "ما لي لا أرى الهدهد",
      scenes: [
        { art: "su-missing", text: "Sulayman checked the birds and said: why can't I see the hoopoe? Is he missing?", ayat: ["27:20"] },
        { art: "su-stern", text: "I'll punish him hard, unless he brings me a clear reason.", ayat: ["27:21"] },
        { art: "su-hoopoe", text: "The hoopoe wasn't gone long. He said: I've found out something you didn't know. I've come from Saba' with news I'm sure of.", ayat: ["27:22"] },
        { art: "su-saba", text: "Saba' was a rich land in the south of Arabia, in today's Yemen.", ayat: ["34:15"] },
        { art: "su-queen", text: "I found a woman ruling them. She has been given plenty of everything, and she has a mighty throne.", ayat: ["27:23"] },
        { art: "su-sun", text: "But I found her and her people bowing to the sun instead of Allah. Shaytan has made their deeds look good to them.", ayat: ["27:24"] },
      ],
    },
    {
      n: 7,
      title: "A Noble Letter",
      ar: "إنه من سليمان",
      scenes: [
        { art: "su-letter", text: "Sulayman said: we'll see if you told the truth. Take this letter of mine, drop it before them, then step back and see what they say.", ayat: ["27:27", "27:28"] },
        { art: "su-drop", text: "The queen said: my chiefs, a noble letter has been delivered to me.", ayat: ["27:29"] },
        { art: "su-noble", text: "It's from Sulayman, and it says: In the name of Allah, the Most Gracious, the Most Merciful. Don't be proud with me, and come to me in submission.", ayat: ["27:30", "27:31"] },
        { art: "su-council", text: "She asked her chiefs for advice. They said: we are strong and fierce fighters, but the decision is yours.", ayat: ["27:32", "27:33"] },
        { art: "su-kings", text: "She was wise. She said: when kings enter a town, they ruin it and humiliate its leaders. That's what they do.", ayat: ["27:34"] },
        { art: "su-gift", text: "I'll send them a gift, and see what my messengers bring back.", ayat: ["27:35"] },
      ],
    },
    {
      n: 8,
      title: "Her Throne in a Blink",
      ar: "قبل أن يرتد إليك طرفك",
      scenes: [
        { art: "su-refuse", text: "When the gift arrived, Sulayman said: are you offering me money? What Allah has given me is better than what He's given you. It's you who are happy with your gift.", ayat: ["27:36"] },
        { art: "su-who", text: "Then he asked his court: which of you will bring me her throne before they come to me in submission?", ayat: ["27:38"] },
        { art: "su-ifrit", text: "A powerful jinn, an 'ifrit, said: I'll bring it before you get up from your seat. I'm strong enough and trustworthy.", ayat: ["27:39"] },
        { art: "su-blink", text: "But a man who had knowledge from the Book said: I'll bring it to you before you blink. Historians say his name was Asif. And there it was, standing before him.", ayat: ["27:40"] },
        { art: "su-test", text: "When Sulayman saw it, he didn't say: look at my power. He said: this is from the favour of my Lord, to test me: will I be thankful, or ungrateful?", ayat: ["27:40"] },
        { art: "su-grateful", text: "Whoever is thankful is thankful for his own good. And whoever is ungrateful, my Lord is free of need, and generous.", ayat: ["27:40"] },
      ],
      game: "sort",
      lesson: { text: "Every blessing is a test: your brain, your looks, your money, your followers. The question is the same as Sulayman's: will I be thankful, or will I show off?", ar: "لِيَبْلُوَنِي أَأَشْكُرُ أَمْ أَكْفُرُ", ref: "Surah an-Naml 27:40" },
    },
    {
      n: 9,
      title: "The Palace of Glass",
      ar: "وأسلمت مع سليمان لله",
      scenes: [
        { art: "su-disguise", text: "Sulayman said: change her throne so she won't recognise it. Let's see if she is guided.", ayat: ["27:41"] },
        { art: "su-asif", text: "When she arrived, she was asked: is your throne like this? She said: it's as though it were the same one.", ayat: ["27:42"] },
        { art: "su-palace", text: "She was told: enter the palace.", ayat: ["27:44"] },
        { art: "su-water", text: "When she saw the floor, she thought it was deep water, and lifted her dress. Sulayman said: it's a palace floored with smooth glass.", ayat: ["27:44"] },
        { art: "su-islam", text: "She said: my Lord, I have wronged myself. And I submit, with Sulayman, to Allah, the Lord of the worlds.", ayat: ["27:44"] },
        { art: "su-name", text: "The Quran doesn't tell us her name. Historians call her Bilqis. And notice her words: with Sulayman. Not to him, but with him, to Allah.", hadith: KATHIR },
      ],
    },
    {
      n: 10,
      title: "The Staff",
      ar: "ما دلهم على موته إلا دابة الأرض",
      scenes: [
        { art: "su-house", text: "The Prophet ﷺ said that when Sulayman finished building Bayt al-Maqdis, he asked Allah for three things.", hadith: R("Sunan an-Nasa'i 693 · graded sahih by al-Albani") },
        { art: "su-three", text: "Judgment that agrees with Allah's judgment, a kingdom no one after him would have, and that anyone who came to that mosque only to pray would leave free of sins like the day he was born.", hadith: R("Sunan an-Nasa'i 693 · graded sahih by al-Albani") },
        { art: "su-staff", text: "Then the time came. Sulayman died standing, leaning on his staff, while the jinn kept working around him.", ayat: ["34:14"] },
        { art: "su-termite", text: "Nothing showed them he had died, except a little creature of the earth, eating away at his staff.", ayat: ["34:14"] },
        { art: "su-fall", text: "When he fell, the jinn finally understood.", ayat: ["34:14"] },
        { art: "su-unseen", text: "If they had really known the unseen, they wouldn't have stayed in that hard, humbling work. Only Allah knows the unseen.", ayat: ["34:14"] },
      ],
      game: "order",
      lesson: { text: "People still claim jinn or fortune-tellers know the future. The jinn didn't even know Sulayman had died right in front of them. Only Allah knows the unseen, so never believe a fortune-teller.", ar: "لَّوْ كَانُوا يَعْلَمُونَ الْغَيْبَ", ref: "Surah Saba' 34:14" },
    },
  ],
  ending: [
    { art: "su-endthanks", text: "Wind, jinn, birds, copper and a throne in a blink. And every single time, Sulayman said: this is from the favour of my Lord.", ayat: ["27:40"] },
    { art: "su-endant", text: "The greatest king on earth heard a tiny ant, smiled, and thanked Allah. What an excellent servant. He always turned back to Allah.", ayat: ["38:30"] },
    { art: "su-endnext", text: "After Sulayman, the Children of Isra'il drifted again. In one land, people began to call on an idol named Ba'l, and Allah sent them a prophet…", ayat: ["37:125"] },
  ],
  next: { id: "ilyas", art: "nextilyas", text: "A prophet who stood alone against the worship of Ba'l. Peace be upon Ilyas. This is the story of Ilyas…", ayat: ["37:130"] },
  play: {
    3: {
      title: "Sulayman's du'a",
      sub: "Build the du'a Sulayman made (38:35). Tap the Arabic words in order.",
      words: [["رَبِّ", "My Lord"], ["اغْفِرْ", "forgive"], ["لِي", "me"], ["وَهَبْ", "and give"], ["لِي", "me"], ["مُلْكًا", "a kingdom"], ["لَّا يَنبَغِي", "not fitting"], ["لِأَحَدٍ", "for anyone"], ["مِّن بَعْدِي", "after me"]],
      say: "Rabbighfir li wa hab li mulkan la yanbaghi li-ahadin min ba'di.",
      meaning: "“My Lord, forgive me and grant me a kingdom such as will not belong to anyone after me.” (38:35)",
    },
    4: {
      title: "In shaa Allah",
      sub: "Sulayman forgot to say in shaa Allah once. When do you say it, and how?",
      rounds: [
        { q: "Your friend asks: 'Are you coming to the match tomorrow?' You plan to. What do you say?", options: [
          ["“Yes, in shaa Allah”, and then really go", true, "Plan, say it, and keep your word (18:23-24)."],
          ["“In shaa Allah” but you know you won't go", false, "Using it as a polite no turns it into a lie."],
          ["“Definitely, nothing can stop me”", false, "Every plan depends on Allah. Nobody controls tomorrow."],
        ] },
        { q: "You did great in an exam after studying hard. What's the best thing to say?", options: [
          ["“Al-hamdu lillah, Allah made it easy”", true, "Like Sulayman: this is from the favour of my Lord (27:40)."],
          ["“I'm just smarter than everyone”", false, "Qarun said 'I got it by my own knowledge', and lost everything (28:78)."],
          ["“It was luck, nothing else”", false, "Your effort counts, and Allah gave the success."],
        ] },
        { q: "You're about to start something big: a new school, a new job. What do you do first?", options: [
          ["Make du'a, plan well, then trust Allah", true, "Sulayman asked Allah first, then worked."],
          ["Worry until you can't sleep", false, "Do your part, then leave the result with Allah."],
          ["Skip planning, Allah will sort it", false, "Trust in Allah comes with effort, not instead of it."],
        ] },
      ],
    },
  },
  sorts: {
    8: {
      title: "Thankful or showing off?",
      sub: "Sulayman called every blessing a test. Sort each reaction.",
      bins: ["Thankful", "Showing off"],
      items: [
        ["“Al-hamdu lillah, I passed”", 0], ["Using your skill to help a friend", 0], ["Giving some of your Eid money away", 0], ["Saying 'Allah made it easy for me'", 0],
        ["Posting your grades to make others feel bad", 1], ["“I did it all by myself”", 1], ["Mocking someone with less", 1], ["Buying things just to be seen", 1],
      ],
    },
  },
  order: [
    "Sulayman judges between the two mothers",
    "He makes the du'a for a kingdom like no other",
    "The wind and the jinn serve him",
    "The ant warns the other ants",
    "The hoopoe brings news from Saba'",
    "Sulayman sends a letter to the queen",
    "Her throne arrives in the blink of an eye",
    "She submits to Allah in the glass palace",
    "The termite eats his staff",
  ],
};
