// The story of Prophet Isma'il (peace be upon him), with his mother Hajar and
// his father Ibrahim. Built on the real ayat (loaded live from quran.com) and
// the long hadith of Ibn 'Abbas in Sahih al-Bukhari (3364-3365). The son in the
// dream (37:102) is Isma'il, as Ibn Kathir holds. The sacrifice is shown
// without any harm: only light and the ram. This file is also imported by the
// server to mark the quizzes.

const H = (book, n, ref, mustInclude, api) => ({ book, n, ref, mustInclude, api });
const R = (ref) => ({ book: null, ref });
const B3364 = (word) => H("bukhari", 3364, "Sahih al-Bukhari 3364", word);

export const ISMAIL = {
  id: "ismail",
  title: "Isma'il",
  subtitle: "Zamzam, the Ka'bah and true submission",
  sources: "Told from the Quran and the long hadith of Ibn 'Abbas in Sahih al-Bukhari 3364. The son in the dream is Isma'il, as Ibn Kathir holds. The sacrifice is shown only as light and the ram.",
  chapters: [
    {
      n: 1,
      title: "A Valley With No Water",
      ar: "واد غير ذي زرع",
      scenes: [
        { art: "is-dua", text: "Ibrahim, now far from home, made du'a: my Lord, grant me a righteous child.", ayat: ["37:100"] },
        { art: "is-boy", text: "Allah gave him good news of a gentle, forbearing boy. His mother was Hajar, and they named him Isma'il.", ayat: ["37:101"] },
        { art: "is-journey", text: "Then, by Allah's command, Ibrahim took Hajar and baby Isma'il on a long journey south, to a valley where the Ka'bah would one day stand.", hadith: B3364("abraham brought her") },
        { art: "is-empty", text: "There was nobody in Makkah in those days, and no water at all. Only rocks, sand and silence.", hadith: B3364("nobody in mecca") },
        { art: "is-dates", text: "Ibrahim sat them under a tree, and left them a leather bag of dates and a small water-skin. Then he turned to go home.", hadith: B3364("dates") },
      ],
      quiz: [
        ["What did Ibrahim ask Allah for?", ["A righteous child", "Wealth", "A kingdom", "Rain"], 0],
        ["Who was Isma'il's mother?", ["Hajar", "Sarah", "Maryam", "Asiyah"], 0],
        ["What was in the valley of Makkah then?", ["No people and no water", "A big city", "A river", "Gardens"], 0],
      ],
    },
    {
      n: 2,
      title: "\"He Will Not Neglect Us\"",
      ar: "إذن لا يضيعنا",
      scenes: [
        { art: "is-follows", text: "Hajar ran after him: O Ibrahim, where are you going, leaving us in this valley with no people and nothing at all? She asked again and again, but he did not look back.", hadith: B3364("where are you going") },
        { art: "is-ordered", text: "Then she asked: has Allah ordered you to do this? He said: yes.", hadith: B3364("ordered you") },
        { art: "is-neglect", text: "She said: then He will not neglect us. And she went back to her baby.", hadith: B3364("neglect") },
        { art: "is-thaniya", text: "Ibrahim walked on until, at a mountain pass, they could no longer see him. Then he turned to face where the Ka'bah would stand, and raised his hands.", hadith: B3364("raising both hands") },
        { art: "is-ibdua", text: "Our Lord, I have settled some of my family in a valley with no crops, near Your Sacred House, so that they may establish prayer. So make people's hearts long for them, and provide them with fruits, so that they may be grateful.", ayat: ["14:37"] },
      ],
      quiz: [
        ["What did Hajar ask Ibrahim?", ["Has Allah ordered you to do this?", "Can I come?", "Where is the city?", "Nothing"], 0],
        ["What did Hajar say when he answered yes?", ["Then He will not neglect us", "I am leaving too", "I am afraid", "Come back"], 0],
        ["What did Ibrahim ask for the people of the valley?", ["That hearts long for them and they get fruits", "Gold", "That they become kings", "Nothing"], 0],
      ],
    },
    {
      n: 3,
      title: "Safa and Marwah",
      ar: "الصفا والمروة",
      scenes: [
        { art: "is-thirst", text: "Hajar nursed Isma'il and drank from the water-skin, until it ran dry. She grew thirsty, and so did her baby. He began to cry and twist in thirst.", hadith: B3364("thirsty") },
        { art: "is-safa", text: "She couldn't bear to watch. She climbed Safa, the nearest hill, and looked out over the valley for anyone at all. She saw nobody.", hadith: B3364("safa") },
        { art: "is-run", text: "She came down, lifted her robe, and ran across the valley floor like someone in desperate trouble, up to the hill of Marwah. She looked out. Nobody.", hadith: B3364("marwa") },
        { art: "is-seven", text: "Back and forth she went, seven times. The Prophet ﷺ said: that is why people walk between them in Hajj.", hadith: B3364("seven times") },
        { art: "is-symbols", text: "Allah says: Safa and Marwah are among the signs of Allah. Whoever comes for Hajj or 'Umrah walks between them.", ayat: ["2:158"] },
      ],
      game: "sai",
      lesson: { text: "Hajar trusted Allah completely, and she still ran seven times, doing everything she could. Trusting Allah never means doing nothing. We do our part, and leave the result to Him. Millions of pilgrims walk her path every year.", ar: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ", ref: "Surah al-Baqarah 2:158 · Sahih al-Bukhari 3364" },
      quiz: [
        ["How many times did Hajar run between Safa and Marwah?", ["Seven", "Three", "Once", "Forty"], 0],
        ["Why did she run?", ["To find help and water for her baby", "For exercise", "To race", "She was lost"], 0],
        ["Who walks between Safa and Marwah today?", ["Pilgrims in Hajj and 'Umrah", "No one", "Only kings", "Only children"], 0],
      ],
    },
    {
      n: 4,
      title: "Zamzam",
      ar: "زمزم",
      scenes: [
        { art: "is-voice", text: "On her last climb of Marwah she heard a voice. She said to herself: quiet! And listened. She heard it again: you have made me hear you. Can you help?", hadith: B3364("voice") },
        { art: "is-angel", text: "There, at the place of Zamzam, was an angel, digging the ground with his heel, until water burst out.", hadith: B3364("angel") },
        { art: "is-basin", text: "Hajar quickly made a little basin around it with her hands, and filled her water-skin, and the water kept bubbling up.", hadith: B3364("basin") },
        { art: "is-stream", text: "The Prophet ﷺ said: may Allah have mercy on the mother of Isma'il. If she had left Zamzam alone, it would have become a stream flowing over the earth.", hadith: B3364("mercy on ishmael") },
        { art: "is-promise", text: "She drank and nursed her baby. The angel said: don't fear being neglected. This is the House of Allah, which this boy and his father will build. Allah never neglects His people.", hadith: B3364("house of allah") },
      ],
      quiz: [
        ["How did Zamzam water appear?", ["An angel dug the ground and water burst out", "It rained", "Ibrahim dug a well", "A river flowed"], 0],
        ["What did the angel tell Hajar?", ["Don't fear being neglected: this boy and his father will build the House", "Leave the valley", "Go home", "Nothing"], 0],
        ["Who will build the House of Allah?", ["Isma'il and his father", "The angels", "A king", "No one"], 0],
      ],
    },
    {
      n: 5,
      title: "The Bird Over the Water",
      ar: "جرهم",
      scenes: [
        { art: "is-bird", text: "Some time later, a caravan of the tribe of Jurhum passed nearby. They saw a bird circling in the sky, the way birds circle over water.", hadith: B3364("bird") },
        { art: "is-surprised", text: "They said: that bird must be circling water. But we know there's no water in this valley! They sent riders to look, and they found it.", hadith: B3364("no water in this valley") },
        { art: "is-permission", text: "They asked Hajar: may we stay with you? She said: yes, but you have no right to own the water. They agreed.", hadith: B3364("possess the water") },
        { art: "is-settle", text: "Hajar was glad of the company. Families came and settled, and the empty valley began to fill with life.", hadith: B3364("company") },
        { art: "is-grows", text: "Isma'il grew up among them. He learned Arabic from them, and they loved and admired him.", hadith: B3364("arabic") },
        { art: "is-answered", text: "Ibrahim's du'a was being answered: hearts were turning towards the valley.", ayat: ["14:37"] },
      ],
      quiz: [
        ["How did Jurhum find the water?", ["They saw a bird circling over it", "Hajar called them", "A map", "An angel told them"], 0],
        ["What condition did Hajar give Jurhum?", ["They could stay, but not own the water", "They must leave", "They must pay gold", "None"], 0],
        ["What language did Isma'il learn from them?", ["Arabic", "Persian", "Greek", "Hebrew"], 0],
      ],
    },
    {
      n: 6,
      title: "The Dream",
      ar: "إني أرى في المنام",
      scenes: [
        { art: "is-youth", text: "When the boy was old enough to walk and work alongside his father, Ibrahim came to him with something very hard to say.", ayat: ["37:102"] },
        { art: "is-dream", text: "O my son, I have seen in a dream that I am sacrificing you. So what do you think? The dreams of prophets are revelation from Allah.", ayat: ["37:102"] },
        { art: "is-doit", text: "Isma'il answered: O my father, do what you are commanded. You will find me, if Allah wills, one of the patient.", ayat: ["37:102"] },
        { art: "is-submit", text: "When they had both submitted to Allah, and Ibrahim laid him down on his forehead…", ayat: ["37:103"] },
        { art: "is-called", text: "Allah called out: O Ibrahim! You have fulfilled the dream. This is how We reward those who do good. This was truly the clear test.", ayat: ["37:104", "37:105", "37:106"] },
        { art: "is-ram", text: "And Allah ransomed Isma'il with a great sacrifice: a ram, in his place. That is why Muslims sacrifice every Eid al-Adha.", ayat: ["37:107"] },
      ],
      game: "choice",
      lesson: { text: "Isma'il said: do what you are commanded, you will find me patient. Then Allah saved him. When Allah asks something of us, even when it's hard, we say 'we hear and we obey', and trust that He knows best.", ar: "يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّابِرِينَ", ref: "Surah as-Saffat 37:102" },
      quiz: [
        ["What did Isma'il say when he heard the dream?", ["Do what you are commanded, you will find me patient", "No!", "Let me think for a year", "Nothing"], 0],
        ["What did Allah send in Isma'il's place?", ["A great sacrifice, a ram", "A camel", "Nothing", "An angel"], 0],
        ["Which Eid remembers this?", ["Eid al-Adha", "Eid al-Fitr", "Neither", "Both"], 0],
      ],
    },
    {
      n: 7,
      title: "The Threshold",
      ar: "عتبة الباب",
      scenes: [
        { art: "is-married", text: "Isma'il grew into a man and married a woman of Jurhum. Hajar passed away. Then one day Ibrahim came to visit, but Isma'il was out hunting.", hadith: B3364("marry") },
        { art: "is-complain", text: "Ibrahim asked his wife how they lived. She only complained: we live in misery, hardship and poverty.", hadith: B3364("misery") },
        { art: "is-change", text: "Ibrahim said: give your husband my salam, and tell him to change the threshold of his door. Isma'il understood: that was my father. You are the threshold. And they parted.", hadith: B3364("threshold") },
        { art: "is-grateful", text: "Isma'il married again. On Ibrahim's next visit, his new wife said: we are well and comfortable, and she praised Allah.", hadith: B3364("prosperous") },
        { art: "is-bless", text: "Ibrahim asked what they ate and drank. She said: meat and water. He made du'a: O Allah, bless their meat and their water.", hadith: B3364("bless") },
        { art: "is-keep", text: "He left a message: tell him to keep the threshold of his door. Isma'il said: that was my father, and you are the threshold. He told me to keep you.", hadith: B3364("keep firm") },
      ],
      game: "sort",
      lesson: { text: "Two homes with the same life: one wife only complained, the other praised Allah. Ibrahim's du'a and blessing came to the grateful one. Gratitude turns the same meat and water into a blessing.", ar: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", ref: "Sahih al-Bukhari 3364 · Surah Ibrahim 14:7" },
      quiz: [
        ["What did the first wife do when Ibrahim asked about their life?", ["Complained", "Praised Allah", "Said nothing", "Laughed"], 0],
        ["What did 'keep the threshold' mean?", ["Keep your wife", "Fix the door", "Move house", "Build a wall"], 0],
        ["What did Ibrahim ask Allah to bless?", ["Their meat and water", "Their gold", "Their camels", "Their house"], 0],
      ],
    },
    {
      n: 8,
      title: "Raising the House",
      ar: "رفع القواعد",
      scenes: [
        { art: "is-arrows", text: "On his next visit, Ibrahim found Isma'il under a tree near Zamzam, sharpening his arrows. He stood up to meet him, and they greeted each other as a father and son do.", hadith: B3364("arrows") },
        { art: "is-help", text: "Ibrahim said: O Isma'il, Allah has given me a command. Will you help me? Isma'il said: I will help you. Allah has ordered me to build a House here, said Ibrahim, pointing to a raised mound.", hadith: B3364("build a house") },
        { art: "is-build", text: "Isma'il carried the stones and Ibrahim built. When the walls grew high, Isma'il brought a stone for his father to stand on.", hadith: B3364("stones") },
        { art: "is-taqabbal", text: "As they raised the foundations, they said: our Lord, accept this from us. You are the All-Hearing, the All-Knowing.", ayat: ["2:127"] },
        { art: "is-muslims", text: "Our Lord, make us Muslims, submitting to You, and from our descendants a nation submitting to You. Show us our rites, and accept our repentance.", ayat: ["2:128"] },
        { art: "is-messenger", text: "Our Lord, raise among them a messenger from among themselves, who will recite Your verses to them and teach them. Thousands of years later, Allah answered this du'a with Muhammad ﷺ, a descendant of Isma'il.", ayat: ["2:129"] },
        { art: "is-firsthouse", text: "The first House of worship set up for mankind is the one at Makkah, blessed and a guidance for the worlds. In it are clear signs: the standing place of Ibrahim.", ayat: ["3:96", "3:97"] },
      ],
      game: "words",
      lesson: { text: "Ibrahim and Isma'il built the greatest House on earth, and still begged Allah: accept it from us. We never show off our good deeds. We ask Allah to accept them.", ar: "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ", ref: "Surah al-Baqarah 2:127" },
      quiz: [
        ["What did Ibrahim and Isma'il build?", ["The Ka'bah, the House of Allah", "A palace", "A ship", "A tower"], 0],
        ["What did they say while building?", ["Our Lord, accept this from us", "Look at us", "We are the best builders", "Nothing"], 0],
        ["Whose coming answered their du'a in 2:129?", ["Muhammad ﷺ", "A king", "An angel", "No one"], 0],
      ],
    },
    {
      n: 9,
      title: "The Call to Hajj",
      ar: "وأذن في الناس بالحج",
      scenes: [
        { art: "is-site", text: "Allah showed Ibrahim the site of the House: do not join anything with Me, and purify My House for those who walk around it, and those who stand, bow and prostrate.", ayat: ["22:26"] },
        { art: "is-proclaim", text: "And call out to the people for Hajj. They will come to you on foot and on every lean camel, from every distant road.", ayat: ["22:27"] },
        { art: "is-return", text: "Allah made the House a place people keep coming back to, and a place of safety. Take the standing place of Ibrahim as a place of prayer.", ayat: ["2:125"] },
        { art: "is-promisekeeper", text: "Allah praises Isma'il: he was true to his promise, and he was a messenger and a prophet.", ayat: ["19:54"] },
        { art: "is-family", text: "He told his family to pray and give charity, and his Lord was pleased with him.", ayat: ["19:55"] },
        { art: "is-archer", text: "The Prophet ﷺ once passed some young men practising archery and said: shoot, children of Isma'il, for your father was a great archer.", hadith: H("bukhari", 3373, "Sahih al-Bukhari 3373", "archer") },
      ],
      game: "order",
      lesson: { text: "Isma'il was 'true to his promise'. Small promises count: 'I'll call you back', 'I'll help tomorrow'. Keeping your word is a quality Allah praised in a prophet.", ar: "إِنَّهُ كَانَ صَادِقَ الْوَعْدِ", ref: "Surah Maryam 19:54" },
      quiz: [
        ["What did Allah tell Ibrahim to call people to?", ["Hajj", "War", "Trade", "Nothing"], 0],
        ["What quality does Allah praise in Isma'il?", ["True to his promise", "Rich", "Tall", "Fast"], 0],
        ["What was Isma'il skilled at, as the Prophet ﷺ said?", ["Archery", "Sailing", "Farming", "Writing"], 0],
      ],
    },
  ],
  ending: [
    { art: "is-endpatient", text: "Isma'il was among the patient, and Allah admitted him into His mercy. He was of the righteous.", ayat: ["21:85", "21:86"] },
    { art: "is-endpilgrims", text: "Today, millions drink from Zamzam, walk between Safa and Marwah, circle the House he built with his father, and remember the ram on Eid. A whole religion's rites carry the memory of one family's trust in Allah.", ayat: ["2:125"] },
    { art: "is-endsalam", text: "And from the children of Isma'il came, many centuries later, the final messenger, Muhammad ﷺ, the answer to his father's du'a.", ayat: ["2:129"] },
  ],
  next: { id: "ishaq", art: "nextishaq", text: "Far to the north, in the blessed land, Sarah held the son the angels had promised her: Ishaq. And after Ishaq, Ya'qub…", ayat: ["11:71"] },
  sorts: {
    7: {
      title: "Complaining or grateful?",
      sub: "Ibrahim blessed the grateful home. Sort each one.",
      bins: ["Grateful", "Complaining"],
      items: [
        ["\"Al-hamdu lillah, dinner was lovely\"", 0], ["Thanking mum for packing your lunch", 0], ["\"We have so much to be thankful for\"", 0], ["Sharing what you have", 0],
        ["\"This food is boring again\"", 1], ["\"Everyone has more than us\"", 1], ["Sulking about your old phone", 1], ["\"Nothing good ever happens to me\"", 1],
      ],
    },
  },
  play: {
    6: {
      title: "We hear and we obey",
      sub: "Isma'il obeyed Allah even when it was hard. What would you do?",
      rounds: [
        { q: "Your alarm goes off for Fajr. It's cold and you're so sleepy. What do you do?", options: [
          ["Get up and pray, even though it's hard", true, "Isma'il said: you'll find me patient. Fajr when you're sleepy is your own small test of patience."],
          ["Pray it later when you wake up", false, "Fajr has its time. Obeying Allah sometimes means doing the hard thing right now."],
          ["Turn it off, Allah will understand", false, "Allah is Merciful, but He also tests us. Isma'il passed a far harder test."],
        ] },
        { q: "It's Ramadan and your friends are eating in front of you after school. What do you do?", options: [
          ["Keep your fast and be patient", true, "Like Isma'il, you obey even when it's hard, and Allah rewards patience without limit."],
          ["Just a little bite, no one will know", false, "Allah knows. That's what makes fasting special."],
          ["Get angry at your friends", false, "Patience is calm. Keep fasting with a smile."],
        ] },
        { q: "Your parents ask you to help at home when you'd rather rest. What does Isma'il's story teach?", options: [
          ["Help willingly, like Isma'il helped his father", true, "Isma'il said 'I will help you' straight away, and together they built the Ka'bah."],
          ["Help, but complain the whole time", false, "Helping is good, but a willing heart is better, like Isma'il's."],
          ["Say you're too tired", false, "Isma'il carried stones for the Ka'bah. A little help at home is part of the same spirit."],
        ] },
      ],
    },
    8: {
      title: "Build the House",
      sub: "Ibrahim and Isma'il said this du'a as they raised the walls (2:127). Tap the Arabic words in order, and watch the wall rise.",
      words: [["رَبَّنَا", "Our Lord"], ["تَقَبَّلْ", "accept"], ["مِنَّا", "from us"], ["إِنَّكَ", "indeed You"], ["أَنتَ", "You are"], ["السَّمِيعُ", "the All-Hearing"], ["الْعَلِيمُ", "the All-Knowing"]],
      say: "Rabbana taqabbal minna, innaka antas-Sami'ul-'Alim.",
      meaning: "“Our Lord, accept this from us. You are the All-Hearing, the All-Knowing.” Say it after any good deed.",
    },
  },
  order: [
    "Ibrahim leaves Hajar and Isma'il in the valley",
    "Hajar says: then He will not neglect us",
    "She runs seven times between Safa and Marwah",
    "Zamzam bursts from the ground",
    "The tribe of Jurhum settles by the water",
    "Ibrahim sees the dream, and the ram is sent",
    "Ibrahim and Isma'il raise the House",
    "The call to Hajj goes out to all people",
  ],
};
