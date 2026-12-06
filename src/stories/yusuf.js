// The story of Prophet Yusuf (peace be upon him), son of Ya'qub, son of Ishaq,
// son of Ibrahim. Allah calls it "the best of stories" (12:3) and tells it in
// one whole surah, so this follows Surah Yusuf closely, with the real ayat
// (loaded live from quran.com) and authentic hadith. Nothing here is taken from
// the People of the Book: names and details the Quran leaves out stay out.
// This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });

export const YUSUF = {
  id: "yusuf",
  title: "Yusuf",
  subtitle: "The best of stories",
  sources: "Told from Surah Yusuf, Sahih al-Bukhari and Sahih Muslim. The Quran doesn't name the people around Yusuf, so neither do we. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The Best of Stories",
      ar: "أحسن القصص",
      scenes: [
        { art: "ys-book", text: "Allah says: We tell you the best of stories, in this Quran that We have revealed to you. Before it, you were among those who did not know.", ayat: ["12:3"] },
        { art: "ys-noble", text: "The Prophet ﷺ said: the noble one, son of the noble one, son of the noble one, son of the noble one, is Yusuf, son of Ya'qub, son of Ishaq, son of Ibrahim.", hadith: H("bukhari", 3382, "Sahih al-Bukhari 3382", "honorable") },
        { art: "ys-boy", text: "Yusuf was a young boy, living with his father Ya'qub and his eleven brothers among the tents and flocks of the open country.", ayat: ["12:7"] },
        { art: "ys-dream", text: "One morning he ran to his father: O my father, I saw eleven stars, and the sun and the moon. I saw them bowing down to me.", ayat: ["12:4"] },
        { art: "ys-secret", text: "Ya'qub said: my dear son, don't tell your brothers about your dream, or they will plot against you. Shaytan is a clear enemy to people.", ayat: ["12:5"] },
        { art: "ys-chosen", text: "Your Lord will choose you, and teach you the meaning of dreams, and complete His favour on you, as He completed it on your fathers, Ibrahim and Ishaq.", ayat: ["12:6"] },
        { art: "ys-signs", text: "Allah says: in Yusuf and his brothers there are signs for those who ask. Every part of this story has a lesson in it.", ayat: ["12:7"] },
      ],
      quiz: [
        ["What does Allah call the story of Yusuf?", ["The best of stories", "The saddest story", "The oldest story", "A short story"], 0],
        ["What did Yusuf see in his dream?", ["Eleven stars, the sun and the moon bowing", "Seven cows", "A ship", "A burning fire"], 0],
        ["Who was Yusuf's great-grandfather?", ["Ibrahim", "Nuh", "Musa", "Adam"], 0],
      ],
    },
    {
      n: 2,
      title: "The Bottom of the Well",
      ar: "غيابت الجب",
      scenes: [
        { art: "ys-jealous", text: "His brothers said: Yusuf and his brother are dearer to our father than we are, even though we are a strong group. Our father is clearly wrong.", ayat: ["12:8"] },
        { art: "ys-plot", text: "One said: kill Yusuf, or throw him into some far land, and your father's attention will be yours alone. Another said: don't kill him. Throw him into the bottom of a well.", ayat: ["12:9", "12:10"] },
        { art: "ys-take", text: "They talked their father into letting Yusuf come with them to play, promising to look after him. And they took him far out into the wilderness.", ayat: ["12:12"] },
        { art: "ys-throw", text: "They all agreed to put him into the bottom of the well. The light above him became a small circle, far away.", ayat: ["12:15"] },
        { art: "ys-inspire", text: "But in the dark, Allah sent him a message: one day you will tell them about this deed of theirs, when they do not realise who you are.", ayat: ["12:15"] },
        { art: "ys-wolf", text: "That night the brothers went home weeping, with his shirt stained with false blood. A wolf ate him, they said. Ya'qub said: patience is beautiful.", ayat: ["12:16", "12:18"] },
      ],
      game: "steady",
      lesson: { text: "Alone at the bottom of a well, Yusuf was not alone. Allah was with him, and sent him hope in the dark. Whatever hole you feel stuck in, Allah sees you there.", ar: "وَأَوْحَيْنَا إِلَيْهِ", ref: "Surah Yusuf 12:15" },
      quiz: [
        ["Why did the brothers plot against Yusuf?", ["Jealousy of their father's love", "He stole from them", "He was rude", "A king told them to"], 0],
        ["Where did they throw Yusuf?", ["Into the bottom of a well", "Into the sea", "Into a fire", "Into a cave"], 0],
        ["What did Allah tell Yusuf in the well?", ["One day you will tell them what they did", "You will die here", "Run away", "Nothing"], 0],
      ],
    },
    {
      n: 3,
      title: "Sold for a Few Coins",
      ar: "بثمن بخس",
      scenes: [
        { art: "ys-caravan", text: "A caravan came by, and sent its water-drawer to the well. He let down his bucket.", ayat: ["12:19"] },
        { art: "ys-bucket", text: "When he pulled it up, he cried out: what good news! Here is a boy! And they hid him away as goods to sell.", ayat: ["12:19"] },
        { art: "ys-sold", text: "They sold him for a low price, a handful of silver coins. They didn't think he was worth much at all.", ayat: ["12:20"] },
        { art: "ys-egypt", text: "The caravan crossed the desert to Egypt, the greatest kingdom of its time, with its river and its great buildings.", ayat: ["12:21"] },
        { art: "ys-aziz", text: "There, a powerful minister of Egypt, called al-'Aziz, bought him, and said to his wife: make his stay here a good one. Perhaps he will benefit us, or we will adopt him as our son.", ayat: ["12:21"] },
        { art: "ys-established", text: "Allah says: this is how We settled Yusuf in the land. Allah always gets what He wills, but most people do not know.", ayat: ["12:21"] },
        { art: "ys-wisdom", text: "He grew up in that house, and when he reached his full strength, Allah gave him wisdom and knowledge. That is how We reward those who do good.", ayat: ["12:22"] },
      ],
      game: "choice",
      lesson: { text: "The caravan sold Yusuf for a few coins. People didn't know his worth, but Allah did. Your value isn't what people think of you. It's who you are with Allah.", ar: "وَاللَّهُ غَالِبٌ عَلَىٰ أَمْرِهِ", ref: "Surah Yusuf 12:21" },
      quiz: [
        ["Who found Yusuf in the well?", ["A water-drawer from a caravan", "His father", "His brothers", "A king"], 0],
        ["How much was Yusuf sold for?", ["A few silver coins", "A bag of gold", "A camel", "Nothing"], 0],
        ["What did Allah give Yusuf when he grew up?", ["Wisdom and knowledge", "Gold", "An army", "A ship"], 0],
      ],
    },
    {
      n: 4,
      title: "The Locked Doors",
      ar: "معاذ الله",
      scenes: [
        { art: "ys-palace", text: "Yusuf grew into a young man of great beauty. When the Prophet ﷺ met him on the night of the Mi'raj, he said: he had been given half of all beauty.", hadith: R("Sahih Muslim 162") },
        { art: "ys-doors", text: "Then came his hardest test. The wife of al-'Aziz tried to tempt him. She locked the doors, and said: come to me.", ayat: ["12:23"] },
        { art: "ys-refuge", text: "Yusuf said: I seek refuge in Allah! Your husband is my master, who gave me a good home. Wrongdoers never succeed.", ayat: ["12:23"] },
        { art: "ys-proof", text: "Allah showed him a clear sign from his Lord, to keep him away from evil. Allah says: he was one of Our sincere servants.", ayat: ["12:24"] },
        { art: "ys-run", text: "Yusuf ran for the door. She ran after him and grabbed his shirt from behind, and it tore.", ayat: ["12:25"] },
        { art: "ys-master", text: "At the door, they found her husband standing there! She said at once: what punishment is there for someone who wanted to harm your wife, except prison or a painful punishment?", ayat: ["12:25"] },
        { art: "ys-witness", text: "Yusuf said: she tried to tempt me. And a witness from her own family said: look at the shirt. If it's torn from the front, she's telling the truth. If it's torn from the back, he is.", ayat: ["12:26", "12:27"] },
        { art: "ys-torn", text: "The shirt was torn from the back. Her husband said: this is your plotting. Yusuf, forget about this. And you, ask forgiveness for your sin.", ayat: ["12:28", "12:29"] },
        { art: "ys-shade", text: "The Prophet ﷺ said that on the Day of Judgement, Allah will shade a young man who is called by a woman of beauty and status, and says: I fear Allah.", hadith: H("bukhari", 660, "Sahih al-Bukhari 660", "shade") },
      ],
      game: "choice",
      lesson: { text: "When every door was locked, Yusuf ran towards the one way out: Allah. Saying 'I seek refuge in Allah' and walking away is real strength, online and offline.", ar: "مَعَاذَ اللَّهِ", ref: "Surah Yusuf 12:23" },
      quiz: [
        ["What did Yusuf say when he was tempted?", ["I seek refuge in Allah", "Yes", "Maybe later", "Nothing"], 0],
        ["How did the witness show Yusuf was innocent?", ["His shirt was torn from the back", "Yusuf cried", "A bird spoke", "The door was open"], 0],
        ["Who does Allah shade on the Day of Judgement, in the hadith?", ["A young man who says 'I fear Allah' and refuses", "Only kings", "Only the rich", "Nobody"], 0],
      ],
    },
    {
      n: 5,
      title: "Prison Is Dearer to Me",
      ar: "السجن أحب إلي",
      scenes: [
        { art: "ys-gossip", text: "The story spread. Women in the city gossiped: the minister's wife is chasing her young servant. She has clearly gone astray.", ayat: ["12:30"] },
        { art: "ys-banquet", text: "When she heard, she invited them to a banquet, gave each of them a knife and fruit to cut, and then said to Yusuf: come out to them.", ayat: ["12:31"] },
        { art: "ys-knives", text: "When they saw him, they were so amazed that they cut their own hands. They said: Allah save us! This is no human being. This is nothing but a noble angel!", ayat: ["12:31"] },
        { art: "ys-threat", text: "She said: this is the one you blamed me for. If he won't do what I tell him, he will be put in prison and humiliated.", ayat: ["12:32"] },
        { art: "ys-prison-dua", text: "Yusuf turned to his Lord: my Lord, prison is dearer to me than what they are calling me to. Unless You turn their plots away from me, I may give in and be one of the foolish.", ayat: ["12:33"] },
        { art: "ys-answered", text: "His Lord answered him and turned their plots away from him. He is the All-Hearing, the All-Knowing.", ayat: ["12:34"] },
        { art: "ys-jailed", text: "Even after seeing the signs of his innocence, they decided to put him in prison for a while, to hide the scandal. An innocent man, behind bars.", ayat: ["12:35"] },
      ],
      game: "words",
      lesson: { text: "Yusuf chose prison over sin. He didn't trust his own strength: he asked Allah to protect him. Being strong means knowing you need Allah's help.", ar: "رَبِّ السِّجْنُ أَحَبُّ إِلَيَّ", ref: "Surah Yusuf 12:33" },
      quiz: [
        ["What happened when the women saw Yusuf?", ["They cut their hands in amazement", "They laughed", "They ran away", "They fainted"], 0],
        ["What did Yusuf say was dearer to him?", ["Prison", "Gold", "The palace", "Egypt"], 0],
        ["Was Yusuf guilty when he was put in prison?", ["No, he was innocent", "Yes", "Nobody knows", "Partly"], 0],
      ],
    },
    {
      n: 6,
      title: "Two Prisoners, Two Dreams",
      ar: "يا صاحبي السجن",
      scenes: [
        { art: "ys-cell", text: "Two young men were thrown into prison with him. One said: I dreamt I was pressing grapes for wine. The other said: I dreamt I was carrying bread on my head, and birds were eating from it.", ayat: ["12:36"] },
        { art: "ys-gooddoer", text: "Tell us what it means, they said. We can see that you are one of those who do good.", ayat: ["12:36"] },
        { art: "ys-first", text: "Before answering, Yusuf used the moment for something greater: I have left the way of people who don't believe in Allah. I follow the way of my fathers, Ibrahim, Ishaq and Ya'qub.", ayat: ["12:37", "12:38"] },
        { art: "ys-lords", text: "O my two prison companions: are many different lords better, or Allah, the One, the Irresistible?", ayat: ["12:39"] },
        { art: "ys-names", text: "What you worship besides Him are only names you and your fathers made up. Judgement belongs to Allah alone. That is the right religion, but most people do not know.", ayat: ["12:40"] },
        { art: "ys-meanings", text: "Then he answered: one of you will pour wine for his master, the king. The other will be executed, and birds will eat from his head. The matter is decided.", ayat: ["12:41"] },
        { art: "ys-remember", text: "To the one he knew would be freed, he said: mention me to your master. But Shaytan made him forget, and Yusuf stayed in prison for several years.", ayat: ["12:42"] },
      ],
      game: "sort",
      lesson: { text: "Even in prison, Yusuf was a caller to Allah. He was kind, honest and helpful, and people trusted him. Wherever you are, you can be a good example.", ar: "يَا صَاحِبَيِ السِّجْنِ", ref: "Surah Yusuf 12:39" },
      quiz: [
        ["What did Yusuf talk about before explaining the dreams?", ["Worshipping Allah alone", "Escaping", "Money", "The weather"], 0],
        ["What did Yusuf ask the freed man to do?", ["Mention him to the king", "Bring food", "Find his brothers", "Nothing"], 0],
        ["Why did Yusuf stay in prison for years?", ["Shaytan made the man forget", "Yusuf wanted to stay", "The king hated him", "He was guilty"], 0],
      ],
    },
    {
      n: 7,
      title: "Seven Fat Cows",
      ar: "سبع بقرات سمان",
      scenes: [
        { art: "ys-kingdream", text: "One night, the king of Egypt had a strange dream: seven fat cows being eaten by seven thin cows, and seven green ears of grain, and seven dry ones.", ayat: ["12:43"] },
        { art: "ys-court", text: "He asked his chiefs what it meant. They said: just a jumble of dreams. We don't know how to explain dreams like these.", ayat: ["12:44"] },
        { art: "ys-recall", text: "Then the man who had been freed, after all those years, suddenly remembered. He said: let me go. I know who can explain it.", ayat: ["12:45"] },
        { art: "ys-truthful", text: "He came to the prison: Yusuf, O man of truth, explain to us seven fat cows eaten by seven thin ones, and seven green ears and seven dry.", ayat: ["12:46"] },
        { art: "ys-plan", text: "Yusuf explained, and gave a plan: farm for seven years as usual. Whatever you harvest, leave it in its ears, except the little you eat.", ayat: ["12:47"] },
        { art: "ys-lean", text: "Then seven hard years will come, which will eat up what you stored, except a little. Then a year will come with rain and relief for the people.", ayat: ["12:48", "12:49"] },
        { art: "ys-nogrudge", text: "Yusuf didn't say: first get me out. He didn't blame anyone. He just helped, straight away, to save a whole nation from hunger.", ayat: ["12:47"] },
      ],
      game: "granary",
      lesson: { text: "Yusuf's plan was simple: in the good years, save for the hard ones. That works for grain, money, time and iman. Store up good while it's easy.", ar: "فَذَرُوهُ فِي سُنبُلِهِ", ref: "Surah Yusuf 12:47" },
      quiz: [
        ["What did the king see in his dream?", ["Seven fat cows eaten by seven thin cows", "Eleven stars", "A burning city", "A flood"], 0],
        ["How should the harvest be stored, according to Yusuf?", ["Left in its ears", "Thrown in the river", "Sold at once", "Eaten quickly"], 0],
        ["What came after the seven hard years?", ["A year of rain and relief", "Another famine", "A war", "Nothing"], 0],
      ],
    },
    {
      n: 8,
      title: "From Prison to Palace",
      ar: "الآن حصحص الحق",
      scenes: [
        { art: "ys-summon", text: "The king said: bring him to me! But when the messenger came, Yusuf said: go back to your master, and ask him about the women who cut their hands.", ayat: ["12:50"] },
        { art: "ys-patient", text: "Yusuf wanted his name cleared before he walked out. The Prophet ﷺ admired this, saying: if I had stayed in prison as long as Yusuf did, I would have accepted the offer.", hadith: H("bukhari", 3372, "Sahih al-Bukhari 3372", "prison") },
        { art: "ys-inquiry", text: "The king questioned the women. They said: Allah save us! We know nothing bad about him.", ayat: ["12:51"] },
        { art: "ys-confess", text: "The wife of al-'Aziz said: now the truth has come out. It was I who tried to tempt him. He is one of the truthful.", ayat: ["12:51"] },
        { art: "ys-king", text: "The king said: bring him to me, I will keep him for myself. And when he spoke with him, he said: from today you are with us, trusted and honoured.", ayat: ["12:54"] },
        { art: "ys-stores", text: "Yusuf said: put me in charge of the storehouses of the land. I am a careful guardian, and I know what I'm doing.", ayat: ["12:55"] },
        { art: "ys-settled", text: "And so Allah settled Yusuf in the land, to live wherever he wished. Allah says: We never waste the reward of those who do good.", ayat: ["12:56"] },
      ],
      game: "choice",
      lesson: { text: "Yusuf asked for a job he was good at, because people needed it. Know your skills, and use them to serve others. That's not pride, it's responsibility.", ar: "إِنِّي حَفِيظٌ عَلِيمٌ", ref: "Surah Yusuf 12:55" },
      quiz: [
        ["Why didn't Yusuf leave prison at once?", ["He wanted his innocence proven first", "He liked prison", "He was asleep", "He was afraid"], 0],
        ["What job did Yusuf ask for?", ["In charge of the storehouses", "Army general", "King", "Gardener"], 0],
        ["Whose reward does Allah never waste?", ["Those who do good", "The rich", "Kings", "Nobody's"], 0],
      ],
    },
    {
      n: 9,
      title: "The Brothers Come to Egypt",
      ar: "وجاء إخوة يوسف",
      scenes: [
        { art: "ys-famine", text: "The hard years came, just as Yusuf had said. Hunger spread, even to the land where Ya'qub and his sons lived, and people came to Egypt from far away to buy grain.", ayat: ["12:58"] },
        { art: "ys-recognise", text: "Yusuf's brothers came and stood before him. He knew them at once, but they had no idea who he was.", ayat: ["12:58"] },
        { art: "ys-bring", text: "He gave them their grain and said: next time, bring me your brother from your father. If you don't, there will be no grain for you.", ayat: ["12:59", "12:60"] },
        { art: "ys-binyamin", text: "When they returned with his younger brother, Yusuf took him aside: I am your brother. Don't be sad about what they used to do.", ayat: ["12:69"] },
        { art: "ys-cup", text: "Then he had the king's measuring cup put into his brother's bag. A caller shouted: O caravan, you are thieves! The king's cup is missing!", ayat: ["12:70", "12:72"] },
        { art: "ys-search", text: "They searched the brothers' bags one by one, and found it in the youngest brother's bag. So Yusuf could keep his brother with him.", ayat: ["12:76"] },
        { art: "ys-above", text: "Allah says: We raise in rank whoever We will. And above everyone who has knowledge, there is one who knows more.", ayat: ["12:76"] },
        { art: "ys-eldest", text: "The eldest brother refused to go home: I will not leave this land until my father allows me, or Allah decides for me.", ayat: ["12:80"] },
      ],
      game: "choice",
      lesson: { text: "Yusuf had power over the brothers who hurt him, and he didn't take revenge. He was planning to bring his family back together, not to pay them back.", ar: "وَفَوْقَ كُلِّ ذِي عِلْمٍ عَلِيمٌ", ref: "Surah Yusuf 12:76" },
      quiz: [
        ["Did the brothers recognise Yusuf?", ["No, but he knew them", "Yes, at once", "Only the eldest", "Only by his voice"], 0],
        ["What was put into the youngest brother's bag?", ["The king's measuring cup", "Gold", "A letter", "A shirt"], 0],
        ["Who is above everyone who has knowledge?", ["One who knows more", "The king", "Nobody", "The eldest"], 0],
      ],
    },
    {
      n: 10,
      title: "\"I Am Yusuf\"",
      ar: "أنا يوسف",
      scenes: [
        { art: "ys-plea", text: "The brothers came back a third time, poor and humbled: O minister, hardship has hit us and our family. Give us full measure, and be charitable to us.", ayat: ["12:88"] },
        { art: "ys-reveal", text: "Yusuf said: do you know what you did to Yusuf and his brother, when you were ignorant? They gasped: are you really Yusuf? He said: I am Yusuf, and this is my brother.", ayat: ["12:89", "12:90"] },
        { art: "ys-reward", text: "Allah has been gracious to us. Whoever fears Allah and is patient, Allah never wastes the reward of those who do good.", ayat: ["12:90"] },
        { art: "ys-forgive", text: "They said: by Allah, Allah has preferred you over us, and we were truly wrong. Yusuf said: no blame on you today. May Allah forgive you. He is the most merciful of all.", ayat: ["12:91", "12:92"] },
        { art: "ys-shirt", text: "Take this shirt of mine and lay it over my father's face. He will see again. Then bring all your family to me.", ayat: ["12:93"] },
        { art: "ys-reunion", text: "Ya'qub came to Egypt with the whole family. Yusuf held his parents close, raised them up onto the throne, and they all bowed before him in greeting.", ayat: ["12:99", "12:100"] },
        { art: "ys-fulfilled", text: "Yusuf said: O my father, this is the meaning of my dream from long ago. My Lord has made it come true. Eleven stars, the sun and the moon.", ayat: ["12:100"] },
        { art: "ys-dua", text: "Then Yusuf turned to his Lord: Creator of the heavens and the earth, You are my protector in this world and the next. Let me die as a Muslim, and join me with the righteous.", ayat: ["12:101"] },
      ],
      game: "words",
      lesson: { text: "After everything, power, a palace, his family back, Yusuf's last du'a wasn't for more of this world. It was to die as a Muslim. That was what mattered most to him.", ar: "تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ", ref: "Surah Yusuf 12:101" },
      quiz: [
        ["What did Yusuf say to his brothers when he revealed himself?", ["No blame on you today", "You will be punished", "Go to prison", "Leave Egypt"], 0],
        ["What did the shirt do for Ya'qub?", ["Brought his sight back", "Kept him warm", "Nothing", "Made him young"], 0],
        ["What did Yusuf ask for in his last du'a?", ["To die as a Muslim and join the righteous", "More gold", "A bigger palace", "Revenge"], 0],
      ],
    },
  ],
  ending: [
    { art: "ys-endwell", text: "From the bottom of a well, to slavery, to prison, to the treasury of Egypt. Every hard step was taking Yusuf exactly where Allah wanted him.", ayat: ["12:21"] },
    { art: "ys-endpatience", text: "Allah says: whoever fears Allah and is patient, Allah never wastes the reward of those who do good. That is the whole story of Yusuf, in one line.", ayat: ["12:90"] },
    { art: "ys-endlesson", text: "In their stories there is a lesson for people of understanding. It is not a made-up tale, but a guidance and a mercy for those who believe.", ayat: ["12:111"] },
  ],
  next: { id: "ayyub", art: "nextayyub", text: "A man who had everything: wealth, children, health. Then, one by one, he lost it all. And still he said: al-hamdu lillah. This is the story of Ayyub…", ayat: ["21:83"] },
  sorts: {
    6: {
      title: "One Lord, or many?",
      sub: "Yusuf asked: are many lords better, or Allah, the One? Sort what people rely on.",
      bins: ["Relying on Allah", "False 'lords'"],
      items: [
        ["Making du'a before a big exam", 0], ["Saying 'in sha Allah' about plans", 0], ["Doing your best, then trusting Allah with the result", 0], ["Thanking Allah when things go well", 0],
        ["A lucky charm to 'protect' you", 1], ["Horoscopes deciding your day", 1], ["Doing anything for followers and likes", 1], ["Thinking money can fix everything", 1],
      ],
    },
  },
  play: {
    3: {
      title: "Know your worth",
      sub: "People sold Yusuf cheap. Allah knew his worth. What would you do?",
      rounds: [
        { q: "Someone at school says you'll never be good at anything. What do you do?", options: [
          ["Ignore it, keep working, and remember Allah knows your worth", true, "The caravan thought Yusuf was cheap. He became the treasurer of Egypt."],
          ["Believe them and give up", false, "What people think of you doesn't decide your future. Allah does."],
          ["Insult them back worse", false, "Yusuf never answered harm with harm."],
        ] },
        { q: "You moved to a new place and feel like nobody knows you. What helps most?", options: [
          ["Be kind and honest, and trust Allah to open doors", true, "Yusuf arrived in Egypt as a stranger and a servant. His character won people over."],
          ["Hide in your room forever", false, "Yusuf made the best of where Allah put him."],
          ["Pretend to be someone else to fit in", false, "Yusuf stayed himself, and true to Allah."],
        ] },
        { q: "A big thing goes wrong in your life. How should you see it?", options: [
          ["Allah may be taking me somewhere better, even if I can't see it yet", true, "The well led to the palace. Allah always gets what He wills (12:21)."],
          ["My life is ruined", false, "Yusuf's darkest moment was the start of his rise."],
          ["Allah has forgotten me", false, "Allah spoke to Yusuf at the bottom of the well."],
        ] },
      ],
    },
    4: {
      title: "Find the way out",
      sub: "Yusuf said 'I seek refuge in Allah' and ran for the door. Pick the way out.",
      rounds: [
        { q: "A friend sends you a link to something you know is haram to look at. What do you do?", options: [
          ["Don't open it, say a'udhu billah, and tell them you're not into that", true, "That's Yusuf's way: refuse, seek refuge, and walk away."],
          ["Just look once, nobody will know", false, "Allah knows. Yusuf said: I fear Allah, even when the doors were locked."],
          ["Save it for later", false, "Leaving the door open makes it harder to walk away."],
        ] },
        { q: "You're alone, and something tempting is right in front of you. What helps most?", options: [
          ["Remember Allah sees you, and leave the situation", true, "Yusuf didn't stand there arguing. He ran to the door."],
          ["Tell yourself you're strong enough to handle it", false, "Yusuf asked Allah for help; he didn't trust his own strength (12:33)."],
          ["Stay and see what happens", false, "Staying near a temptation is how people fall."],
        ] },
        { q: "Your friends are mocking you for not joining something wrong. What now?", options: [
          ["Stay firm. Allah's approval matters more than theirs", true, "Yusuf chose prison over sin. Allah raised him for it."],
          ["Join in so they stop laughing", false, "Their laughter ends. The consequences don't."],
          ["Drop your faith around them", false, "Yusuf never hid who he was."],
        ] },
      ],
    },
    5: {
      title: "Yusuf's du'a",
      sub: "Build the words Yusuf said when he was pressured to sin (12:33). Tap the Arabic words in order.",
      words: [["رَبِّ", "My Lord"], ["السِّجْنُ", "prison"], ["أَحَبُّ", "is dearer"], ["إِلَيَّ", "to me"], ["مِمَّا", "than what"], ["يَدْعُونَنِي", "they call me"], ["إِلَيْهِ", "to"]],
      say: "Rabbis-sijnu ahabbu ilayya mimma yad'unani ilayh.",
      meaning: "“My Lord, prison is dearer to me than what they call me to.” Some things are worth losing everything for.",
    },
    8: {
      title: "Use your skills",
      sub: "Yusuf said: I am a careful guardian and I know my work (12:55). What would you do?",
      rounds: [
        { q: "Your class needs someone to manage the money for a charity sale. You're good at maths. What do you do?", options: [
          ["Offer to help, and be honest and careful with every coin", true, "Yusuf offered his skill to serve people, and was trustworthy with it."],
          ["Stay quiet, someone else will do it", false, "If you can help, help. Yusuf stepped up when Egypt needed him."],
          ["Offer, then take a little for yourself", false, "Yusuf was 'hafeedh', a careful guardian. Trust is everything."],
        ] },
        { q: "Someone treated you unfairly, and now you have the chance to help them. What would Yusuf do?", options: [
          ["Help them anyway", true, "Yusuf saved Egypt from hunger after Egypt jailed him for nothing."],
          ["Refuse until they apologise", false, "Yusuf helped first, then asked for the truth to come out."],
          ["Help, but make them feel bad about it", false, "Yusuf never rubbed people's mistakes in their faces."],
        ] },
        { q: "You're accused of something you didn't do. What's the best way?", options: [
          ["Stay calm, ask for the truth to be checked, and trust Allah", true, "Yusuf asked the king to look into the matter, and the truth came out."],
          ["Shout and get angry", false, "Yusuf stayed patient, even after years in prison."],
          ["Admit to it just to end the trouble", false, "Yusuf never accepted a lie, even to get out of prison."],
        ] },
      ],
    },
    9: {
      title: "Power and mercy",
      sub: "Yusuf had power over the brothers who hurt him. What would you do?",
      rounds: [
        { q: "The person who bullied you last year now needs your help with homework. What do you do?", options: [
          ["Help them kindly", true, "Yusuf gave his brothers grain, and more, though they had thrown him in a well."],
          ["Laugh and walk away", false, "Yusuf never used his power to humiliate."],
          ["Help, but tell everyone what they did", false, "Yusuf kept his brothers' secret until the right time."],
        ] },
        { q: "You find out a secret that could embarrass someone who wronged you. What now?", options: [
          ["Keep it to yourself", true, "Yusuf kept his secret and theirs, and Allah planned the rest."],
          ["Post it online", false, "Exposing people is not what Yusuf did."],
          ["Use it to make them do what you want", false, "That's using power to harm. Yusuf used his to heal."],
        ] },
        { q: "Your little brother breaks your favourite thing and says sorry. What do you say?", options: [
          ["It's okay, no blame on you", true, "“No blame on you today” (12:92). Forgiving is strength."],
          ["I'll never forgive you", false, "Yusuf forgave far worse than a broken thing."],
          ["Break something of his", false, "Revenge just doubles the hurt."],
        ] },
      ],
    },
    10: {
      title: "Yusuf's last du'a",
      sub: "Build the end of Yusuf's du'a (12:101). Tap the Arabic words in order.",
      words: [["تَوَفَّنِي", "Take my soul"], ["مُسْلِمًا", "as a Muslim"], ["وَأَلْحِقْنِي", "and join me"], ["بِالصَّالِحِينَ", "with the righteous"]],
      say: "Tawaffani musliman wa alhiqni bis-salihin.",
      meaning: "“Let me die as a Muslim, and join me with the righteous.” The du'a of a man who had everything, and wanted only this.",
    },
  },
};
