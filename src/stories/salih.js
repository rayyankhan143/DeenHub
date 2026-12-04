// The story of Prophet Salih (peace be upon him) and the people of Thamud.
// Our own short narration, built on the real ayat (loaded live from quran.com)
// and authentic hadith. The she-camel coming out of a rock is reported by the
// scholars of tafsir and by Ibn Kathir, and is marked as such. Names of the
// nine men and other details from Isra'iliyyat are left out.
// This file is also imported by the server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });

export const SALIH = {
  id: "salih",
  title: "Salih",
  subtitle: "Thamud and the she-camel of Allah",
  sources: "Told from the Quran and Sahih al-Bukhari. The she-camel coming out of the rock is reported by the scholars of tafsir, as Ibn Kathir relates; the names of the nine men are not authentic and are left out.",
  chapters: [
    {
      n: 1,
      title: "Homes in the Mountains",
      ar: "بيوت في الجبال",
      scenes: [
        { art: "sl-after", text: "After 'Ad were gone, Allah settled another people in the land: Thamud. They lived in al-Hijr, in the north-west of Arabia, between the Hijaz and Sham.", ayat: ["7:74"] },
        { art: "sl-carve", text: "They were master builders. They built palaces on the plains, and carved homes right out of the mountains, with great skill.", ayat: ["7:74", "26:149"] },
        { art: "sl-secure", text: "They carved those houses from the rock, feeling safe and secure.", ayat: ["15:82"] },
        { art: "sl-gardens", text: "They had gardens and springs, fields of crops, and palm trees heavy with soft, ripe dates.", ayat: ["26:147", "26:148"] },
        { art: "sl-forever", text: "Will you be left safe forever in what you have here? Thamud thought nothing could ever take it all away.", ayat: ["26:146"] },
        { art: "sl-idols", text: "But like 'Ad before them, they forgot the One who gave them all this, and worshipped idols instead of Allah.", ayat: ["11:62"] },
      ],
      quiz: [
        ["Where did Thamud carve their homes?", ["Out of the mountains", "In the sea", "In the clouds", "Under the sand"], 0],
        ["Whose successors were Thamud?", ["'Ad", "The people of Musa", "The Romans", "No one"], 0],
        ["What was the land of Thamud called?", ["Al-Hijr", "Al-Ahqaf", "Egypt", "Babylon"], 0],
      ],
    },
    {
      n: 2,
      title: "Their Brother Salih",
      ar: "أخاهم صالحًا",
      scenes: [
        { art: "sl-sent", text: "To Thamud, Allah sent their brother Salih. O my people, he said, worship Allah. You have no god other than Him.", ayat: ["11:61"] },
        { art: "sl-earth", text: "He produced you from the earth and settled you in it. So ask Him for forgiveness, then turn back to Him. My Lord is near, and He answers.", ayat: ["11:61"] },
        { art: "sl-trusty", text: "I am a trustworthy messenger to you. So fear Allah and obey me. I ask you for no payment. My payment is only from the Lord of the worlds.", ayat: ["26:143", "26:144", "26:145"] },
        { art: "sl-corrupt", text: "Do not obey the orders of those who go too far, who spread corruption in the land and never put things right.", ayat: ["26:151", "26:152"] },
        { art: "sl-twoparties", text: "At once, they split into two groups, arguing with each other: the few who believed, and the many who refused.", ayat: ["27:45"] },
        { art: "sl-whyhurry", text: "O my people, Salih asked, why do you rush towards evil instead of good? Why not ask Allah for forgiveness, so that you may receive mercy?", ayat: ["27:46"] },
      ],
      quiz: [
        ["What did Salih say about Allah in 11:61?", ["My Lord is near, and He answers", "Allah is far away", "Allah does not hear", "Nothing"], 0],
        ["What happened when Salih called them?", ["They split into two groups", "All believed at once", "They left the land", "Nothing"], 0],
        ["What payment did Salih ask for?", ["Gold", "None", "A palace", "A camel"], 1],
      ],
    },
    {
      n: 3,
      title: "\"We Had Hopes in You\"",
      ar: "قد كنت فينا مرجوًا",
      scenes: [
        { art: "sl-hopes", text: "They said: O Salih, we had great hopes in you before this! Do you forbid us from worshipping what our fathers worshipped? We are in deep doubt about what you call us to.", ayat: ["11:62"] },
        { art: "sl-clearproof", text: "Salih said: think about it. If I am upon clear proof from my Lord, and He has given me mercy from Himself, who would protect me from Allah if I disobeyed Him?", ayat: ["11:63"] },
        { art: "sl-bewitched", text: "They said: you are only one of the bewitched. You are nothing but a man like us.", ayat: ["26:153", "26:154"] },
        { art: "sl-oneman", text: "Shall we follow one man from among us? Then we would truly be lost and mad. Has the message been sent down to him, out of all of us?", ayat: ["54:24", "54:25"] },
        { art: "sl-omen", text: "Then they said: we see you as a bad omen, you and those with you. Salih answered: your omen is with Allah. No, you are a people being tested.", ayat: ["27:47"] },
      ],
      game: "sort",
      lesson: { text: "Thamud blamed their troubles on Salih as a 'bad omen'. Islam has no bad-luck charms or unlucky signs. Good and bad come only by Allah's decree, so we trust Him, not superstitions.", ar: "طَائِرُكُمْ عِندَ اللَّهِ", ref: "Surah an-Naml 27:47 · \"There is no bad omen\": Sahih al-Bukhari 5776" },
      quiz: [
        ["What did Thamud say they once had in Salih?", ["Great hopes", "Fear", "Nothing", "Hatred"], 0],
        ["What did they call Salih and the believers?", ["A bad omen", "Kings", "Angels", "Friends"], 0],
        ["Where does good and bad come from, as Salih answered?", ["From Allah", "From omens", "From the stars", "From luck"], 0],
      ],
    },
    {
      n: 4,
      title: "The She-Camel of Allah",
      ar: "ناقة الله",
      scenes: [
        { art: "sl-asksign", text: "Bring us a sign, they said, if you are truthful.", ayat: ["26:154"] },
        { art: "sl-rock", text: "The scholars of tafsir report, as Ibn Kathir relates, that they pointed to a great rock and demanded a she-camel come out of it. Salih made du'a, and by Allah's permission the rock split open.", hadith: R("Reported by the scholars of tafsir · Ibn Kathir, Qasas al-Anbiya") },
        { art: "sl-camel", text: "Salih said: this is the she-camel of Allah, a sign for you. Leave her to eat on Allah's earth, and do not touch her with harm, or a painful punishment will seize you.", ayat: ["7:73"] },
        { art: "sl-visible", text: "Allah calls her a clear sign that anyone could see with their own eyes.", ayat: ["17:59"] },
        { art: "sl-trial", text: "Allah told Salih: We are sending the she-camel as a test for them. So watch them, and be patient.", ayat: ["54:27"] },
        { art: "sl-somebelieve", text: "Some believed. But the proud chiefs only grew more stubborn. Will you believe that Salih is really sent by his Lord? they mocked the weak believers.", ayat: ["7:75"] },
      ],
      quiz: [
        ["What sign did Allah give Thamud?", ["A she-camel", "A ship", "A river", "A star"], 0],
        ["What were they told not to do?", ["Touch her with harm", "Look at her", "Give her water", "Talk about her"], 0],
        ["Why did Allah send the she-camel?", ["As a test for them", "To carry goods", "To race", "As food"], 0],
      ],
    },
    {
      n: 5,
      title: "A Day Each",
      ar: "لها شرب ولكم شرب",
      scenes: [
        { art: "sl-water", text: "The water of the land was to be shared. Salih told them: she has a day to drink, and you have a day to drink, each on a known day.", ayat: ["26:155"] },
        { art: "sl-turns", text: "Tell them, Allah said, that the water is to be divided between them, each turn attended in its time.", ayat: ["54:28"] },
        { art: "sl-noharm", text: "Do not touch her with harm, or you will be seized by the punishment of a terrible day.", ayat: ["26:156"] },
        { art: "sl-grazing", text: "So the she-camel walked freely among them, and grazed on Allah's earth, a living sign moving through their streets.", ayat: ["11:64"] },
        { art: "sl-resent", text: "But the proud ones hated sharing. They hated that a sign of Allah walked among them, reminding them every day of the truth they refused.", ayat: ["7:76"] },
      ],
      game: "turns",
      lesson: { text: "The test was simple: share the water, a day each, and leave the she-camel alone. Keeping a small promise to Allah is a big deal. Tests often look small.", ref: "Surah ash-Shu'ara 26:155-156" },
      quiz: [
        ["How was the water shared?", ["A day for her, a day for them", "All for them", "All for her", "No one drank"], 0],
        ["What would happen if they harmed her?", ["The punishment of a terrible day", "Nothing", "More rain", "A reward"], 0],
        ["How did the proud ones feel about the she-camel?", ["They hated sharing with her", "They loved her", "They didn't notice", "They built her a house"], 0],
      ],
    },
    {
      n: 6,
      title: "The Most Wretched",
      ar: "إذ انبعث أشقاها",
      scenes: [
        { art: "sl-nine", text: "In the city there were nine men, leaders of their clans, who spread corruption in the land and never put anything right.", ayat: ["27:48"] },
        { art: "sl-sentforth", text: "Thamud denied out of their arrogance, when the most wretched of them was sent forth.", ayat: ["91:11", "91:12"] },
        { art: "sl-mighty", text: "The Prophet ﷺ described him in a sermon: a mighty, fierce man, powerful among his people.", hadith: H("bukhari", 4942, "Sahih al-Bukhari 4942", "she-camel") },
        { art: "sl-warned", text: "The messenger of Allah had warned them: it is the she-camel of Allah, so let her drink.", ayat: ["91:13"] },
        { art: "sl-dared", text: "But they called their companion, and he dared, and struck down the she-camel.", ayat: ["54:29"] },
        { art: "sl-allofthem", text: "One man struck, but they all denied and all agreed. So Allah calls it their deed together: they killed her, and defied the command of their Lord.", ayat: ["91:14", "7:77"] },
      ],
      game: "choice",
      lesson: { text: "One man struck the she-camel, but the whole people cheered him on, so they all shared the guilt. Going along with wrong is also wrong. A believer stays out of it, and speaks up when they can.", ref: "Surah ash-Shams 91:14 · Surah al-A'raf 7:77" },
      quiz: [
        ["How many corrupt leaders were in the city?", ["Nine", "Two", "Forty", "One hundred"], 0],
        ["Why does Allah blame the whole people, not just one man?", ["They all agreed to it", "They were all there by chance", "They all held the sword", "They didn't"], 0],
        ["How did the Prophet ﷺ describe the man?", ["Mighty and fierce among his people", "Weak and poor", "A prophet", "A child"], 0],
      ],
    },
    {
      n: 7,
      title: "Three Days",
      ar: "ثلاثة أيام",
      scenes: [
        { art: "sl-bringit", text: "Then they mocked: O Salih, bring us what you threaten us with, if you are one of the messengers.", ayat: ["7:77"] },
        { art: "sl-threedays", text: "Salih said: enjoy yourselves in your homes for three days. That is a promise that will not be broken.", ayat: ["11:65"] },
        { art: "sl-oath", text: "The nine swore an oath to each other by Allah: we will attack him and his family by night, then tell his relatives, we never saw it happen, and we are telling the truth.", ayat: ["27:49"] },
        { art: "sl-plans", text: "They planned a plan, and Allah planned a plan, while they did not even notice.", ayat: ["27:50"] },
        { art: "sl-regret", text: "And in the morning they became full of regret. But it was too late.", ayat: ["26:157"] },
        { art: "sl-shriek", text: "A single mighty blast seized those who did wrong, and the earth shook beneath them. By morning they lay lifeless in their own homes.", ayat: ["11:67", "7:78"] },
      ],
      quiz: [
        ["How long were Thamud given after the she-camel was killed?", ["Three days", "One year", "Forty days", "No time"], 0],
        ["What did the nine men plot?", ["To attack Salih and his family by night", "To build a temple", "To leave the city", "To repent"], 0],
        ["Whose plan won?", ["Allah's plan", "The nine men's", "Nobody's", "The chiefs'"], 0],
      ],
    },
    {
      n: 8,
      title: "Passing by al-Hijr",
      ar: "المرور بالحجر",
      scenes: [
        { art: "sl-saved", text: "But Allah saved Salih and those who believed with him, by His mercy, from the disgrace of that day. Your Lord is the Strong, the Almighty.", ayat: ["11:66"] },
        { art: "sl-turnedaway", text: "Salih turned away from them and said: O my people, I gave you the message of my Lord and I advised you sincerely. But you do not love sincere advisers.", ayat: ["7:79"] },
        { art: "sl-empty", text: "As if they had never lived there at all. Those are their houses, empty because of the wrong they did.", ayat: ["11:68", "27:52"] },
        { art: "sl-tabuk", text: "Long after, on the way to Tabuk, the Prophet ﷺ and his companions stopped at al-Hijr. He told them not to drink from its wells, and to pour away the water they had drawn.", hadith: H("bukhari", 3378, "Sahih al-Bukhari 3378", "hijr") },
        { art: "sl-weeping", text: "He said: do not enter the places of those who were punished, unless you are weeping, so that what happened to them does not happen to you.", hadith: H("bukhari", 433, "Sahih al-Bukhari 433", "weeping") },
        { art: "sl-carved", text: "Those carved houses still stand in the rock today. Nothing of what they earned could help them.", ayat: ["15:84"] },
      ],
      game: "order",
      lesson: { text: "Thamud's houses still stand, cut into the rock. The Prophet ﷺ didn't treat them as a fun tourist stop. He passed them with a soft, humble heart. When we see the ruins of the past, we should learn from them.", ref: "Sahih al-Bukhari 433" },
      quiz: [
        ["Who was saved?", ["Salih and the believers", "The nine men", "No one", "Everyone"], 0],
        ["What did the Prophet ﷺ say about entering al-Hijr?", ["Only enter weeping", "Go and have fun", "Live there", "Drink from the wells"], 0],
        ["What did Salih say his people did not love?", ["Sincere advisers", "Money", "Gardens", "Camels"], 0],
      ],
    },
  ],
  ending: [
    { art: "sl-equal", text: "Their Lord brought destruction down upon them for their sin, and made it fall on all of them alike. And He does not fear what comes after.", ayat: ["91:14", "91:15"] },
    { art: "sl-signforall", text: "Indeed, in that is a sign. But most of them were not believers. And your Lord is the Almighty, the Most Merciful.", ayat: ["26:158", "26:159"] },
    { art: "sl-rockend", text: "The she-camel was a test that anyone could see. Thamud failed it out of pride and greed. The believers passed it, and were saved.", ayat: [] },
  ],
  next: { id: "ibrahim", art: "nextibrahim", text: "Many years later, in the land of Iraq, a young man looked at the idols his people worshipped and asked a simple question that would change the world. His name was Ibrahim…", ayat: ["19:41"] },
  sorts: {
    3: {
      title: "Superstition or trust in Allah?",
      sub: "Thamud called Salih a bad omen. Sort each one.",
      bins: ["Trust in Allah", "Superstition"],
      items: [
        ["Saying bismillah before you start", 0], ["\"Whatever happens is by Allah's decree\"", 0], ["Asking Allah for good before a test", 0], ["Seeing a black cat and carrying on", 0],
        ["\"Friday the 13th is unlucky\"", 1], ["Wearing a charm to stop the evil eye", 1], ["\"A crow means something bad will happen\"", 1], ["A lucky number for exams", 1],
      ],
    },
  },
  play: {
    6: {
      title: "Don't go along with it",
      sub: "Thamud all cheered on one man's crime. What would you do?",
      rounds: [
        { q: "Your class is laughing at a new student and everyone wants you to join in. What do you do?", options: [
          ["Don't join in, and be kind to the new student", true, "Thamud all agreed with the wrong, so they all shared the blame. Standing apart from wrong takes courage."],
          ["Laugh along so you fit in", false, "Going along with wrong makes you part of it, like the people of Thamud who cheered the man who struck the she-camel."],
          ["Film it to show others", false, "Spreading it makes the harm bigger. Stay out of it, and help if you can."],
        ] },
        { q: "Your friends plan to damage a neighbour's garden \"for fun\". What do you do?", options: [
          ["Tell them it's wrong, and don't go", true, "Thamud harmed what Allah told them to protect. A believer never harms others' things."],
          ["Go, but just watch", false, "Being there and approving is joining in. Allah blamed all of Thamud, not just one man."],
          ["It's only a garden, who cares", false, "Small harms still matter. The she-camel was 'only a camel' to Thamud."],
        ] },
        { q: "Someone online is being bullied, and lots of people are liking the mean comments. What's best?", options: [
          ["Don't like it, and report it or say something kind", true, "Even a 'like' can be agreeing with harm. Speaking up for the wronged is what Salih's followers did."],
          ["Like it, it's just a button", false, "A like is a vote. Thamud's crime belonged to everyone who approved of it."],
          ["Add a joke of your own", false, "That adds to the harm. Better to say something good or stay away."],
        ] },
      ],
    },
  },
  order: [
    "Thamud carve their homes out of the mountains",
    "Allah sends their brother Salih",
    "They call him a bad omen",
    "The she-camel of Allah is given as a sign",
    "The water is shared, a day each",
    "The most wretched of them strikes her down",
    "Three days in their homes",
    "Salih and the believers are saved",
  ],
};
