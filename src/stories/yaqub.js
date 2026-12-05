// The story of Prophet Ya'qub (peace be upon him), also called Isra'il, son of
// Ishaq, son of Ibrahim. Told mostly from Surah Yusuf, as his side of it: a
// father's love, his "beautiful patience" and his hope that never died. Built on
// the real ayat (loaded live from quran.com) and authentic hadith. What comes
// only from the People of the Book is said to be from them, as the Prophet ﷺ
// taught (neither believe it nor deny it). This file is also imported by the
// server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya, on the story of Ya'qub");

export const YAQUB = {
  id: "yaqub",
  title: "Ya'qub",
  subtitle: "Beautiful patience",
  sources: "Told from the Quran, mostly Surah Yusuf, and Sahih al-Bukhari. His journey north and marriage come from the People of the Book, as Ibn Kathir records them, and are marked as such. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The Promised Grandson",
      ar: "ومن وراء إسحاق يعقوب",
      scenes: [
        { art: "yq-promise", text: "Before Ishaq was even born, the angels told Sarah: you will have Ishaq, and after Ishaq, Ya'qub. A grandson, promised by Allah.", ayat: ["11:71"] },
        { art: "yq-gift", text: "Allah says: We gave Ibrahim Ishaq, and Ya'qub as an extra gift, and made each of them righteous.", ayat: ["21:72"] },
        { art: "yq-israil", text: "Ya'qub had a second name: Isra'il. Ibn Kathir explains that it means 'servant of Allah'. His children became known as the Children of Isra'il.", ayat: ["19:58"] },
        { art: "yq-grandfather", text: "Ya'qub grew up in the home of his father Ishaq, near his grandfather Ibrahim, learning the faith from both of them.", ayat: ["2:132"] },
        { art: "yq-guided", text: "And Allah guided him, as He guided his father and grandfather before him.", ayat: ["6:84"] },
      ],
      quiz: [
        ["Who was Ya'qub's father?", ["Ishaq", "Isma'il", "Lut", "Nuh"], 0],
        ["What was Ya'qub's other name?", ["Isra'il", "Idris", "Hud", "Yunus"], 0],
        ["Who was told about Ya'qub before he was born?", ["Sarah, his grandmother", "A king", "Nobody", "His brother"], 0],
      ],
    },
    {
      n: 2,
      title: "A Journey North",
      ar: "لا تصدقوهم ولا تكذبوهم",
      scenes: [
        { art: "yq-honest", text: "The next part of Ya'qub's life is not in the Quran. It comes from the People of the Book. The Prophet ﷺ taught us: do not believe them and do not deny them, but say: we believe in Allah and what was sent to us.", hadith: H("bukhari", 4485, "Sahih al-Bukhari 4485", "believe") },
        { art: "yq-north", text: "They say that Ya'qub travelled north, to the land of Harran, to his uncle's family. Allah knows best.", hadith: KATHIR },
        { art: "yq-shepherd", text: "There he worked as a shepherd for many years, caring for his uncle's flocks, and married into the family. Allah knows best.", hadith: KATHIR },
        { art: "yq-twelve", text: "What the Quran does tell us is that Ya'qub had twelve sons. Their families would become the twelve tribes.", ayat: ["7:160"] },
        { art: "yq-yusuf", text: "Two of the youngest were Yusuf and his brother. Ya'qub loved all his children, but Yusuf was special: gentle, honest, and full of light.", ayat: ["12:8"] },
        { art: "yq-home", text: "In time, Ya'qub brought his family back to the land of his fathers, Ibrahim and Ishaq. Allah knows best.", hadith: KATHIR },
      ],
      quiz: [
        ["What did the Prophet ﷺ teach about stories from the People of the Book?", ["Don't believe or deny them", "Believe all of them", "Deny all of them", "Never hear them"], 0],
        ["How many sons did Ya'qub have?", ["Twelve", "Two", "Seven", "Forty"], 0],
        ["Which son was especially dear to Ya'qub?", ["Yusuf", "The eldest", "None of them", "Lut"], 0],
      ],
    },
    {
      n: 3,
      title: "Eleven Stars",
      ar: "أحد عشر كوكبا",
      scenes: [
        { art: "yq-dream", text: "One morning, young Yusuf came to his father: O my father, I saw eleven stars, and the sun and the moon. I saw them bowing down to me.", ayat: ["12:4"] },
        { art: "yq-secret", text: "Ya'qub understood at once. He said: my son, don't tell your brothers about your dream, or they will plot against you. Shaytan is a clear enemy to people.", ayat: ["12:5"] },
        { art: "yq-chosen", text: "Your Lord will choose you, and teach you the meaning of dreams, and complete His favour on you, as He completed it on your fathers before, Ibrahim and Ishaq.", ayat: ["12:6"] },
        { art: "yq-jealous", text: "But the brothers were jealous. They said: Yusuf and his brother are dearer to our father than we are, even though we are a strong group. Our father is clearly wrong.", ayat: ["12:8"] },
        { art: "yq-plot", text: "One said: kill Yusuf, or throw him away to some far land, then your father's face will be yours alone. And afterwards you can become good people.", ayat: ["12:9"] },
        { art: "yq-well", text: "Another said: don't kill him. Throw him into the bottom of a well, and some travellers will pick him up.", ayat: ["12:10"] },
      ],
      game: "choice",
      lesson: { text: "Jealousy made Yusuf's brothers plan something terrible. Ya'qub's wisdom was to protect his son, and not to stir up envy. When you are blessed with something, you don't need to show it off.", ref: "Surah Yusuf 12:5" },
      quiz: [
        ["What did Yusuf see in his dream?", ["Eleven stars, the sun and the moon bowing", "A ship", "A fire", "A garden"], 0],
        ["What did Ya'qub tell Yusuf?", ["Don't tell your brothers", "Tell everyone", "Forget it", "Go to the king"], 0],
        ["Why did the brothers plot against Yusuf?", ["They were jealous", "He was rude", "He stole from them", "No reason"], 0],
      ],
    },
    {
      n: 4,
      title: "Beautiful Patience",
      ar: "فصبر جميل",
      scenes: [
        { art: "yq-trust", text: "The brothers came to their father: why don't you trust us with Yusuf? We only want the best for him.", ayat: ["12:11"] },
        { art: "yq-play", text: "Send him with us tomorrow, so he can enjoy himself and play. We will look after him.", ayat: ["12:12"] },
        { art: "yq-wolf", text: "Ya'qub said: it saddens me to let him go. I fear a wolf may eat him while you are not paying attention.", ayat: ["12:13"] },
        { art: "yq-insist", text: "They said: if a wolf ate him, when we are such a strong group, then we really would be losers!", ayat: ["12:14"] },
        { art: "yq-night", text: "That night, they came back to their father, weeping.", ayat: ["12:16"] },
        { art: "yq-lie", text: "O our father, we went racing and left Yusuf with our things, and a wolf ate him. You won't believe us, even if we are telling the truth.", ayat: ["12:17"] },
        { art: "yq-shirt", text: "They brought his shirt, stained with false blood. But the shirt was not torn. Ya'qub knew.", ayat: ["12:18"] },
        { art: "yq-sabr", text: "He said: no, your souls have tempted you into something. So patience is beautiful. And Allah is the One whose help I seek against what you describe.", ayat: ["12:18"] },
      ],
      game: "words",
      lesson: { text: "'Beautiful patience' means patience without complaining to people, and without giving up on Allah. Ya'qub's heart was broken, and he still turned only to his Lord.", ar: "فَصَبْرٌ جَمِيلٌ وَاللَّهُ الْمُسْتَعَانُ", ref: "Surah Yusuf 12:18" },
      quiz: [
        ["What did Ya'qub fear when the brothers asked to take Yusuf?", ["A wolf", "A storm", "A king", "Nothing"], 0],
        ["How did Ya'qub know the brothers were lying?", ["The bloody shirt wasn't torn", "Yusuf came back", "An angel told him", "He didn't know"], 0],
        ["What did Ya'qub say?", ["Patience is beautiful", "I will punish you", "I don't care", "Find another son"], 0],
      ],
    },
    {
      n: 5,
      title: "The Years of Waiting",
      ar: "والله خير حافظا",
      scenes: [
        { art: "yq-years", text: "Years went by. Ya'qub never stopped thinking of Yusuf, and never stopped hoping.", ayat: ["12:84"] },
        { art: "yq-famine", text: "Then a terrible famine came. The brothers travelled to Egypt to buy grain, and came back with a message from its minister: next time, bring your youngest brother, or you will get no grain.", ayat: ["12:63"] },
        { art: "yq-before", text: "Ya'qub said: should I trust you with him, as I trusted you with his brother before? But Allah is the best protector, and He is the most merciful of all.", ayat: ["12:64"] },
        { art: "yq-goods", text: "When they opened their bags, they found their money had been given back to them. Father, what more could we want? We'll get grain for our family, and look after our brother.", ayat: ["12:65"] },
        { art: "yq-oath", text: "Ya'qub said: I won't send him with you until you give me a promise before Allah to bring him back, unless you are all trapped. When they promised, he said: Allah is witness over what we say.", ayat: ["12:66"] },
        { art: "yq-gates", text: "Then he advised them: my sons, don't all enter through one gate. Enter through different gates. But I cannot help you against Allah at all. In Him I put my trust.", ayat: ["12:67"] },
        { art: "yq-taught", text: "Allah says: he was a man of knowledge, because We had taught him. But most people do not know.", ayat: ["12:68"] },
      ],
      game: "choice",
      lesson: { text: "Ya'qub took care, getting a promise and giving advice, and then he trusted Allah. Do your part, then leave the result to Allah. That is tawakkul.", ar: "عَلَيْهِ تَوَكَّلْتُ", ref: "Surah Yusuf 12:67" },
      quiz: [
        ["Why did the brothers go to Egypt?", ["To buy grain in the famine", "To find Yusuf", "To see the pyramids", "For a holiday"], 0],
        ["Who did Ya'qub say is the best protector?", ["Allah", "The brothers", "The king", "Himself"], 0],
        ["What did Ya'qub advise when entering the city?", ["Enter by different gates", "Run in together", "Go at night", "Don't go in"], 0],
      ],
    },
    {
      n: 6,
      title: "\"O My Sorrow for Yusuf\"",
      ar: "يا أسفى على يوسف",
      scenes: [
        { art: "yq-return", text: "The brothers came back, but without the youngest. Father, they said, your son stole, and was kept in Egypt. Ask the town, and the caravan. We are telling the truth.", ayat: ["12:81", "12:82"] },
        { art: "yq-again", text: "Ya'qub said again: no, your souls have tempted you. So patience is beautiful. Perhaps Allah will bring them all back to me. He is the All-Knowing, the All-Wise.", ayat: ["12:83"] },
        { art: "yq-turned", text: "He turned away from them and said: O my sorrow for Yusuf! And his eyes went white from weeping, as he held his grief inside.", ayat: ["12:84"] },
        { art: "yq-sons", text: "His sons said: by Allah, you will keep remembering Yusuf until you become ill, or die.", ayat: ["12:85"] },
        { art: "yq-complain", text: "He said: I only complain of my grief and my sorrow to Allah. And I know from Allah what you do not know.", ayat: ["12:86"] },
        { art: "yq-tears", text: "Crying is not wrong. When his own son died, the Prophet ﷺ wept and said: the eyes shed tears and the heart is sad, but we only say what pleases our Lord.", hadith: H("bukhari", 1303, "Sahih al-Bukhari 1303", "tears") },
      ],
      game: "words",
      lesson: { text: "Ya'qub cried, and that's okay. Prophets cried. But he took his sadness to Allah, not to complaining about Allah. When you are sad, tell Allah everything.", ar: "إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ", ref: "Surah Yusuf 12:86" },
      quiz: [
        ["What happened to Ya'qub's eyes?", ["They went white from weeping", "Nothing", "They shone", "He closed them"], 0],
        ["Who did Ya'qub complain to?", ["Only to Allah", "To the king", "To everyone", "To nobody"], 0],
        ["Is it wrong to cry when you are sad?", ["No, prophets cried too", "Yes, always", "Only for adults", "Only at night"], 0],
      ],
    },
    {
      n: 7,
      title: "Never Lose Hope",
      ar: "ولا تيأسوا من روح الله",
      scenes: [
        { art: "yq-search", text: "Then Ya'qub said something surprising: my sons, go and search for Yusuf and his brother. And never lose hope in the mercy of Allah. Only those who reject faith lose hope in Allah's mercy.", ayat: ["12:87"] },
        { art: "yq-reveal", text: "In Egypt, the brothers stood before the minister once more, and he asked them: do you know what you did to Yusuf? They gasped: are you Yusuf? He said: I am Yusuf, and this is my brother.", ayat: ["12:89", "12:90"] },
        { art: "yq-forgiven", text: "Yusuf forgave them: no blame on you today. May Allah forgive you. He is the most merciful of all.", ayat: ["12:92"] },
        { art: "yq-takeshirt", text: "Take this shirt of mine, and lay it over my father's face. He will see again. And bring all your family to me.", ayat: ["12:93"] },
        { art: "yq-scent", text: "As the caravan left Egypt, far away, Ya'qub said: I can smell the scent of Yusuf. Don't think I've lost my mind.", ayat: ["12:94"] },
        { art: "yq-mock", text: "His family said: by Allah, you are still lost in your old mistake.", ayat: ["12:95"] },
        { art: "yq-sight", text: "Then the bearer of good news arrived and laid the shirt over his face, and his sight came back. Ya'qub said: didn't I tell you? I know from Allah what you do not know.", ayat: ["12:96"] },
        { art: "yq-sorry", text: "His sons said: father, ask forgiveness for us. We were truly wrong. He said: I will ask my Lord to forgive you. He is the Forgiving, the Merciful.", ayat: ["12:97", "12:98"] },
      ],
      game: "sort",
      lesson: { text: "After decades of waiting, Ya'qub still said: never lose hope in Allah's mercy. And then, in one moment, everything he had lost came back. Keep hoping, keep making du'a.", ar: "وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ", ref: "Surah Yusuf 12:87" },
      quiz: [
        ["What did Ya'qub tell his sons to do?", ["Search for Yusuf and never lose hope", "Give up", "Stay home", "Forget Yusuf"], 0],
        ["What did Ya'qub smell from far away?", ["The scent of Yusuf", "Rain", "Food", "Flowers"], 0],
        ["What happened when the shirt was laid on his face?", ["His sight came back", "Nothing", "He fell asleep", "He cried"], 0],
      ],
    },
    {
      n: 8,
      title: "The Dream Comes True",
      ar: "هذا تأويل رؤياي",
      scenes: [
        { art: "yq-journey", text: "Ya'qub and his whole family set out for Egypt.", ayat: ["12:99"] },
        { art: "yq-welcome", text: "Yusuf came out to meet them, held his parents close, and said: enter Egypt, safe, if Allah wills.", ayat: ["12:99"] },
        { art: "yq-throne", text: "He raised his parents up onto the throne, and they all bowed down before him. In their law it was a greeting of honour. In ours, we bow to no one but Allah.", ayat: ["12:100"] },
        { art: "yq-meaning", text: "Yusuf said: O my father, this is the meaning of my dream from long ago. My Lord has made it come true.", ayat: ["12:100"] },
        { art: "yq-kind", text: "He was kind to me when He took me out of prison, and brought you here from the desert, after Shaytan had caused trouble between me and my brothers. My Lord is gentle in what He wills.", ayat: ["12:100"] },
        { art: "yq-together", text: "Eleven brothers, a mother and a father. Eleven stars, the sun and the moon. A family broken for years, together again.", ayat: ["12:4"] },
      ],
      quiz: [
        ["Where did Ya'qub's family go to live?", ["Egypt", "Makkah", "Babylon", "Yemen"], 0],
        ["What did Yusuf say when they bowed?", ["This is the meaning of my dream", "Stand up", "Go away", "Nothing"], 0],
        ["Who did Yusuf blame for the trouble with his brothers?", ["Shaytan", "His father", "Allah", "Nobody"], 0],
      ],
    },
    {
      n: 9,
      title: "\"What Will You Worship After Me?\"",
      ar: "ما تعبدون من بعدي",
      scenes: [
        { art: "yq-old", text: "Ya'qub lived the rest of his life in Egypt, with all his children around him.", hadith: KATHIR },
        { art: "yq-deathbed", text: "When death came to him, he gathered his sons and asked them one question: what will you worship after me?", ayat: ["2:133"] },
        { art: "yq-answer", text: "They said: we will worship your God, the God of your fathers, Ibrahim, Isma'il and Ishaq, one God. And to Him we submit.", ayat: ["2:133"] },
        { art: "yq-advice", text: "His last advice was his grandfather's advice: my sons, Allah has chosen this religion for you, so do not die except as Muslims.", ayat: ["2:132"] },
        { art: "yq-buried", text: "The historians say that he asked to be buried with his father Ishaq and grandfather Ibrahim in the blessed land, and his sons carried him there. Allah knows best.", hadith: KATHIR },
        { art: "yq-chosen", text: "Allah says: remember Our servants Ibrahim, Ishaq and Ya'qub, men of strength and vision. With Us they are among the chosen, the best.", ayat: ["38:45", "38:47"] },
      ],
      game: "order",
      lesson: { text: "Of all the things Ya'qub could have asked his children at the end, he asked only one: what will you worship after me? Our faith is the most precious thing we pass on.", ar: "مَا تَعْبُدُونَ مِن بَعْدِي", ref: "Surah al-Baqarah 2:133" },
      quiz: [
        ["What did Ya'qub ask his sons before he died?", ["What will you worship after me?", "Where is my money?", "Who will be king?", "Nothing"], 0],
        ["What did his sons answer?", ["Your God, the God of Ibrahim, Isma'il and Ishaq", "We don't know", "The idols", "Nothing"], 0],
        ["What was his last advice?", ["Don't die except as Muslims", "Become rich", "Return to Harran", "Forget Yusuf"], 0],
      ],
    },
  ],
  ending: [
    { art: "yq-endpatience", text: "A son lost for decades, eyes white from tears, and not one word of complaint against his Lord. Only: patience is beautiful.", ayat: ["12:18"] },
    { art: "yq-endhope", text: "Ya'qub teaches us that it's never too late. Allah can bring back, in one moment, what we lost for years.", ayat: ["12:87"] },
    { art: "yq-endtribes", text: "From Ya'qub's twelve sons came the Children of Isra'il, and from them, prophet after prophet. But first, there is one son whose story Allah calls the best of stories…", ayat: ["12:3"] },
  ],
  next: { id: "yusuf", art: "nextyusuf", text: "A boy at the bottom of a dark well. A palace, a prison and a dream of seven fat cows. This is the story of Yusuf…", ayat: ["12:3"] },
  sorts: {
    7: {
      title: "Hope or despair?",
      sub: "Ya'qub never lost hope in Allah's mercy. Sort each thought.",
      bins: ["Hope", "Despair"],
      items: [
        ["\"Allah can fix this, I'll keep making du'a\"", 0], ["\"I made a mistake, but Allah forgives\"", 0], ["\"I'll try again tomorrow\"", 0], ["\"Something good can come from this\"", 0],
        ["\"Allah will never forgive me\"", 1], ["\"It's hopeless, why bother praying?\"", 1], ["\"Nothing will ever get better\"", 1], ["\"I'm too bad to change\"", 1],
      ],
    },
  },
  play: {
    3: {
      title: "No room for jealousy",
      sub: "Jealousy turned brothers against Yusuf. What would you do?",
      rounds: [
        { q: "Your sibling gets a new bike and you don't. How do you feel and what do you do?", options: [
          ["Say 'ma sha Allah', be happy for them, and ask Allah for good for you too", true, "Saying ma sha Allah protects from envy. Be happy for others, and ask Allah for yourself."],
          ["Sulk and refuse to talk to them", false, "That is how jealousy grows. Yusuf's brothers let it grow until they did something terrible."],
          ["Secretly damage the bike", false, "That's exactly what jealousy wants. It hurts everyone, including you."],
        ] },
        { q: "You think your parents love your brother more. What's the best thing to do?", options: [
          ["Talk to your parents kindly about how you feel", true, "Yusuf's brothers never spoke honestly. They plotted instead. Talking helps."],
          ["Be mean to your brother", false, "It's not his fault, just as it wasn't Yusuf's."],
          ["Decide your parents are wrong and stop listening to them", false, "The brothers said 'our father is clearly wrong'. He wasn't."],
        ] },
        { q: "Something really good happens to you. Should you show it off to everyone?", options: [
          ["Thank Allah, and be careful not to stir up envy", true, "Ya'qub told Yusuf to keep his dream to himself. Gratitude doesn't need an audience."],
          ["Post it everywhere and brag", false, "Showing off can stir up envy in others' hearts."],
          ["Pretend it didn't happen", false, "You can be grateful and happy, just not boastful."],
        ] },
      ],
    },
    4: {
      title: "Beautiful patience",
      sub: "Build the words Ya'qub said when his heart was broken (12:18). Tap the Arabic words in order.",
      words: [["فَصَبْرٌ", "So patience"], ["جَمِيلٌ", "is beautiful"], ["وَاللَّهُ", "and Allah"], ["الْمُسْتَعَانُ", "is the One whose help I seek"]],
      say: "Fasabrun jamil, wallahul-musta'an.",
      meaning: "“So patience is beautiful, and Allah is the One whose help I seek.” Say it when something hurts.",
    },
    5: {
      title: "Tie your camel",
      sub: "Ya'qub took care, then trusted Allah. What would you do?",
      rounds: [
        { q: "You're going on a long trip. What's the best way to trust Allah?", options: [
          ["Pack carefully, say the travel du'a, and trust Allah", true, "Ya'qub gave careful advice and then said: in Him I put my trust. Both together."],
          ["Don't pack anything, Allah will provide", false, "Trusting Allah doesn't mean doing nothing. Ya'qub did his part first."],
          ["Worry about everything that could go wrong", false, "After doing your part, leave the worry with Allah."],
        ] },
        { q: "You lent your friend your favourite book. What did Ya'qub do in a similar moment?", options: [
          ["Ask them kindly to take care of it, and trust Allah", true, "Ya'qub asked for a promise, and said: Allah is witness over what we say."],
          ["Never lend anything again", false, "Ya'qub still let Binyamin go. Being careful doesn't mean being closed."],
          ["Don't mention it and hope for the best", false, "It's fine to ask people to be careful, as Ya'qub did."],
        ] },
        { q: "Your exam is tomorrow. What does tawakkul look like?", options: [
          ["Revise well, sleep, make du'a, and accept the result", true, "That is exactly Ya'qub's way: do your best, then trust Allah."],
          ["Don't revise, just make du'a", false, "Du'a and effort go together."],
          ["Revise all night and panic", false, "Effort is good, but trust Allah with the result."],
        ] },
      ],
    },
    6: {
      title: "Ya'qub's words in sorrow",
      sub: "Build what Ya'qub said in his grief (12:86). Tap the Arabic words in order.",
      words: [["إِنَّمَا", "I only"], ["أَشْكُو", "complain of"], ["بَثِّي", "my grief"], ["وَحُزْنِي", "and my sorrow"], ["إِلَى", "to"], ["اللَّهِ", "Allah"]],
      say: "Innama ashku baththi wa huzni ilallah.",
      meaning: "“I only complain of my grief and my sorrow to Allah.” When you are sad, tell Allah all of it.",
    },
  },
  order: [
    "Ya'qub is born, as Allah promised Sarah",
    "Yusuf sees eleven stars, the sun and the moon",
    "The brothers take Yusuf and come back with a bloody shirt",
    "Ya'qub says: patience is beautiful",
    "The famine comes, and the youngest brother goes to Egypt",
    "Ya'qub's eyes go white from grief",
    "The shirt is laid on his face and he sees again",
    "The family is together in Egypt",
  ],
};
