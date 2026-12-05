// The story of Prophet Ishaq (peace be upon him), son of Ibrahim and Sarah.
// The Quran tells us little about his own life, so this story is honest about
// that: it is built on the real ayat (loaded live from quran.com) and authentic
// hadith, and anything from the historians is said to be from them, "and Allah
// knows best". This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const B3358 = (word) => H("bukhari", 3358, "Sahih al-Bukhari 3358", word);
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya, on the story of Ishaq");

export const ISHAQ = {
  id: "ishaq",
  title: "Ishaq",
  subtitle: "Good news to Ibrahim and Sarah",
  sources: "Told from the Quran and Sahih al-Bukhari. The Quran says little about Ishaq's own life, so a few details come from the historians, as Ibn Kathir records them, and are marked as such. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The First Believers",
      ar: "مؤمن غيري وغيرك",
      scenes: [
        { art: "iq-sarah", text: "Long before Ishaq was born, there was his mother, Sarah, the wife of Ibrahim. When Ibrahim called his people to Allah, she believed in him.", hadith: KATHIR },
        { art: "iq-onlytwo", text: "Ibrahim once told her: on the face of this earth there is no believer except me and you. Two people, alone in their faith, in a whole land of idols.", hadith: B3358("believer") },
        { art: "iq-leave", text: "Ibrahim said: I am leaving for my Lord. He will guide me. Sarah went with him, and so did Lut.", ayat: ["29:26"] },
        { art: "iq-road", text: "They left home, family and everything they knew, travelling from land to land for the sake of Allah.", ayat: ["21:71"] },
        { art: "iq-waiting", text: "Years passed. Ibrahim grew old, and Sarah grew old, and Allah had not given them a child. Still, they never stopped trusting Him.", hadith: KATHIR },
      ],
      quiz: [
        ["Who was Ishaq's mother?", ["Sarah", "Hajar", "Maryam", "Asiyah"], 0],
        ["How many believers did Ibrahim say there were in that land?", ["Only him and Sarah", "Hundreds", "None", "Everyone"], 0],
        ["Why did Ibrahim and Sarah leave their home?", ["For the sake of Allah", "For money", "To find a king", "For a holiday"], 0],
      ],
    },
    {
      n: 2,
      title: "The Cruel King",
      ar: "رد الله كيد الكافر",
      scenes: [
        { art: "iq-tyrant", text: "On their journey they came to the land of a cruel king. He was told that a stranger had arrived with a beautiful wife, and he sent for her.", hadith: B3358("tyrant") },
        { art: "iq-sister", text: "Ibrahim told Sarah: if he asks, say you are my sister, for you are my sister in Islam. There is no believer on this earth but you and me.", hadith: B3358("sister") },
        { art: "iq-wudu", text: "Sarah was taken to the palace. She was afraid, but she did what believers do. She made wudu, stood up, and prayed.", hadith: R("Sahih al-Bukhari 2217") },
        { art: "iq-seized", text: "When the king reached out to grab her, Allah seized him, and he could not move. He begged: pray to Allah for me, and I will not harm you.", hadith: B3358("confounded") },
        { art: "iq-again", text: "She prayed, and he was freed. But he tried again, and again Allah seized him, even harder. In the end he shouted at his guard: you have not brought me a human being, you have brought me a devil!", hadith: B3358("devil") },
        { art: "iq-hajar", text: "Frightened, the king let her go, and gave her a servant to take with her: Hajar.", hadith: B3358("hajar") },
        { art: "iq-praying", text: "All this time, Ibrahim had been standing in prayer. Sarah came back and said: Allah has turned the plot of the wicked man back on him, and He gave me Hajar to help me.", hadith: B3358("plot") },
      ],
      game: "choice",
      lesson: { text: "When Sarah was trapped and afraid, she didn't panic. She made wudu and prayed, and Allah protected her. When you are scared, turn to prayer first.", ar: "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ", ref: "Surah al-Baqarah 2:45 · Sahih al-Bukhari 3358" },
      quiz: [
        ["What did Sarah do when she was taken to the king?", ["Made wudu and prayed", "Ran away", "Shouted", "Gave up"], 0],
        ["What happened when the king tried to grab her?", ["Allah seized him", "He succeeded", "He fell asleep", "Nothing"], 0],
        ["Who did the king give to Sarah?", ["Hajar", "A soldier", "Gold", "A horse"], 0],
      ],
    },
    {
      n: 3,
      title: "Strangers at the Door",
      ar: "ضيف إبراهيم المكرمين",
      scenes: [
        { art: "iq-guests", text: "Many years later, guests came to Ibrahim's house and said: peace! He replied: peace! But he did not know who they were.", ayat: ["51:24", "51:25"] },
        { art: "iq-hurry", text: "At once, without fuss, he slipped away to his family, and came back with a fat calf, roasted. He placed it close to them: won't you eat?", ayat: ["51:26", "51:27"] },
        { art: "iq-noteat", text: "But their hands did not reach for the food. Ibrahim felt uneasy, and a little afraid of them.", ayat: ["11:70"] },
        { art: "iq-angels", text: "They said: do not be afraid. We are angels, sent to the people of Lut.", ayat: ["11:70"] },
        { art: "iq-standing", text: "And his wife Sarah was standing nearby, listening.", ayat: ["11:71"] },
      ],
      quiz: [
        ["What did Ibrahim bring his guests?", ["A fat roasted calf", "Only water", "Nothing", "Bread"], 0],
        ["Why did Ibrahim feel uneasy?", ["The guests did not eat", "They were rude", "They were late", "He was tired"], 0],
        ["Who were the guests really?", ["Angels", "Traders", "Kings", "Relatives"], 0],
      ],
    },
    {
      n: 4,
      title: "Sarah Laughs",
      ar: "فضحكت",
      scenes: [
        { art: "iq-laugh", text: "Sarah laughed. Then the angels gave her good news: a son, Ishaq. And after Ishaq, a grandson, Ya'qub.", ayat: ["11:71"] },
        { art: "iq-amazed", text: "She cried out: how can I have a child, when I am an old woman, and my husband here is an old man? This is truly amazing!", ayat: ["11:72"] },
        { art: "iq-face", text: "She came forward, struck her face in wonder, and said: an old woman, who never had a child?", ayat: ["51:29"] },
        { art: "iq-mercy", text: "The angels said: are you amazed at the command of Allah? The mercy of Allah and His blessings are upon you, O people of the house. He is Praiseworthy, Glorious.", ayat: ["11:73"] },
        { art: "iq-wise", text: "That is what your Lord has said. He is the All-Wise, the All-Knowing.", ayat: ["51:30"] },
        { art: "iq-ibasks", text: "Ibrahim too asked: do you give me this good news, when old age has already reached me? They said: we give you good news in truth, so do not be one of those who lose hope.", ayat: ["15:54", "15:55"] },
        { art: "iq-despair", text: "Ibrahim answered: and who loses hope in the mercy of his Lord, except those who are astray?", ayat: ["15:56"] },
      ],
      game: "words",
      lesson: { text: "Sarah and Ibrahim waited their whole lives, and Allah answered when they were very old. Nothing is too late or too hard for Allah. Never lose hope in His mercy.", ar: "وَمَن يَقْنَطُ مِن رَّحْمَةِ رَبِّهِ إِلَّا الضَّالُّونَ", ref: "Surah al-Hijr 15:56" },
      quiz: [
        ["What good news did Sarah receive?", ["A son, Ishaq, and after him Ya'qub", "Gold", "A palace", "Rain"], 0],
        ["Why was Sarah amazed?", ["She and Ibrahim were very old", "She didn't like the guests", "It was night", "She was tired"], 0],
        ["Who loses hope in Allah's mercy, according to Ibrahim?", ["Only those who are astray", "Everyone", "Old people", "Nobody can hope"], 0],
      ],
    },
    {
      n: 5,
      title: "A Boy of Knowledge",
      ar: "غلام عليم",
      scenes: [
        { art: "iq-knowledge", text: "The angels had promised a boy full of knowledge. And just as Allah said, the boy came.", ayat: ["51:28"] },
        { art: "iq-born", text: "Sarah held her baby son, Ishaq. Ibn Kathir mentions that Ibrahim was about a hundred years old, and Sarah about ninety. Allah knows best.", hadith: KATHIR },
        { art: "iq-praise", text: "Ibrahim praised his Lord: all praise is for Allah, who gave me, in my old age, Isma'il and Ishaq. My Lord truly hears every du'a.", ayat: ["14:39"] },
        { art: "iq-prayer", text: "My Lord, make me one who keeps up the prayer, and my children too. Our Lord, accept my du'a.", ayat: ["14:40"] },
        { art: "iq-forgive", text: "Our Lord, forgive me, and my parents, and the believers, on the Day the account is taken.", ayat: ["14:41"] },
        { art: "iq-brothers", text: "Now Ibrahim had two sons, far apart: Isma'il in the valley of Makkah, and Ishaq in the blessed land. Both would be prophets.", ayat: ["2:136"] },
      ],
      game: "words",
      lesson: { text: "Ibrahim's first thought for his children was prayer. The best thing you can ask for your family is that they stay close to Allah.", ar: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي", ref: "Surah Ibrahim 14:40" },
      quiz: [
        ["What kind of boy did the angels promise?", ["A boy full of knowledge", "A strong warrior", "A king", "A merchant"], 0],
        ["What did Ibrahim ask for his children?", ["To keep up the prayer", "To be rich", "To be famous", "To be tall"], 0],
        ["Who were Ibrahim's two sons?", ["Isma'il and Ishaq", "Yusuf and Musa", "Hud and Salih", "Nuh and Idris"], 0],
      ],
    },
    {
      n: 6,
      title: "A Prophet Among the Righteous",
      ar: "نبيا من الصالحين",
      scenes: [
        { art: "iq-prophet", text: "Allah says: We gave him good news of Ishaq, a prophet, one of the righteous.", ayat: ["37:112"] },
        { art: "iq-blessed", text: "We blessed him and Ishaq. Among their children would be those who do good, and those who clearly wrong themselves.", ayat: ["37:113"] },
        { art: "iq-gift", text: "We gave him Ishaq, and Ya'qub as an extra gift, and We made each of them righteous.", ayat: ["21:72"] },
        { art: "iq-leaders", text: "We made them leaders, guiding by Our command. We inspired them to do good, to keep up the prayer, and to give charity. And they worshipped Us alone.", ayat: ["21:73"] },
        { art: "iq-vision", text: "And remember Our servants Ibrahim, Ishaq and Ya'qub: men of strength and of vision.", ayat: ["38:45"] },
        { art: "iq-hereafter", text: "We chose them for a special purpose: always remembering the Home of the Hereafter. With Us, they are among the chosen, the very best.", ayat: ["38:46", "38:47"] },
      ],
      game: "sort",
      lesson: { text: "Allah praised Ishaq for doing good, praying, giving and remembering the Hereafter. These are things you can do today, just like a prophet did.", ar: "وَكَانُوا لَنَا عَابِدِينَ", ref: "Surah al-Anbiya 21:73" },
      quiz: [
        ["What does Allah call Ishaq?", ["A prophet, one of the righteous", "A king", "A poet", "A trader"], 0],
        ["What were Ibrahim, Ishaq and Ya'qub described as?", ["Men of strength and vision", "Rich men", "Soldiers", "Farmers"], 0],
        ["What did they always remember?", ["The Home of the Hereafter", "Their money", "Their houses", "Nothing"], 0],
      ],
    },
    {
      n: 7,
      title: "Ibrahim's Last Advice",
      ar: "ووصى بها إبراهيم بنيه",
      scenes: [
        { art: "iq-will", text: "Before he died, Ibrahim gathered his sons and gave them his last advice: O my sons, Allah has chosen this religion for you. So do not die except as Muslims.", ayat: ["2:132"] },
        { art: "iq-sarahdies", text: "The historians say that Sarah passed away in the blessed land, at Hebron, and Ibrahim buried her there. Allah knows best.", hadith: KATHIR },
        { art: "iq-married", text: "Ishaq grew into a man and married. The historians say his wife's name was Rifqa. Allah knows best.", hadith: KATHIR },
        { art: "iq-yaqub", text: "And just as the angels had promised Sarah, a grandson was born to the family: Ya'qub, the son of Ishaq.", ayat: ["11:71"] },
        { art: "iq-eachprophet", text: "Allah says: We gave Ibrahim Ishaq and Ya'qub, and We made each of them a prophet.", ayat: ["19:49"] },
        { art: "iq-honour", text: "We gave them of Our mercy, and We made them spoken of with truth and honour.", ayat: ["19:50"] },
      ],
      quiz: [
        ["What was Ibrahim's last advice to his sons?", ["Don't die except as Muslims", "Build a palace", "Become rich", "Leave the land"], 0],
        ["Who was Ishaq's son?", ["Ya'qub", "Isma'il", "Lut", "Hud"], 0],
        ["How does Allah say Ibrahim's family is remembered?", ["With truth and honour", "Badly", "Not at all", "As kings"], 0],
      ],
    },
    {
      n: 8,
      title: "A Family of Prophets",
      ar: "النبوة والكتاب",
      scenes: [
        { art: "iq-guided", text: "We gave him Ishaq and Ya'qub, and We guided each of them, as We guided Nuh before.", ayat: ["6:84"] },
        { art: "iq-book", text: "And We placed prophethood and the Book among his descendants.", ayat: ["29:27"] },
        { art: "iq-noble", text: "The Prophet ﷺ said: the noble one, son of the noble one, son of the noble one, son of the noble one: Yusuf, son of Ya'qub, son of Ishaq, son of Ibrahim.", hadith: H("bukhari", 3382, "Sahih al-Bukhari 3382", "isaac") },
        { art: "iq-chain", text: "From Ishaq came Ya'qub, and from Ya'qub came the twelve tribes, and from them Musa, Dawud, Sulayman, Zakariyya, Yahya and 'Isa.", ayat: ["2:136"] },
        { art: "iq-believe", text: "That is why we say: we believe in Allah, and in what was sent to Ibrahim, Isma'il, Ishaq, Ya'qub and the tribes. We make no difference between any of them.", ayat: ["3:84"] },
        { art: "iq-rest", text: "The historians say Ishaq lived to a great age, and was buried near his father Ibrahim at Hebron. Allah knows best.", hadith: KATHIR },
      ],
      game: "order",
      lesson: { text: "Ibrahim, Ishaq and Ya'qub passed their faith from parent to child, generation after generation. One day you will pass it on too. What you learn now is the start of that chain.", ref: "Sahih al-Bukhari 3382 · Surah al-'Ankabut 29:27" },
      quiz: [
        ["What did Allah place among Ibrahim's descendants?", ["Prophethood and the Book", "Gold", "Palaces", "Armies"], 0],
        ["Who did the Prophet ﷺ call 'the noble one, son of the noble one'?", ["Yusuf", "Lut", "Hud", "Idris"], 0],
        ["Which prophets came from Ishaq's line?", ["Musa, Dawud and 'Isa", "Hud and Salih", "Adam and Nuh", "None"], 0],
      ],
    },
  ],
  ending: [
    { art: "iq-endpromise", text: "A promise made to an old woman who laughed in wonder came true, and became a family of prophets that lasted thousands of years.", ayat: ["11:71"] },
    { art: "iq-endhope", text: "Ishaq's very birth is a lesson: never lose hope in the mercy of your Lord.", ayat: ["15:56"] },
    { art: "iq-endyaqub", text: "And the boy Ya'qub grew up. One day he would have twelve sons, and one of them, Yusuf, would be dearer to him than the whole world…", ayat: ["12:4"] },
  ],
  next: { id: "yaqub", art: "nextyaqub", text: "Eleven stars, the sun and the moon. A jealous plot, a shirt with false blood, and a father's beautiful patience. This is the story of Ya'qub…", ayat: ["12:18"] },
  sorts: {
    6: {
      title: "What Allah praised",
      sub: "Allah praised Ishaq for doing good, praying and giving. Sort each one.",
      bins: ["Like Ishaq", "Not like Ishaq"],
      items: [
        ["Praying on time", 0], ["Giving some of your pocket money to charity", 0], ["Helping a younger child", 0], ["Remembering that this life ends", 0],
        ["Skipping prayer for a game", 1], ["Keeping everything for yourself", 1], ["Laughing at someone who is struggling", 1], ["Thinking only about this world", 1],
      ],
    },
  },
  play: {
    2: {
      title: "Turn to prayer",
      sub: "Sarah prayed when she was afraid. What would you do?",
      rounds: [
        { q: "You have a big test tomorrow and you feel scared. What helps most?", options: [
          ["Study, then pray and ask Allah for help", true, "Sarah did what she could and turned to prayer. Do your part, and trust Allah with the rest."],
          ["Stay up all night worrying", false, "Worry doesn't help. Prayer calms the heart."],
          ["Give up, it's hopeless", false, "Sarah was in far more danger and didn't give up on Allah."],
        ] },
        { q: "Someone is being mean to you and you feel small. What can you do?", options: [
          ["Tell a trusted adult and make du'a", true, "Sarah turned to Allah, and Allah protected her. Asking for help is strong, not weak."],
          ["Be mean back", false, "Sarah didn't fight back with evil. Allah defended her."],
          ["Keep it all inside", false, "You don't have to face it alone. Talk to someone, and to Allah."],
        ] },
        { q: "You hear scary news and everyone is panicking. What would Sarah do?", options: [
          ["Stay calm, make wudu and pray", true, "Wudu and prayer gave Sarah calm and strength in the worst moment of her life."],
          ["Panic with everyone", false, "Panic spreads fear. Prayer spreads calm."],
          ["Scroll the news for hours", false, "Filling your heart with fear doesn't help. Fill it with dhikr and prayer instead."],
        ] },
      ],
    },
    4: {
      title: "The angels' greeting",
      sub: "Build what the angels said to Ibrahim's family (11:73). Tap the Arabic words in order.",
      words: [["رَحْمَتُ", "The mercy"], ["اللَّهِ", "of Allah"], ["وَبَرَكَاتُهُ", "and His blessings"], ["عَلَيْكُمْ", "are upon you"], ["أَهْلَ", "O people"], ["الْبَيْتِ", "of the house"]],
      say: "Rahmatullahi wa barakatuhu 'alaykum ahlal-bayt.",
      meaning: "“The mercy of Allah and His blessings are upon you, O people of the house.” This is where 'wa rahmatullahi wa barakatuh' in our salam comes from.",
    },
    5: {
      title: "Ibrahim's du'a for his children",
      sub: "Build Ibrahim's du'a (14:40). Tap the Arabic words in order.",
      words: [["رَبِّ", "My Lord"], ["اجْعَلْنِي", "make me"], ["مُقِيمَ", "one who keeps up"], ["الصَّلَاةِ", "the prayer"], ["وَمِن", "and from"], ["ذُرِّيَّتِي", "my children"]],
      say: "Rabbij'alni muqimas-salati wa min dhurriyyati.",
      meaning: "“My Lord, make me one who keeps up the prayer, and my children too.” A du'a for you and your whole family.",
    },
  },
  order: [
    "Sarah believes with Ibrahim",
    "They leave their land for Allah",
    "Allah saves Sarah from the cruel king",
    "Angels visit Ibrahim as guests",
    "Sarah laughs and hears the good news",
    "Ishaq is born to the old couple",
    "Ibrahim advises his sons to die as Muslims",
    "Ya'qub is born, just as promised",
  ],
};
