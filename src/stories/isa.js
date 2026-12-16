// The story of Prophet 'Isa son of Maryam (peace be upon them). The Quran
// tells it in Aal 'Imran (3:42-59), Maryam (19:16-36), an-Nisa (4:157-159),
// al-Ma'idah (5:46, 5:110-118) and as-Saff (61:6, 61:14), and authentic
// hadith tell of his return. Jibril, like every angel, is shown only as light.
// This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const KATHIR = R("Ibn Kathir, Qasas al-Anbiya");

export const ISA = {
  id: "isa",
  title: "'Isa",
  subtitle: "The son of Maryam, and the miracles",
  sources: "Told from the Quran (3:42-59, 4:157-159, 5:46, 5:110-118, 19:16-36, 61:6, 61:14), Sahih al-Bukhari and Sahih Muslim. Jibril is shown only as light. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The Angel and Maryam",
      ar: "إن الله اصطفاك",
      scenes: [
        { art: "ia-chosen", text: "The angels said: Maryam, Allah has chosen you, purified you, and chosen you above the women of the worlds.", ayat: ["3:42"] },
        { art: "ia-best", text: "The Prophet ﷺ said: the best of the women of her time was Maryam daughter of 'Imran, and the best of the women of this nation is Khadijah.", hadith: H("bukhari", 3432, "Sahih al-Bukhari 3432", "mary") },
        { art: "ia-east", text: "One day Maryam went apart from her family, to a place in the east, behind a screen.", ayat: ["19:16", "19:17"] },
        { art: "ia-jibril", text: "And Allah sent her His spirit, the angel Jibril, who appeared to her as a man.", ayat: ["19:17"] },
        { art: "ia-refuge", text: "She said: I seek refuge in the Most Merciful from you, if you fear Allah!", ayat: ["19:18"] },
        { art: "ia-boy", text: "He said: I am only a messenger from your Lord, to give you a pure boy.", ayat: ["19:19"] },
        { art: "ia-how", text: "She said: how can I have a boy, when no man has touched me, and I have never been unchaste?", ayat: ["19:20"] },
        { art: "ia-easy", text: "He said: that's how it will be. Your Lord says: it is easy for Me, and We will make him a sign for people and a mercy from Us. It is already decided.", ayat: ["19:21"] },
      ],
    },
    {
      n: 2,
      title: "Under the Palm Tree",
      ar: "وهزي إليك بجذع النخلة",
      scenes: [
        { art: "ia-far", text: "So she carried him, and went away with him to a far-off place.", ayat: ["19:22"] },
        { art: "ia-palm", text: "The pains of birth drove her to the trunk of a palm tree.", ayat: ["19:23"] },
        { art: "ia-wish", text: "She said: I wish I had died before this, and been completely forgotten.", ayat: ["19:23"] },
        { art: "ia-stream", text: "Then a voice called to her from below: don't be sad. Your Lord has put a stream beneath you.", ayat: ["19:24"] },
        { art: "ia-dates", text: "And shake the trunk of the palm tree towards you. Fresh, ripe dates will fall on you.", ayat: ["19:25"] },
        { art: "ia-fast", text: "So eat, drink, and be comforted. And if you see anyone, say: I have vowed a fast of silence to the Most Merciful, so I won't speak to anyone today.", ayat: ["19:26"] },
      ],
      game: "steady",
      lesson: { text: "Maryam was exhausted and alone, and Allah still told her to shake the trunk. A tired woman can't shake a palm tree, but she had to try, and Allah did the rest. Always take your step, and trust Allah with the result.", ar: "وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ", ref: "Surah Maryam 19:25" },
    },
    {
      n: 3,
      title: "The Baby Who Spoke",
      ar: "إني عبد الله",
      scenes: [
        { art: "ia-return", text: "Then she came back to her people, carrying him.", ayat: ["19:27"] },
        { art: "ia-accuse", text: "They said: Maryam, you have done something terrible! Sister of Harun, your father wasn't a bad man, and your mother wasn't unchaste.", ayat: ["19:27", "19:28"] },
        { art: "ia-point", text: "She just pointed to the baby. They said: how can we talk to a baby in a cradle?", ayat: ["19:29"] },
        { art: "ia-speak", text: "And the baby spoke: I am the servant of Allah. He has given me the Book, and made me a prophet.", ayat: ["19:30"] },
        { art: "ia-blessed", text: "He has made me blessed wherever I am, and told me to pray and give charity as long as I live, and to be kind to my mother. He has not made me arrogant or miserable.", ayat: ["19:31", "19:32"] },
        { art: "ia-peaceme", text: "And peace is on me the day I was born, the day I die, and the day I am raised up alive.", ayat: ["19:33"] },
      ],
    },
    {
      n: 4,
      title: "Like Adam",
      ar: "إن مثل عيسى عند الله كمثل آدم",
      scenes: [
        { art: "ia-truth", text: "That is 'Isa son of Maryam: the word of truth that people argue about.", ayat: ["19:34"] },
        { art: "ia-noson", text: "It isn't fitting for Allah to take a son. Glory be to Him! When He decides something, He only says to it: Be, and it is.", ayat: ["19:35"] },
        { art: "ia-adam", text: "Allah says: the example of 'Isa with Allah is like Adam. He created him from dust, then said to him: Be. And he was.", ayat: ["3:59"] },
        { art: "ia-be", text: "If Allah could create Adam with no father and no mother, creating 'Isa with no father is easy for Him.", ayat: ["3:59"] },
        { art: "ia-word", text: "The Prophet ﷺ said: whoever bears witness that there is no god but Allah, that Muhammad is His servant and messenger, and that 'Isa is Allah's servant and messenger, His word given to Maryam and a spirit from Him, Allah will enter him into Paradise.", hadith: H("bukhari", 3435, "Sahih al-Bukhari 3435", "jesus") },
        { art: "ia-touch", text: "So Muslims love 'Isa and his mother deeply. We believe he is a great messenger of Allah, and a servant of Allah, not Allah's son.", ayat: ["4:171"] },
      ],
      game: "sort",
      lesson: { text: "Love for a prophet should never cross into worshipping him. 'Isa's very first words were: I am the servant of Allah. That's the truth that protects us from both extremes.", ar: "إِنِّي عَبْدُ اللَّهِ", ref: "Surah Maryam 19:30" },
    },
    {
      n: 5,
      title: "By Allah's Permission",
      ar: "بإذن الله",
      scenes: [
        { art: "ia-clay", text: "Allah sent 'Isa to Bani Isra'il with clear signs. He said: I make for you, out of clay, the shape of a bird,", ayat: ["3:49"] },
        { art: "ia-fly", text: "then I breathe into it, and it becomes a bird, by Allah's permission.", ayat: ["3:49"] },
        { art: "ia-heal", text: "And I heal the one born blind, and the leper,", ayat: ["3:49"] },
        { art: "ia-dead", text: "and I bring the dead to life, by Allah's permission.", ayat: ["3:49"] },
        { art: "ia-tell", text: "And I tell you what you eat, and what you store in your houses. In that is a sign for you, if you are believers.", ayat: ["3:49"] },
        { art: "ia-permission", text: "Notice how many times he says it: by Allah's permission. The miracles were Allah's, not his own power.", ayat: ["5:110"] },
      ],
      game: "match",
      lesson: { text: "Every miracle came with the words 'by Allah's permission'. Whatever talent you have, it's Allah's gift through you. That keeps you humble, and keeps you grateful.", ar: "بِإِذْنِ اللَّهِ", ref: "Surah Aal 'Imran 3:49" },
    },
    {
      n: 6,
      title: "The Helpers of Allah",
      ar: "نحن أنصار الله",
      scenes: [
        { art: "ia-injil", text: "Allah gave 'Isa the Injil, with guidance and light in it.", ayat: ["5:46"] },
        { art: "ia-confirm", text: "It confirmed the Torah that came before it, and was guidance and a lesson for those mindful of Allah.", ayat: ["5:46"] },
        { art: "ia-helpers", text: "When 'Isa saw that most of them refused to believe, he asked: who will be my helpers for Allah?", ayat: ["3:52"] },
        { art: "ia-hawariyyun", text: "His disciples, the Hawariyyun, said: we are Allah's helpers. We believe in Allah. Bear witness that we are Muslims, submitting to Him.", ayat: ["3:52"] },
        { art: "ia-humble", text: "'Isa lived simply, travelling from place to place, calling people to Allah.", hadith: KATHIR },
        { art: "ia-bethelpers", text: "And Allah calls on us too: believers, be helpers of Allah, as 'Isa son of Maryam said to the disciples.", ayat: ["61:14"] },
      ],
      game: "choice",
      lesson: { text: "When most people turned away, a small group said: we are Allah's helpers. You can be one today: helping at the masjid, defending the truth, being kind when it's hard.", ar: "كُونُوا أَنصَارَ اللَّهِ", ref: "Surah as-Saff 61:14" },
    },
    {
      n: 7,
      title: "The Table From the Sky",
      ar: "أنزل علينا مائدة من السماء",
      scenes: [
        { art: "ia-table", text: "The disciples said: 'Isa son of Maryam, can your Lord send down to us a table spread with food from the sky?", ayat: ["5:112"] },
        { art: "ia-fear", text: "He said: be mindful of Allah, if you are believers.", ayat: ["5:112"] },
        { art: "ia-hearts", text: "They said: we want to eat from it, and let our hearts be at peace, and know that you've told us the truth, and be witnesses to it.", ayat: ["5:113"] },
        { art: "ia-pray", text: "'Isa prayed: O Allah, our Lord, send down to us a table from the sky, to be a festival for us, the first of us and the last, and a sign from You. And provide for us. You are the best of providers.", ayat: ["5:114"] },
        { art: "ia-sent", text: "Allah said: I will send it down to you.", ayat: ["5:115"] },
        { art: "ia-warning", text: "But whoever of you disbelieves after that, I will punish him as I have punished no one else. A bigger sign brings a bigger responsibility.", ayat: ["5:115"] },
      ],
      game: "words",
    },
    {
      n: 8,
      title: "Raised to Allah",
      ar: "بل رفعه الله إليه",
      scenes: [
        { art: "ia-plot", text: "Some of those who rejected him plotted to kill him.", ayat: ["3:54"] },
        { art: "ia-best-plan", text: "They planned, and Allah planned. And Allah is the best of planners.", ayat: ["3:54"] },
        { art: "ia-notkilled", text: "They claimed: we killed the Messiah, 'Isa son of Maryam. But they didn't kill him, and they didn't crucify him. It was only made to look that way to them.", ayat: ["4:157"] },
        { art: "ia-differ", text: "Those who argue about it are full of doubt. They have no real knowledge of it, only guesses. They certainly did not kill him.", ayat: ["4:157"] },
        { art: "ia-raised", text: "Rather, Allah raised him up to Himself.", ayat: ["4:158"] },
        { art: "ia-wise", text: "And Allah is Almighty, All-Wise.", ayat: ["4:158"] },
      ],
    },
    {
      n: 9,
      title: "He Will Return",
      ar: "وإنه لعلم للساعة",
      scenes: [
        { art: "ia-descend", text: "And 'Isa will come back. The Prophet ﷺ said: by the One in whose hand my soul is, the son of Maryam will soon come down among you.", hadith: H("bukhari", 3448, "Sahih al-Bukhari 3448", "descend") },
        { art: "ia-just", text: "He will judge with justice. He will break the cross and kill the pig, and end the jizyah.", hadith: H("bukhari", 3448, "Sahih al-Bukhari 3448", "descend") },
        { art: "ia-wealth", text: "And wealth will flow so much that nobody will accept charity.", hadith: H("bukhari", 3448, "Sahih al-Bukhari 3448", "descend") },
        { art: "ia-dajjal", text: "In a long hadith in Sahih Muslim, the Prophet ﷺ said 'Isa will come down by a white minaret in the east of Damascus, and he will find the false messiah, the Dajjal, and kill him.", hadith: R("Sahih Muslim 2937") },
        { art: "ia-believe", text: "And there is none of the People of the Book except that he will believe in him before his death.", ayat: ["4:159"] },
        { art: "ia-closest", text: "The Prophet ﷺ said: I am the closest of all people to 'Isa son of Maryam, in this life and the next. The prophets are brothers. Their mothers differ, but their religion is one.", hadith: H("bukhari", 3443, "Sahih al-Bukhari 3443", "brothers") },
      ],
      game: "order",
    },
    {
      n: 10,
      title: "Good News of Ahmad",
      ar: "ومبشرا برسول يأتي من بعدي اسمه أحمد",
      scenes: [
        { art: "ia-ahmad", text: "'Isa said: Bani Isra'il, I am Allah's messenger to you, confirming the Torah before me, and bringing good news of a messenger who will come after me, whose name is Ahmad.", ayat: ["61:6"] },
        { art: "ia-day", text: "And on the Day of Judgment, Allah will ask 'Isa in front of everyone:", ayat: ["5:116"] },
        { art: "ia-didyou", text: "'Isa son of Maryam, did you tell people: take me and my mother as gods besides Allah?", ayat: ["5:116"] },
        { art: "ia-glory", text: "He will say: glory be to You! It wasn't for me to say what I had no right to say. If I had said it, You would know it.", ayat: ["5:116"] },
        { art: "ia-only", text: "I only told them what You commanded me: worship Allah, my Lord and your Lord.", ayat: ["5:117"] },
        { art: "ia-forgive", text: "If You punish them, they are Your servants. And if You forgive them, You are the Almighty, the All-Wise. The Prophet ﷺ once recited this verse, raised his hands, and wept, saying: O Allah, my ummah, my ummah (Sahih Muslim 202).", ayat: ["5:118"] },
      ],
      game: "choice",
      lesson: { text: "'Isa's message was the same as every prophet's: worship Allah, my Lord and your Lord. And he gave good news of the final messenger, whose story comes next.", ar: "أَنِ اعْبُدُوا اللَّهَ رَبِّي وَرَبَّكُمْ", ref: "Surah al-Ma'idah 5:117" },
    },
  ],
  ending: [
    { art: "ia-endcradle", text: "His first words, from the cradle: I am the servant of Allah. And his last words in the Quran: worship Allah, my Lord and your Lord.", ayat: ["19:30", "5:117"] },
    { art: "ia-endreturn", text: "Raised up to Allah, and one day returning, to fill the earth with justice.", ayat: ["4:158"] },
    { art: "ia-endnext", text: "About six hundred years passed. Then, in the valley of Makkah, by the House Ibrahim and Isma'il had built, an orphan was born…", ayat: ["93:6"] },
  ],
  next: { id: "muhammad", art: "nextmuhammad", text: "The final messenger, a mercy to all the worlds. The cave of Hira, the Hijrah, and the light that reached the whole earth. This is the story of Muhammad ﷺ…", ayat: ["21:107"] },
  play: {
    6: {
      title: "Helpers of Allah",
      sub: "When most people turned away, the disciples said: we are Allah's helpers. What would you do?",
      rounds: [
        { q: "Your masjid needs volunteers to set up for Eid, early in the morning. What do you do?", options: [
          ["Sign up and get there early", true, "Be helpers of Allah (61:14)."],
          ["Let the adults do it", false, "Teenagers were among the first helpers of the Prophet ﷺ."],
          ["Turn up just in time for the food", false, "Helping is better than being helped."],
        ] },
        { q: "Someone online says Muslims hate Jesus. What's true, and what do you say?", options: [
          ["Muslims love 'Isa: he is a great prophet of Allah", true, "Believing in 'Isa is part of a Muslim's faith (Bukhari 3435)."],
          ["Ignore it, it doesn't matter", false, "A gentle, true answer can open someone's heart."],
          ["Insult their religion back", false, "Allah tells us to argue in the best way (16:125)."],
        ] },
        { q: "Your friend wants to learn about Islam but is nervous to visit the masjid. What do you do?", options: [
          ["Offer to go with them and introduce them", true, "That's exactly what a helper of Allah does."],
          ["Tell them to just watch videos", false, "A real welcome is worth more than a link."],
          ["Say it's not for people like them", false, "'Isa's message was for everyone who would listen."],
        ] },
      ],
    },
    7: {
      title: "The du'a for the table",
      sub: "Build the start of 'Isa's du'a for the table from the sky (5:114). Tap the Arabic words in order.",
      words: [["اللَّهُمَّ", "O Allah"], ["رَبَّنَا", "our Lord"], ["أَنزِلْ", "send down"], ["عَلَيْنَا", "to us"], ["مَائِدَةً", "a table"], ["مِّنَ السَّمَاءِ", "from the sky"], ["وَارْزُقْنَا", "and provide for us"], ["وَأَنتَ", "and You are"], ["خَيْرُ الرَّازِقِينَ", "the best of providers"]],
      say: "Allahumma rabbana anzil 'alayna ma'idatan minas-sama'i … warzuqna wa anta khayrur-raziqin.",
      meaning: "“O Allah, our Lord, send down to us a table from the heaven … and provide for us, and You are the best of providers.” (5:114)",
    },
    10: {
      title: "One message",
      sub: "'Isa said: worship Allah, my Lord and your Lord. What would you say?",
      rounds: [
        { q: "A classmate asks: 'If Jesus did miracles, isn't he God?' What's the Quran's answer?", options: [
          ["He did them by Allah's permission, as His servant", true, "Every miracle came 'by Allah's permission' (3:49)."],
          ["Yes, miracles prove he is God", false, "Musa split the sea, and he wasn't God either."],
          ["Miracles never really happen", false, "Muslims believe the miracles happened, by Allah's will."],
        ] },
        { q: "How did 'Isa come into being without a father?", options: [
          ["Allah said 'Be', like He created Adam", true, "His example is like Adam (3:59)."],
          ["Nobody knows, it's a mystery", false, "The Quran tells us clearly."],
          ["He was created by the angels", false, "Only Allah creates."],
        ] },
        { q: "Who did 'Isa give good news of?", options: [
          ["A messenger after him named Ahmad", true, "As-Saff 61:6."],
          ["A king who would rule the world", false, "He spoke of a messenger, not a king."],
          ["Nobody, he was the last", false, "He gave good news of Ahmad ﷺ."],
        ] },
      ],
    },
  },
  sorts: {
    4: {
      title: "What Muslims believe about 'Isa",
      sub: "Sort each statement: true in Islam, or not?",
      bins: ["True in Islam", "Not what Islam says"],
      items: [
        ["He was born without a father", 0], ["He is a messenger of Allah", 0], ["He spoke as a baby", 0], ["He will come back", 0],
        ["He is the son of God", 1], ["He was crucified and killed", 1], ["His mother is a goddess", 1], ["He did miracles by his own power", 1],
      ],
    },
  },
  match: {
    5: {
      title: "By Allah's permission",
      sub: "Match each picture with the sign Allah gave 'Isa.",
      pairs: [["🕊️", "Clay bird that flew"], ["👁️", "Sight to the blind"], ["🩹", "The leper healed"], ["💫", "The dead brought back"], ["🍞", "What they ate"], ["🏠", "What they stored"], ["👶", "Speaking in the cradle"], ["📖", "The Injil"]],
    },
  },
  order: [
    "Jibril comes to Maryam",
    "'Isa is born under the palm tree",
    "He speaks from the cradle",
    "He heals the sick by Allah's permission",
    "The disciples say: we are Allah's helpers",
    "The table comes down from the sky",
    "Allah raises him up to Himself",
    "He will return before the Last Day",
  ],
};
