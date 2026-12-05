// The story of Prophet Ibrahim (peace be upon him), Khalil Allah.
// Our own short narration, built on the real ayat (loaded live from quran.com)
// and authentic hadith. His life in Makkah with Hajar and Isma'il, the dream
// and the building of the Ka'bah are told in the story of Isma'il, which
// comes after Lut. The king who argued is not named in the Quran; Ibn Kathir
// says historians call him Namrud, and we say no more than that.
// This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });

export const IBRAHIM = {
  id: "ibrahim",
  title: "Ibrahim",
  subtitle: "The friend of Allah, and the fire made cool",
  sources: "Told from the Quran and Sahih al-Bukhari. His years in Makkah with Hajar and Isma'il, the dream and the Ka'bah come in the story of Isma'il. Isra'iliyyat details (such as the story of the gecko's size, or how long he stayed in the fire) are left out.",
  chapters: [
    {
      n: 1,
      title: "A Young Man of Truth",
      ar: "صديقًا نبيًا",
      scenes: [
        { art: "ib-iraq", text: "Long after Nuh, in the land of Iraq, there lived a people who worshipped idols, and the stars, the moon and the sun.", ayat: [] },
        { art: "ib-truth", text: "Among them grew up a young man whom Allah calls a man of truth and a prophet: Ibrahim.", ayat: ["19:41"] },
        { art: "ib-judgement", text: "Allah had given Ibrahim sound judgement from his youth, and Allah knew him well.", ayat: ["21:51"] },
        { art: "ib-azar", text: "His own father, Azar, carved and served idols. Ibrahim said to him: do you take idols as gods? I see you and your people clearly lost.", ayat: ["6:74"] },
        { art: "ib-statues", text: "What are these statues that you sit before so devotedly? he asked his people. They said: we found our fathers worshipping them.", ayat: ["21:52", "21:53"] },
        { art: "ib-dotheyhear", text: "Ibrahim asked: do they hear you when you call them? Do they help you, or harm you? They answered: no, but we found our fathers doing the same.", ayat: ["26:72", "26:73", "26:74"] },
        { art: "ib-soundheart", text: "Ibrahim came to his Lord with a sound heart, a heart clean of shirk, clean of hatred, open to the truth.", ayat: ["37:83", "37:84"] },
      ],
      quiz: [
        ["What did Ibrahim's father Azar do?", ["Carved and served idols", "Built ships", "Was a prophet", "Was a farmer"], 0],
        ["Why did the people say they worshipped idols?", ["We found our fathers doing it", "The idols spoke to them", "An angel told them", "They didn't"], 0],
        ["What kind of heart did Ibrahim bring to his Lord?", ["A sound heart", "A proud heart", "A hard heart", "A sad heart"], 0],
      ],
    },
    {
      n: 2,
      title: "The Star, the Moon and the Sun",
      ar: "لا أحب الآفلين",
      scenes: [
        { art: "ib-realm", text: "Allah showed Ibrahim the wonders of the heavens and the earth, so that he would be among those who are certain.", ayat: ["6:75"] },
        { art: "ib-star", text: "When the night covered him, he saw a star. He said, speaking to his star-worshipping people: this is my lord? But when it set, he said: I do not love things that disappear.", ayat: ["6:76"] },
        { art: "ib-moon", text: "When he saw the moon rising, he said: this is my lord? But when it set, he said: unless my Lord guides me, I will be among the people who are lost.", ayat: ["6:77"] },
        { art: "ib-sun", text: "When he saw the sun rising, he said: this is my lord, this is bigger! But when it set, he said: O my people, I am free of everything you join with Allah.", ayat: ["6:78"] },
        { art: "ib-face", text: "I have turned my face to the One who created the heavens and the earth, turning away from all else. And I am not one of those who join others with Allah.", ayat: ["6:79"] },
        { art: "ib-argument", text: "This was the argument Allah gave Ibrahim against his people. Allah raises in rank whom He wills.", ayat: ["6:83"] },
      ],
      game: "reason",
      lesson: { text: "Ibrahim used his mind to show his people the truth: anything that rises and sets, comes and goes, can't be God. Allah is always there. Islam asks us to think, not just copy what others do.", ar: "لَا أُحِبُّ الْآفِلِينَ", ref: "Surah al-An'am 6:76-79" },
      quiz: [
        ["What did Ibrahim say when the star set?", ["I do not love things that disappear", "Come back", "It was beautiful", "Nothing"], 0],
        ["Why can't the sun be God?", ["It sets and disappears", "It is too hot", "It is too far", "It is yellow"], 0],
        ["To whom did Ibrahim turn his face?", ["The One who created the heavens and the earth", "The moon", "His father", "The king"], 0],
      ],
    },
    {
      n: 3,
      title: "\"O My Father\"",
      ar: "يا أبت",
      scenes: [
        { art: "ib-father", text: "Ibrahim went to his father, gently: O my father, why do you worship something that cannot hear, cannot see, and cannot help you at all?", ayat: ["19:42"] },
        { art: "ib-follow", text: "O my father, knowledge has come to me that has not come to you. So follow me, and I will guide you to a straight path.", ayat: ["19:43"] },
        { art: "ib-fearforyou", text: "O my father, do not worship Shaytan. O my father, I am afraid that a punishment from the Most Merciful will touch you.", ayat: ["19:44", "19:45"] },
        { art: "ib-threat", text: "His father shouted: do you reject my gods, O Ibrahim? If you don't stop, I will stone you! Get away from me for a long time.", ayat: ["19:46"] },
        { art: "ib-peace", text: "Ibrahim did not shout back. He said: peace be upon you. I will ask my Lord to forgive you. He has always been kind to me.", ayat: ["19:47"] },
        { art: "ib-leave", text: "I will leave you, and what you call upon besides Allah, and I will call upon my Lord. I hope I will never be disappointed in calling my Lord.", ayat: ["19:48"] },
      ],
      game: "choice",
      lesson: { text: "Ibrahim's father threatened him, and Ibrahim still answered with 'O my father' and 'peace be upon you'. We stay kind and respectful to our parents, even when we disagree with them, and we make du'a for them.", ar: "سَلَامٌ عَلَيْكَ سَأَسْتَغْفِرُ لَكَ رَبِّي", ref: "Surah Maryam 19:42-47" },
      quiz: [
        ["How did Ibrahim begin each sentence to his father?", ["O my father", "Listen to me", "You are wrong", "Hey"], 0],
        ["What did his father threaten?", ["To stone him", "To give him gold", "To follow him", "Nothing"], 0],
        ["How did Ibrahim reply to the threat?", ["Peace be upon you, I will ask forgiveness for you", "He threatened him back", "He hit him", "He stayed silent"], 0],
      ],
    },
    {
      n: 4,
      title: "The Idols",
      ar: "فجعلهم جذاذًا",
      scenes: [
        { art: "ib-plan", text: "Ibrahim said to himself: by Allah, I will have a plan for your idols after you have turned your backs and gone.", ayat: ["21:57"] },
        { art: "ib-festival", text: "On their festival day, the people went out of the city. Ibrahim glanced at the stars and said: I am sick. So they left him behind.", ayat: ["37:88", "37:89", "37:90"] },
        { art: "ib-food", text: "He went to their idols. Food had been laid out in front of them. He said: won't you eat? What is wrong with you, that you don't speak?", ayat: ["37:91", "37:92"] },
        { art: "ib-strike", text: "Then he turned on them, striking with his right hand.", ayat: ["37:93"] },
        { art: "ib-pieces", text: "He broke them into pieces, all except the biggest one, so that they might come back to it.", ayat: ["21:58"] },
        { art: "ib-whodid", text: "The people returned and cried: who has done this to our gods? He must be a wrongdoer! Some said: we heard a young man speak about them. He is called Ibrahim.", ayat: ["21:59", "21:60"] },
      ],
      quiz: [
        ["When did Ibrahim go to the idols?", ["When the people went out to their festival", "At night in front of everyone", "Never", "During a storm"], 0],
        ["Which idol did Ibrahim leave unbroken?", ["The biggest one", "The smallest", "None", "His father's"], 0],
        ["What did he ask the idols?", ["Won't you eat? Why don't you speak?", "Where is the king?", "Are you tired?", "Nothing"], 0],
      ],
    },
    {
      n: 5,
      title: "\"Ask Them\"",
      ar: "فاسألوهم",
      scenes: [
        { art: "ib-trial", text: "Bring him before the eyes of the people, they said, so they can witness. Did you do this to our gods, O Ibrahim?", ayat: ["21:61", "21:62"] },
        { art: "ib-biggest", text: "He said: no, it was this, their biggest one, who did it. So ask them, if they can speak!", ayat: ["21:63"] },
        { art: "ib-ashamed", text: "For a moment, they turned to themselves and said: truly, we are the wrongdoers.", ayat: ["21:64"] },
        { art: "ib-headsdown", text: "Then they hung their heads and said: you know very well these cannot speak.", ayat: ["21:65"] },
        { art: "ib-uff", text: "Ibrahim said: then do you worship, instead of Allah, what can't help you at all or harm you? Shame on you, and on what you worship instead of Allah. Will you not use your minds?", ayat: ["21:66", "21:67"] },
        { art: "ib-carve", text: "Do you worship what you carve with your own hands, when Allah created you and what you make?", ayat: ["37:95", "37:96"] },
      ],
      quiz: [
        ["What did Ibrahim tell the people to do?", ["Ask the biggest idol, if it can speak", "Fix the idols", "Run away", "Make new idols"], 0],
        ["What did the people admit?", ["The idols cannot speak", "The idols were strong", "Ibrahim was lying", "Nothing"], 0],
        ["Who created the people and what they make?", ["Allah", "The idols", "The king", "Their fathers"], 0],
      ],
    },
    {
      n: 6,
      title: "Into the Fire",
      ar: "يا نار كوني بردًا وسلامًا",
      scenes: [
        { art: "ib-burnhim", text: "Instead of believing, they shouted: burn him, and stand up for your gods, if you are going to do anything!", ayat: ["21:68"] },
        { art: "ib-furnace", text: "Build a great structure for him, they said, and throw him into the blazing fire.", ayat: ["37:97"] },
        { art: "ib-hasbuna", text: "As he was thrown into the fire, Ibrahim said: Allah is enough for us, and He is the best One to trust.", hadith: H("bukhari", 4563, "Sahih al-Bukhari 4563", "fire") },
        { art: "ib-coolness", text: "Allah said: O fire, be coolness and safety for Ibrahim.", ayat: ["21:69"] },
        { art: "ib-safe", text: "And the fire obeyed its Creator. It did not harm Ibrahim at all. They wanted to harm him, but Allah made them the losers.", ayat: ["21:70"] },
        { art: "ib-signs", text: "Allah saved him from the fire. Indeed, in that are signs for people who believe.", ayat: ["29:24"] },
      ],
      game: "words",
      lesson: { text: "When Ibrahim was thrown into the fire, he said 'Hasbunallahu wa ni'mal wakil'. The Prophet ﷺ and his companions said the same when an army gathered against them. Whatever scares you, Allah is enough.", ar: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", ref: "Sahih al-Bukhari 4563 · Surah Al 'Imran 3:173" },
      quiz: [
        ["What did Ibrahim say when he was thrown into the fire?", ["Allah is enough for us, and He is the best One to trust", "Help me, people", "Nothing", "I give up"], 0],
        ["What did Allah command the fire?", ["Be coolness and safety for Ibrahim", "Burn hotter", "Go out forever", "Move away"], 0],
        ["Who became the losers?", ["Those who wanted to harm Ibrahim", "Ibrahim", "No one", "The fire"], 0],
      ],
    },
    {
      n: 7,
      title: "The King Who Argued",
      ar: "الذي حاج إبراهيم",
      scenes: [
        { art: "ib-king", text: "There was a king, given power by Allah, who grew so proud that he argued with Ibrahim about his Lord. Ibn Kathir says historians name him Namrud.", ayat: ["2:258"] },
        { art: "ib-lifedeath", text: "Ibrahim said: my Lord is the One who gives life and causes death. The king said: I give life and cause death too!", ayat: ["2:258"] },
        { art: "ib-trick", text: "Ibn Kathir explains that the king meant he could spare one prisoner and kill another, as if that were giving life and death.", hadith: R("Ibn Kathir, Tafsir of 2:258") },
        { art: "ib-west", text: "So Ibrahim said: Allah brings the sun up from the east. So you bring it up from the west!", ayat: ["2:258"] },
        { art: "ib-dumbstruck", text: "The disbeliever was left speechless. And Allah does not guide the wrongdoing people.", ayat: ["2:258"] },
      ],
      quiz: [
        ["What did the king claim?", ["I give life and cause death", "I am a prophet", "I am weak", "Nothing"], 0],
        ["What did Ibrahim ask the king to do?", ["Bring the sun up from the west", "Build a tower", "Make it rain", "Become king"], 0],
        ["How did the king react?", ["He was left speechless", "He brought the sun from the west", "He believed", "He laughed"], 0],
      ],
    },
    {
      n: 8,
      title: "Journey to Allah",
      ar: "إني ذاهب إلى ربي",
      scenes: [
        { art: "ib-lut", text: "Only a few believed. Among them was his nephew Lut. Ibrahim said: I am leaving for my Lord. He is the Almighty, the Wise.", ayat: ["29:26"] },
        { art: "ib-guide", text: "I am going to my Lord. He will guide me.", ayat: ["37:99"] },
        { art: "ib-blessed", text: "Allah saved him and Lut, and brought them to the land He had blessed for all the worlds.", ayat: ["21:71"] },
        { art: "ib-showme", text: "Ibrahim once asked: my Lord, show me how You give life to the dead. Allah said: do you not believe? He said: yes, but so that my heart may be at rest.", ayat: ["2:260"] },
        { art: "ib-birds", text: "Allah told him: take four birds and train them to come to you. Then put a part of them on each hill, and call them. They will come flying to you. And know that Allah is Almighty, Wise.", ayat: ["2:260"] },
        { art: "ib-certain", text: "The Prophet ﷺ said this wasn't doubt. Ibrahim believed. He wanted to see with his own eyes, and grow even more certain.", hadith: H("bukhari", 3372, "Sahih al-Bukhari 3372", "abraham") },
      ],
      quiz: [
        ["Who believed in Ibrahim and travelled with him?", ["His nephew Lut", "The king", "His father", "Nobody"], 0],
        ["Why did Ibrahim ask to see how Allah gives life?", ["So his heart would be at rest", "Because he didn't believe", "To test Allah", "For fun"], 0],
        ["How many birds did Allah tell him to take?", ["Four", "Two", "Seven", "Ten"], 0],
      ],
    },
    {
      n: 9,
      title: "The Honoured Guests",
      ar: "ضيف إبراهيم المكرمين",
      scenes: [
        { art: "ib-guests", text: "Years later, when Ibrahim was old, guests came to him and said: peace. He said: peace, you are people I do not know.", ayat: ["51:24", "51:25"] },
        { art: "ib-calf", text: "He hurried quietly to his family and came back with a fat roasted calf. He placed it near them and said: won't you eat?", ayat: ["51:26", "51:27"] },
        { art: "ib-handsnot", text: "When he saw their hands did not reach for the food, he felt afraid. They said: do not be afraid. We are angels, sent to the people of Lut.", ayat: ["11:70"] },
        { art: "ib-sarah", text: "His wife Sarah was standing there, and she laughed. Then they gave her good news of a son, Ishaq, and after Ishaq, Ya'qub.", ayat: ["11:71"] },
        { art: "ib-amazed", text: "She said: how can I have a child, when I am an old woman and my husband is an old man? This is amazing! They said: are you amazed at the decree of Allah? The mercy of Allah and His blessings be upon you, people of this house.", ayat: ["11:72", "11:73"] },
        { art: "ib-pleads", text: "Then Ibrahim pleaded for the people of Lut, because Ibrahim was forbearing, tender-hearted and always turning to Allah. He said: but Lut is in that city! The angels said: we know best who is there. We will save him and his family.", ayat: ["11:75", "29:32"] },
      ],
      game: "order",
      lesson: { text: "Ibrahim didn't even know who his guests were, and he hurried to give them his best. Generosity to guests is the way of Ibrahim. And even when he heard about a wicked people, his heart was soft, and he pleaded for mercy.", ref: "Surah adh-Dhariyat 51:24-27 · Surah Hud 11:75" },
      quiz: [
        ["What did Ibrahim bring for his guests?", ["A fat roasted calf", "Water only", "Nothing", "Bread"], 0],
        ["Who were the guests really?", ["Angels", "Kings", "Traders", "His family"], 0],
        ["What good news did Sarah receive?", ["A son, Ishaq, and after him Ya'qub", "Gold", "A house", "Rain"], 0],
      ],
    },
  ],
  ending: [
    { art: "ib-khalil", text: "Who is better in religion than one who submits to Allah, doing good, and follows the way of Ibrahim? And Allah took Ibrahim as a close friend.", ayat: ["4:125"] },
    { art: "ib-ummah", text: "Ibrahim was a whole nation in himself, devoted to Allah, turning away from falsehood, grateful for His blessings. Allah chose him and guided him.", ayat: ["16:120", "16:121"] },
    { art: "ib-salawat", text: "Every day in our prayers we say: O Allah, send blessings on Muhammad, as You sent blessings on the family of Ibrahim.", hadith: H("bukhari", 3369, "Sahih al-Bukhari 3369", "abraham") },
  ],
  next: { id: "lut", art: "nextlut", text: "The angels left Ibrahim's house and set out for a city where a people were doing something no one before them had ever done. In that city lived one believing family: the family of Lut…", ayat: ["29:28"] },
  play: {
    3: {
      title: "Kind to parents, always",
      sub: "Ibrahim stayed gentle with his father. What would you do?",
      rounds: [
        { q: "Your mum asks you to do your homework while you're in the middle of a game. What do you say?", options: [
          ["\"Okay mum\", and pause the game", true, "Ibrahim answered even harsh words with 'O my father'. Answering gently is worship."],
          ["\"Ugh, in a minute!\" and keep playing", false, "Allah even tells us not to say 'uff' to our parents (17:23). Kindness first."],
          ["Pretend you didn't hear", false, "Ignoring them hurts too. A gentle answer is the way of Ibrahim."],
        ] },
        { q: "Your dad is upset and says something unfair to you. What's the best response?", options: [
          ["Stay calm, speak respectfully, and explain later", true, "Ibrahim's father threatened him, and he still said 'peace be upon you'."],
          ["Shout back so he knows how you feel", false, "Shouting back never wins hearts. Ibrahim answered anger with peace."],
          ["Slam the door", false, "Respect for parents stays even when we're upset."],
        ] },
        { q: "A relative doesn't pray, and you want them to start. How should you talk to them?", options: [
          ["Gently, with love, and make du'a for them", true, "Ibrahim spoke softly to his father and promised to ask Allah to forgive him."],
          ["Tell them they're going to Hell", false, "Harsh words push people away. Ibrahim chose gentle words."],
          ["Never mention it", false, "Ibrahim did speak up, but kindly. Caring means saying something, the right way."],
        ] },
      ],
    },
    6: {
      title: "Ibrahim's words in the fire",
      sub: "Build the words Ibrahim said as he was thrown into the fire. Tap the Arabic words in order.",
      words: [["حَسْبُنَا", "Enough for us"], ["اللَّهُ", "is Allah"], ["وَنِعْمَ", "and how excellent"], ["الْوَكِيلُ", "a Guardian to trust"]],
      say: "Hasbunallahu wa ni'mal wakil.",
      meaning: "“Allah is enough for us, and He is the best One to trust.” Say it when you're scared or when things feel too big.",
    },
  },
  order: [
    "Ibrahim asks his people about their statues",
    "The star, the moon and the sun set",
    "Ibrahim speaks gently to his father",
    "He breaks the idols on the festival day",
    "He is thrown into the fire, and it becomes cool",
    "The king is left speechless",
    "Ibrahim and Lut leave for the blessed land",
    "Angels bring good news of Ishaq",
  ],
};
