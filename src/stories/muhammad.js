// The story of the Prophet Muhammad ﷺ, the last step of the journey. Told
// from the Quran and authentic hadith (mostly Sahih al-Bukhari). Events that
// are known from the sirah books (Ibn Ishaq / Ibn Hisham) and not from a
// sahih hadith are said to be from the sirah, and shown by reference only.
// The Prophet ﷺ is NEVER drawn, not even as a silhouette: only light, places
// and the people around him. Named companions are shown as small lights too.
// This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const SIRAH = R("Sirah of Ibn Ishaq, edited by Ibn Hisham");

export const MUHAMMAD = {
  id: "muhammad",
  title: "Muhammad ﷺ",
  subtitle: "The final messenger, a mercy to the worlds",
  sources: "Told from the Quran and authentic hadith (Sahih al-Bukhari, Sunan Ibn Majah). Events known only from the sirah books are marked as sirah. The Prophet ﷺ is never pictured, only light. Allah knows best.",
  chapters: [
    {
      n: 1,
      title: "The Orphan of Makkah",
      ar: "ألم يجدك يتيما",
      scenes: [
        { art: "mh-elephant", text: "In the year he was born, an army came to destroy the Ka'bah, led by Abraha, with an elephant. Allah sent flocks of birds against them, and the army was ruined.", ayat: ["105:1", "105:3"] },
        { art: "mh-born", text: "That is why it's called the Year of the Elephant. In that year, in Makkah, a baby boy was born to Aminah, and named Muhammad ﷺ.", hadith: SIRAH },
        { art: "mh-orphan", text: "His father, 'Abdullah, had died before he was born. His mother died when he was about six. Then his grandfather, and then his uncle Abu Talib, took care of him.", hadith: SIRAH },
        { art: "mh-found", text: "Allah reminds him: didn't He find you an orphan, and give you shelter?", ayat: ["93:6"] },
        { art: "mh-shepherd", text: "As a young man he looked after sheep. The Prophet ﷺ said: Allah never sent a prophet who didn't shepherd sheep. I used to shepherd them for the people of Makkah.", hadith: H("bukhari", 2262, "Sahih al-Bukhari 2262", "sheep") },
        { art: "mh-poor", text: "Didn't He find you in need, and make you rich? So don't be harsh with the orphan, and don't push away the one who asks.", ayat: ["93:8", "93:9", "93:10"] },
      ],
    },
    {
      n: 2,
      title: "Al-Amin, the Trustworthy",
      ar: "الأمين",
      scenes: [
        { art: "mh-amin", text: "Makkah was a city of idols and feuds, but everyone agreed on one thing: Muhammad ﷺ never lied. They called him al-Amin, the trustworthy one.", hadith: SIRAH },
        { art: "mh-trade", text: "A noble businesswoman, Khadijah, trusted him with her trade caravans to Syria. He came back honest, and with more profit than anyone before.", hadith: SIRAH },
        { art: "mh-marry", text: "Impressed by his honesty and character, Khadijah proposed marriage, and he accepted. Years later he would say: Khadijah was such and such, and from her I had children.", hadith: H("bukhari", 3818, "Sahih al-Bukhari 3818", "Khadija") },
        { art: "mh-stone", text: "When the tribes rebuilt the Ka'bah, they almost went to war over who would put the Black Stone back. He placed it on a cloth, every tribe held a corner, and he set it in place himself.", hadith: R("Sirah of Ibn Hisham; also Musnad Ahmad 15504") },
        { art: "mh-character", text: "Allah says to him: and you are of a great character.", ayat: ["68:4"] },
        { art: "mh-best", text: "He never used foul words. He used to say: the best of you are those with the best character.", hadith: H("bukhari", 3559, "Sahih al-Bukhari 3559", "character") },
      ],
      game: "choice",
    },
    {
      n: 3,
      title: "Read!",
      ar: "اقرأ",
      scenes: [
        { art: "mh-hira", text: "As he neared forty, he loved to be alone. He would go to the cave of Hira, on a mountain above Makkah, to worship for many nights.", hadith: H("bukhari", 3, "Sahih al-Bukhari 3", "Hira") },
        { art: "mh-angel", text: "One night in Ramadan, the truth came to him there. The angel Jibril came and said: Read!", hadith: H("bukhari", 3, "Sahih al-Bukhari 3", "Hira") },
        { art: "mh-cantread", text: "He said: I am not a reader. The angel held him tight, let him go, and said it again. Three times.", hadith: H("bukhari", 3, "Sahih al-Bukhari 3", "Hira") },
        { art: "mh-iqra", text: "Then: Read, in the name of your Lord who created. Created man from a clinging clot. Read, and your Lord is the Most Generous.", ayat: ["96:1", "96:2", "96:3"] },
        { art: "mh-coverme", text: "He came home trembling, and said to Khadijah: cover me, cover me! I'm afraid something will happen to me.", hadith: H("bukhari", 3, "Sahih al-Bukhari 3", "Hira") },
        { art: "mh-never", text: "She said: never! By Allah, Allah will never disgrace you. You keep ties with family, help the weak, honour your guests and help people in trouble.", hadith: H("bukhari", 3, "Sahih al-Bukhari 3", "disgrace") },
        { art: "mh-waraqa", text: "She took him to her cousin Waraqah, an old Christian scholar. Waraqah said: this is the same angel Allah sent to Musa. I wish I'd be alive when your people drive you out.", hadith: H("bukhari", 3, "Sahih al-Bukhari 3", "Waraqa") },
      ],
      game: "words",
    },
    {
      n: 4,
      title: "The Call from Safa",
      ar: "وأنذر عشيرتك",
      scenes: [
        { art: "mh-first", text: "The first to believe were those who knew him best: his wife Khadijah, his close friend Abu Bakr, his young cousin 'Ali, and Zayd, who lived in his house.", hadith: SIRAH },
        { art: "mh-secret", text: "For about three years the call was quiet, from person to person.", hadith: SIRAH },
        { art: "mh-warn", text: "Then Allah said: and warn your nearest relatives.", ayat: ["26:214"] },
        { art: "mh-safa", text: "He climbed the hill of Safa and called every clan of Quraysh. He asked: if I told you an army of horsemen was in the valley, ready to attack, would you believe me? They said: we've only ever known you to tell the truth.", hadith: H("bukhari", 4770, "Sahih al-Bukhari 4770", "Safa") },
        { art: "mh-warner", text: "He said: then I am a warner to you, before a terrible punishment.", hadith: H("bukhari", 4770, "Sahih al-Bukhari 4770", "Safa") },
        { art: "mh-lahab", text: "His own uncle, Abu Lahab, shouted: may you perish! Is this why you gathered us? And Allah revealed: may the hands of Abu Lahab perish.", ayat: ["111:1"] },
      ],
      game: "sort",
    },
    {
      n: 5,
      title: "Patience Under Fire",
      ar: "فاصبر",
      scenes: [
        { art: "mh-camel", text: "Once, while he was in sujud by the Ka'bah, Abu Jahl's friends dumped a dead camel's insides on his back, and laughed. He didn't lift his head until his daughter Fatimah came and pulled it off.", hadith: H("bukhari", 240, "Sahih al-Bukhari 240", "camel") },
        { art: "mh-bilal", text: "Bilal was a slave. His master laid him on the burning sand under the sun to make him give up Islam, but he kept saying: Ahad, Ahad. One. One.", hadith: H("ibnmajah", 150, "Sunan Ibn Majah 150 · graded hasan", "Ahad") },
        { art: "mh-sumayyah", text: "In the same report, 'Ammar and his mother Sumayyah are among the first seven to show their Islam openly. The sirah tells that Sumayyah was the first believer killed for her faith.", hadith: H("ibnmajah", 150, "Sunan Ibn Majah 150 · graded hasan", "Sumayyah") },
        { art: "mh-khabbab", text: "Khabbab came to him, suffering: won't you pray for us? He said: before you, believers were sawn in half and still didn't leave their religion. Allah will complete this, until a rider travels from San'a to Hadramawt fearing no one but Allah. But you are in a hurry.", hadith: H("bukhari", 3852, "Sahih al-Bukhari 3852", "complete") },
        { art: "mh-habasha", text: "To protect them, he sent a group of believers across the Red Sea to Abyssinia, to a Christian king, the Najashi, who was known for his justice. He let them live in peace.", hadith: SIRAH },
        { art: "mh-patience", text: "Allah told him: so be patient, as the messengers of firm resolve were patient. Scholars name them as Nuh, Ibrahim, Musa and 'Isa, with Muhammad ﷺ himself. You have met them all on this journey.", ayat: ["46:35"] },
      ],
      game: "steady",
    },
    {
      n: 6,
      title: "The Year of Sorrow",
      ar: "عام الحزن",
      scenes: [
        { art: "mh-abutalib", text: "His uncle Abu Talib, who had protected him for years, lay dying. He begged him: my uncle, just say La ilaha illallah, and I will speak for you before Allah. But Abu Talib died on the religion of his forefathers.", hadith: H("bukhari", 3884, "Sahih al-Bukhari 3884", "Abu Talib") },
        { art: "mh-khadijah", text: "In the same year, Khadijah, his wife and his first believer, passed away. The sirah calls it the Year of Sorrow.", hadith: SIRAH },
        { art: "mh-taif", text: "He walked to Ta'if, a city in the mountains, hoping they would listen. They rejected him harshly. The sirah tells that they set children on him, throwing stones until his feet bled.", hadith: SIRAH },
        { art: "mh-cloud", text: "He walked away overwhelmed with sadness. At Qarn ath-Tha'alib he looked up, and a cloud was shading him. Jibril was in it, with the Angel of the Mountains.", hadith: H("bukhari", 3231, "Sahih al-Bukhari 3231", "mountains") },
        { art: "mh-mountains", text: "The angel said: if you wish, I will bring the two mountains down on them.", hadith: H("bukhari", 3231, "Sahih al-Bukhari 3231", "mountains") },
        { art: "mh-hope", text: "He said: no. I hope Allah will bring from their children people who worship Allah alone. That is mercy. And in time, the people of Ta'if did become Muslim.", hadith: H("bukhari", 3231, "Sahih al-Bukhari 3231", "mountains") },
      ],
      game: "choice",
    },
    {
      n: 7,
      title: "The Night Journey",
      ar: "سبحان الذي أسرى",
      scenes: [
        { art: "mh-isra", text: "Glory be to the One who took His servant by night from al-Masjid al-Haram to al-Masjid al-Aqsa, whose surroundings We have blessed.", ayat: ["17:1"] },
        { art: "mh-buraq", text: "He was brought al-Buraq, a white animal, smaller than a mule and bigger than a donkey, whose every step reached as far as it could see.", hadith: H("bukhari", 3887, "Sahih al-Bukhari 3887", "Buraq") },
        { art: "mh-heavens", text: "Then Jibril took him up through the heavens. In each one, a prophet welcomed him: Adam, then Yahya and 'Isa, then Yusuf, Idris, Harun, Musa, and in the seventh, Ibrahim.", hadith: H("bukhari", 3887, "Sahih al-Bukhari 3887", "Buraq") },
        { art: "mh-fifty", text: "Then fifty prayers a day were made obligatory. On the way back, Musa said: your people can't manage that. Go back and ask for less.", hadith: H("bukhari", 3887, "Sahih al-Bukhari 3887", "fifty") },
        { art: "mh-five", text: "He went back and forth, until it was five prayers a day, with the reward of fifty.", hadith: H("bukhari", 3887, "Sahih al-Bukhari 3887", "fifty") },
        { art: "mh-gift", text: "So the five daily prayers were the gift he brought back from above the seven heavens. Every salah you pray comes from that night.", hadith: H("bukhari", 3887, "Sahih al-Bukhari 3887", "fifty") },
      ],
      game: "match",
    },
    {
      n: 8,
      title: "The Hijrah",
      ar: "الهجرة",
      scenes: [
        { art: "mh-aqabah", text: "Men from Yathrib met him secretly at al-'Aqabah during the pilgrimage season and pledged: to worship Allah alone, not steal, not lie, and obey him in good.", hadith: H("bukhari", 18, "Sahih al-Bukhari 18", "pledge") },
        { art: "mh-plot", text: "The leaders of Quraysh plotted to imprison him, kill him, or drive him out. They planned, and Allah planned, and Allah is the best of planners.", ayat: ["8:30"] },
        { art: "mh-bed", text: "The sirah tells that young 'Ali slept in his bed that night, under his green cloak, while he slipped out past the men waiting at the door.", hadith: SIRAH },
        { art: "mh-belts", text: "Abu Bakr's daughter Asma' packed their food. Having nothing to tie it with, she tore her waist belt in two. She was called the one with the two belts.", hadith: H("bukhari", 3905, "Sahih al-Bukhari 3905", "Thaur") },
        { art: "mh-thawr", text: "They hid for three nights in the cave of Thawr. Abu Bakr's son brought news, and 'Amir ibn Fuhayrah brought the sheep at night, so they had fresh milk.", hadith: H("bukhari", 3905, "Sahih al-Bukhari 3905", "Thaur") },
        { art: "mh-cave", text: "The trackers stood right at the cave. Abu Bakr whispered: if one of them looks down at his feet, he'll see us! He said: what do you think of two, when Allah is the third?", hadith: H("bukhari", 3653, "Sahih al-Bukhari 3653", "third") },
        { art: "mh-sad", text: "Allah says: he said to his companion, don't be sad, Allah is with us. And Allah sent down His calm on him.", ayat: ["9:40"] },
        { art: "mh-suraqa", text: "A rider called Suraqa chased them for the reward. His horse's legs sank into the ground up to the knees, again and again. He asked them for safety, and turned back.", hadith: H("bukhari", 3906, "Sahih al-Bukhari 3906", "Suraqa") },
      ],
      game: "tracks",
      lesson: { text: "They planned carefully: a guide, food, a hiding place, someone to cover the tracks. Then they trusted Allah completely. Do your best, then rely on Allah.", ar: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", ref: "Surah at-Tawbah 9:40" },
    },
    {
      n: 9,
      title: "Madinah, the City of Light",
      ar: "المدينة",
      scenes: [
        { art: "mh-arrive", text: "The people of Yathrib waited outside the city every morning in the heat. Then at last he arrived, and the city was renamed: Madinat an-Nabi, the City of the Prophet ﷺ.", hadith: SIRAH },
        { art: "mh-land", text: "He wanted to build a masjid. The land belonged to the clan of Bani an-Najjar. He offered to pay, and they said: no, we want its price only from Allah.", hadith: H("bukhari", 428, "Sahih al-Bukhari 428", "mosque") },
        { art: "mh-build", text: "They laid the palm trunks in a row facing the qiblah and built side walls of stone. The companions carried the stones, chanting, and he was right there with them, saying: O Allah, there is no good except the good of the Hereafter.", hadith: H("bukhari", 428, "Sahih al-Bukhari 428", "mosque") },
        { art: "mh-brothers", text: "He made every emigrant from Makkah a brother to one of the Ansar, the helpers of Madinah. Sa'd ibn ar-Rabi' offered 'Abdur-Rahman ibn 'Awf a share of everything he owned.", hadith: H("bukhari", 3780, "Sahih al-Bukhari 3780", "fraternity") },
        { art: "mh-market", text: "'Abdur-Rahman thanked him, and said: just show me the way to the market. He traded honestly, and soon had his own wealth.", hadith: H("bukhari", 3780, "Sahih al-Bukhari 3780", "fraternity") },
        { art: "mh-ansar", text: "Allah praises the Ansar: they love those who came to them, and put others before themselves, even when they are in need.", ayat: ["59:9"] },
      ],
      game: "sort",
    },
    {
      n: 10,
      title: "Badr, Uhud and the Trench",
      ar: "بدر",
      scenes: [
        { art: "mh-badr", text: "At Badr, a small band of believers faced a much bigger army. He called on Allah: O Allah, fulfil Your promise to me.", hadith: H("bukhari", 3953, "Sahih al-Bukhari 3953", "promise") },
        { art: "mh-angels", text: "Allah answered: I will help you with a thousand angels, one after another. And Allah gave them victory at Badr, though they were weak.", ayat: ["8:9", "3:123"] },
        { art: "mh-archers", text: "At Uhud he placed fifty archers on a hill and told them: don't leave your place, even if you see birds snatching us.", hadith: H("bukhari", 3039, "Sahih al-Bukhari 3039", "fifty") },
        { art: "mh-leave", text: "When the enemy started running, most of the archers came down for the spoils. The enemy cavalry swept round the hill, and many believers were killed. One mistake changed the whole day.", hadith: H("bukhari", 3039, "Sahih al-Bukhari 3039", "fifty") },
        { art: "mh-mercy", text: "Even then, Allah told him: it is by mercy from Allah that you were gentle with them. So forgive them, and consult them.", ayat: ["3:159"] },
        { art: "mh-trench", text: "Later a huge army of tribes marched on Madinah. The believers dug a trench around the city in the cold, and he carried earth himself, dust covering him, singing: O Allah, without You we would not have been guided.", hadith: H("bukhari", 2837, "Sahih al-Bukhari 2837", "earth") },
        { art: "mh-wind", text: "After weeks of siege, Allah sent a freezing wind and armies they couldn't see, and the tribes gave up and went home.", ayat: ["33:9"] },
      ],
      game: "choice",
    },
    {
      n: 11,
      title: "The Opening of Makkah",
      ar: "إنا فتحنا لك فتحا مبينا",
      scenes: [
        { art: "mh-hudaybiyah", text: "He set out with his companions to do 'umrah, but Quraysh blocked them at al-Hudaybiyah. They agreed a peace treaty instead.", hadith: H("bukhari", 2731, "Sahih al-Bukhari 2731", "Suhail") },
        { art: "mh-write", text: "Their envoy Suhayl objected to the words Messenger of Allah. He said: I am the Messenger of Allah, even if you deny it. Write: Muhammad son of 'Abdullah.", hadith: H("bukhari", 2731, "Sahih al-Bukhari 2731", "Muhammad bin") },
        { art: "mh-victory", text: "The terms looked unfair to the companions. But Allah called it: a clear victory. In the years of peace, more people became Muslim than ever before.", ayat: ["48:1"] },
        { art: "mh-conquest", text: "When Quraysh broke the treaty, he marched on Makkah with ten thousand. The city opened with almost no fighting.", hadith: SIRAH },
        { art: "mh-idols", text: "Around the Ka'bah stood three hundred and sixty idols. He struck them with a stick, saying: truth has come, and falsehood has vanished.", hadith: H("bukhari", 4287, "Sahih al-Bukhari 4287", "idols") },
        { art: "mh-forgive", text: "Then he faced the people who had mocked him, beaten his companions and driven him out. The sirah tells that he said what Yusuf said to his brothers: no blame on you today.", hadith: R("Sirah of Ibn Hisham; the words are Quran 12:92") },
        { art: "mh-crowds", text: "When the help of Allah and the victory come, and you see people entering Allah's religion in crowds, then glorify your Lord and ask His forgiveness.", ayat: ["110:1", "110:2", "110:3"] },
      ],
      game: "order",
    },
    {
      n: 12,
      title: "The Farewell",
      ar: "اليوم أكملت لكم دينكم",
      scenes: [
        { art: "mh-hajj", text: "In his last year, he made Hajj with a huge crowd. On the Day of Sacrifice he asked them: what day is this? What city? What month? Sacred, they said.", hadith: H("bukhari", 1739, "Sahih al-Bukhari 1739", "sacred") },
        { art: "mh-sacred", text: "He said: your blood, your property and your honour are as sacred to each other as this day, in this city, in this month. Then he asked: have I conveyed the message? O Allah, be witness.", hadith: H("bukhari", 1739, "Sahih al-Bukhari 1739", "blood") },
        { art: "mh-perfected", text: "Allah revealed: today I have perfected your religion for you, completed My favour on you, and chosen Islam as your religion.", ayat: ["5:3"] },
        { art: "mh-ill", text: "Not long after, he fell ill in Madinah, in the house of 'A'ishah. With his head resting on her, he looked up and said: O Allah, with the highest companions.", hadith: H("bukhari", 4463, "Sahih al-Bukhari 4463", "companion") },
        { art: "mh-grief", text: "The city was shaken. 'Umar couldn't believe it. Then Abu Bakr stood up and said: whoever worshipped Muhammad, Muhammad has died. Whoever worships Allah, Allah is alive and never dies.", hadith: H("bukhari", 3668, "Sahih al-Bukhari 3668", "worshipped") },
        { art: "mh-before", text: "And he recited: Muhammad is only a messenger. Messengers passed away before him.", ayat: ["3:144"] },
        { art: "mh-seal", text: "Muhammad ﷺ is the Messenger of Allah and the Seal of the Prophets. After him, no new prophet will come.", ayat: ["33:40"] },
        { art: "mh-salawat", text: "Allah and His angels send blessings on the Prophet. O you who believe, send blessings on him, and greet him with peace.", ayat: ["33:56"] },
      ],
      game: "words",
      lesson: { text: "He asked us to send blessings on him, and taught us how. This is the salah on the Prophet ﷺ that we say in every prayer.", ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ", ref: "Sahih al-Bukhari 3370" },
    },
  ],
  ending: [
    { art: "mh-endmercy", text: "We did not send you except as a mercy to the worlds.", ayat: ["21:107"] },
    { art: "mh-endexample", text: "In the Messenger of Allah you have the best example, for whoever hopes in Allah and the Last Day, and remembers Allah often.", ayat: ["33:21"] },
    { art: "mh-endone", text: "From Adam to Muhammad ﷺ, every prophet you met on this journey brought one message: worship Allah alone. The believers say: we make no difference between any of His messengers.", ayat: ["2:285"] },
  ],
  // The last step of the journey: there is no next prophet.
  next: { id: null, art: "mh-final", text: "You have walked the whole journey, from Adam to Muhammad ﷺ. May Allah gather us with them, in the highest Paradise. Ameen.", ayat: ["4:69"] },
  play: {
    2: {
      title: "Al-Amin today",
      sub: "Before any revelation, he was known for honesty. What would al-Amin do?",
      rounds: [
        { q: "The shopkeeper gives you too much change. Nobody would ever know. What do you do?", options: [
          ["Give the extra back straight away", true, "That's what earned him the name al-Amin."],
          ["Keep it, it was their mistake", false, "Their mistake doesn't make it your money."],
          ["Give it to charity instead", false, "It isn't yours to give: return it."],
        ] },
        { q: "Your friend lends you a game and you break it by accident. What do you do?", options: [
          ["Tell them straight away and offer to fix it", true, "Trust is kept by honesty, even when it costs you."],
          ["Hand it back and say nothing", false, "Hiding it breaks the trust as well as the game."],
          ["Say it was already broken", false, "He never lied, not even once, before or after prophethood."],
        ] },
        { q: "Two groups of friends are about to fall out over who gets the pitch. What would he do?", options: [
          ["Find a fair way that includes everyone", true, "Like the Black Stone on the cloth: every tribe held a corner."],
          ["Pick the side with your best friends", false, "Fairness isn't about who you like."],
          ["Leave them to fight it out", false, "He stepped in and made peace."],
        ] },
      ],
    },
    3: {
      title: "The first words",
      sub: "Build the first words of the Quran ever revealed (96:1-2). Tap the Arabic words in order.",
      words: [["اقْرَأْ", "Read"], ["بِاسْمِ", "in the name"], ["رَبِّكَ", "of your Lord"], ["الَّذِي", "who"], ["خَلَقَ", "created"], ["خَلَقَ", "created"], ["الْإِنسَانَ", "man"], ["مِنْ عَلَقٍ", "from a clinging clot"]],
      say: "Iqra' bismi rabbika-lladhi khalaq. Khalaqal-insana min 'alaq.",
      meaning: "“Read in the name of your Lord who created. Created man from a clinging clot.” (96:1-2)",
    },
    6: {
      title: "Mercy or revenge?",
      sub: "At Ta'if he had the power to destroy them, and chose mercy. What would you choose?",
      rounds: [
        { q: "Someone at school mocked you for praying. Later they need help with homework. What do you do?", options: [
          ["Help them, kindly", true, "He hoped for good from the very people who hurt him (Bukhari 3231)."],
          ["Refuse, they deserve it", false, "He had a mountain-sized revenge offered, and said no."],
          ["Help, but remind them what they did", false, "Help that hurts isn't mercy."],
        ] },
        { q: "A group chat is mocking a kid who isn't there. What do you do?", options: [
          ["Stand up for them, or leave the chat", true, "The best of you are the best in character (Bukhari 3559)."],
          ["Laugh along so you fit in", false, "Fitting in isn't worth hurting someone."],
          ["Screenshot it to mock them later", false, "That only spreads the harm."],
        ] },
        { q: "Your little brother breaks your favourite thing. You're angry. What's the Sunnah way?", options: [
          ["Calm down first, then talk gently", true, "He was gentle even when wronged (3:159)."],
          ["Break something of his", false, "Revenge doubles the damage."],
          ["Never speak to him again", false, "He kept ties even with those who cut him off."],
        ] },
      ],
    },
    10: {
      title: "Hold your position",
      sub: "Uhud taught that one mistake can change everything. What would you do?",
      rounds: [
        { q: "Your team captain told you to stay in defence. The others are scoring and you want to join in. What do you do?", options: [
          ["Stay where I was told to", true, "The archers who left their post changed the whole day (Bukhari 4043)."],
          ["Run up, just for a minute", false, "That's exactly how the archers thought."],
          ["Leave the game in a huff", false, "Patience, not walking away."],
        ] },
        { q: "Your class is planning a big project. How did the Prophet ﷺ lead?", options: [
          ["Ask everyone's opinion, then decide", true, "Consult them in the matter (3:159)."],
          ["Decide alone and give orders", false, "Even the Prophet ﷺ consulted his companions."],
          ["Let whoever is loudest choose", false, "Consulting isn't the same as giving up."],
        ] },
        { q: "Everyone is digging, and you're the leader. What do you do?", options: [
          ["Pick up a shovel and dig with them", true, "He carried the earth himself at the Trench (Bukhari 2837)."],
          ["Watch and point out mistakes", false, "He led by doing, not by watching."],
          ["Go home, it's cold", false, "They dug in the freezing cold."],
        ] },
      ],
    },
    12: {
      title: "The salah on the Prophet ﷺ",
      sub: "Build the first part of the salah on the Prophet ﷺ he taught his companions (Bukhari 3370). Tap the Arabic words in order.",
      words: [["اللَّهُمَّ", "O Allah"], ["صَلِّ", "send blessings"], ["عَلَى مُحَمَّدٍ", "on Muhammad"], ["وَعَلَى", "and on"], ["آلِ مُحَمَّدٍ", "the family of Muhammad"], ["كَمَا", "as"], ["صَلَّيْتَ", "You sent blessings"], ["عَلَى إِبْرَاهِيمَ", "on Ibrahim"]],
      say: "Allahumma salli 'ala Muhammad, wa 'ala ali Muhammad, kama sallayta 'ala Ibrahim…",
      meaning: "“O Allah, send blessings on Muhammad and the family of Muhammad, as You sent blessings on Ibrahim…” (Sahih al-Bukhari 3370)",
    },
  },
  sorts: {
    4: {
      title: "What did he call to?",
      sub: "Sort each one: part of his message, or not?",
      bins: ["His message", "Not his message"],
      items: [
        ["Worship Allah alone", 0], ["Keep ties with family", 0], ["Speak the truth", 0], ["Help the weak", 0],
        ["Bow to the idols", 1], ["Bury baby girls", 1], ["Your tribe is better", 1], ["Cheat in trade", 1],
      ],
    },
    9: {
      title: "Emigrants and Helpers",
      sub: "Sort each one: a Muhajir (emigrant from Makkah), or one of the Ansar (helpers of Madinah)?",
      bins: ["Muhajirun (from Makkah)", "Ansar (of Madinah)"],
      items: [
        ["Abu Bakr", 0], ["'Abdur-Rahman ibn 'Awf", 0], ["Bilal", 0], ["'Ali", 0],
        ["Sa'd ibn ar-Rabi'", 1], ["Bani an-Najjar", 1], ["Anas ibn Malik", 1], ["The men of al-'Aqabah", 1],
      ],
    },
  },
  match: {
    7: {
      title: "The seven heavens",
      sub: "On the Night Journey a prophet greeted him in each heaven (Bukhari 3887). Match each heaven's number with its prophet, and the gift he brought back. You met every one of them on this journey!",
      pairs: [["1️⃣", "Adam"], ["2️⃣", "Yahya and 'Isa"], ["3️⃣", "Yusuf"], ["4️⃣", "Idris"], ["5️⃣", "Harun"], ["6️⃣", "Musa"], ["7️⃣", "Ibrahim"], ["🕌", "5 daily prayers"]],
    },
  },
  order: [
    "The Year of the Elephant",
    "Read! in the cave of Hira",
    "The call from the hill of Safa",
    "The Year of Sorrow and Ta'if",
    "The Night Journey",
    "The Hijrah to Madinah",
    "The battle of Badr",
    "The opening of Makkah",
  ],
};
