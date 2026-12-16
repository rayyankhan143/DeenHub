// Extra data for the Stories tab: the map of lands and eras, how the prophets
// are related, collectible cards, Story XP ranks and the Quran passages of
// each chapter. Places and family links are marked with where they come from:
// the Quran, an authentic hadith, or (weaker) what historians say.
import { CHAPTER_XP, STORIES, STORY_XP } from "./all.js";
import { PROPHETS } from "./prophets.js";

/* ---------------- Map: lands and eras ---------------- */
// lon/lat are approximate. `src` says how we know.
export const PLACES = {
  adam: { place: "Not told", src: "The Quran and authentic hadith do not say where on earth Adam came down." },
  idris: { place: "Not told", src: "Where Idris lived is not told in the Quran or authentic hadith." },
  nuh: { lon: 42.2, lat: 37.4, place: "Mount al-Judi, where the Ark came to rest", src: "Quran 11:44 names al-Judi; it is usually placed in the north of today's Iraq and Turkey." },
  hud: { lon: 48.6, lat: 16.6, place: "Al-Ahqaf, the curving sand dunes of the south", src: "Quran 46:21 names al-Ahqaf; scholars place it in the south of Arabia." },
  salih: { lon: 37.9, lat: 26.8, place: "Al-Hijr, homes carved in the mountains", src: "Quran 15:80; the Prophet ﷺ passed by al-Hijr on the way to Tabuk (Sahih al-Bukhari 3378)." },
  ibrahim: { lon: 44.4, lat: 32.5, place: "Iraq, then the blessed land of Sham, then Makkah", src: "Quran 21:71 and 14:37; that he began in Iraq is what scholars say.", path: [[44.4, 32.5], [38.5, 35.5], [35.1, 31.5], [39.8, 21.4]] },
  lut: { lon: 35.5, lat: 31.2, place: "The cities by the Dead Sea", src: "Quran 37:137 says travellers pass by them; scholars place them near the Dead Sea." },
  ismail: { lon: 39.8, lat: 21.4, place: "Makkah, the valley with no crops", src: "Quran 14:37 and Sahih al-Bukhari 3364." },
  ishaq: { lon: 35.1, lat: 31.6, place: "The land of Sham (Palestine)", src: "Quran 21:71-72: Ibrahim and his family were saved to the blessed land." },
  yaqub: { lon: 34.6, lat: 31.2, place: "The countryside of Sham, then Egypt", src: "Quran 12:100 says Yusuf's family came from the desert country to Egypt.", path: [[35.0, 31.6], [31.3, 30.0]] },
  yusuf: { lon: 31.2, lat: 30.0, place: "Egypt", src: "Quran 12:21 and 12:99 name Egypt." },
  ayyub: { lon: 36.2, lat: 32.8, place: "Possibly Hawran, in Sham", src: "Not told in the Quran; some historians say Hawran in Sham." },
  shuayb: { lon: 35.0, lat: 28.4, place: "Madyan", src: "Quran 7:85 names Madyan." },
  musa: { lon: 33.9, lat: 28.6, place: "Egypt, the sea, and Mount Tur in Sinai", src: "Quran 20:80, 28:29 and 95:2.", path: [[31.2, 30.0], [32.6, 29.9], [33.9, 28.6], [35.0, 28.4]] },
  dhulkifl: { place: "Not told", src: "Where Dhul-Kifl lived is not told in the Quran or authentic hadith." },
  dawud: { lon: 35.23, lat: 31.78, place: "Bayt al-Maqdis (Jerusalem)", src: "What scholars say from the stories of Bani Isra'il." },
  sulayman: { lon: 35.23, lat: 31.78, place: "Bayt al-Maqdis, and as far as Saba' in Yemen", src: "Quran 27:22 names Saba'; that he ruled from Bayt al-Maqdis is from Sahih hadith (Sunan an-Nasa'i 693).", path: [[35.23, 31.78], [45.3, 15.4]] },
  ilyas: { lon: 36.2, lat: 34.0, place: "Possibly Baalbek, in today's Lebanon", src: "Quran 37:125 mentions the idol Ba'l; some scholars link it to Baalbek." },
  alyasa: { place: "Not told", src: "Where al-Yasa' lived is not told in the Quran or authentic hadith." },
  yunus: { lon: 43.15, lat: 36.36, place: "Nineveh, by the river Tigris", src: "Quran 37:147 says he was sent to 100,000 or more; the sirah names his town as Nineveh." },
  zakariyya: { lon: 35.24, lat: 31.77, place: "The mihrab in Bayt al-Maqdis", src: "Quran 3:37-39 tells of the mihrab; scholars place it in Bayt al-Maqdis." },
  isa: { lon: 35.2, lat: 31.7, place: "Palestine", src: "Quran 19:16-22; scholars place it in Palestine." },
  muhammad: { lon: 39.8, lat: 21.4, place: "Makkah, then Madinah", src: "Quran 48:24 names Makkah, 33:13 names Yathrib (Madinah).", path: [[39.8, 21.4], [39.6, 24.47]] },
};

// The order of the prophets is known; most dates are not. We say so.
export const ERAS = [
  { name: "The first ages", ids: ["adam", "idris", "nuh"], note: "Long before written history. No dates are known." },
  { name: "Ancient Arabia", ids: ["hud", "salih"], note: "The people of 'Ad and Thamud, after the Flood (7:69, 7:74)." },
  { name: "The family of Ibrahim", ids: ["ibrahim", "lut", "ismail", "ishaq", "yaqub", "yusuf", "ayyub", "shuayb"], note: "Thousands of years ago. Exact dates are not known." },
  { name: "The Children of Isra'il", ids: ["musa", "dhulkifl", "dawud", "sulayman", "ilyas", "alyasa", "yunus", "zakariyya", "isa"], note: "'Isa was about 2,000 years ago." },
  { name: "The final message", ids: ["muhammad"], note: "Born about 570 CE, the message began in 610 CE." },
];

/* ---------------- Connections web ---------------- */
// Nodes on a 1000 x 1180 board. `who` is a prophet id, or a person who is not
// a prophet (shown in a softer style).
export const WEB_NODES = [
  { id: "adam", x: 500, y: 50 },
  { id: "idris", x: 330, y: 150 },
  { id: "nuh", x: 500, y: 250 },
  { id: "hud", x: 200, y: 360 },
  { id: "salih", x: 320, y: 440 },
  { id: "ibrahim", x: 620, y: 380 },
  { id: "lut", x: 880, y: 380 },
  { id: "ismail", x: 380, y: 560 },
  { id: "ishaq", x: 720, y: 540 },
  { id: "shuayb", x: 900, y: 540 },
  { id: "yaqub", x: 720, y: 660 },
  { id: "yusuf", x: 540, y: 760 },
  { id: "ayyub", x: 900, y: 700 },
  { id: "musa", x: 720, y: 820 },
  { id: "harun", x: 880, y: 860, name: "Harun", ar: "هارون", prophet: true },
  { id: "dawud", x: 560, y: 900 },
  { id: "sulayman", x: 560, y: 1010 },
  { id: "zakariyya", x: 760, y: 960 },
  { id: "maryam", x: 820, y: 1060, name: "Maryam", ar: "مريم", prophet: false },
  { id: "isa", x: 900, y: 1140 },
  { id: "yahya", x: 680, y: 1080, name: "Yahya", ar: "يحيى", prophet: true },
  { id: "muhammad", x: 300, y: 1100 },
];

// kind: family (parent to child), line (descendant, many generations), tie (other bond).
export const WEB_LINKS = [
  { a: "adam", b: "idris", kind: "line", label: "descendant", src: "Historians say Idris came between Adam and Nuh." },
  { a: "idris", b: "nuh", kind: "line", label: "descendant", src: "Historians say Idris was an ancestor of Nuh." },
  { a: "nuh", b: "hud", kind: "line", label: "came after", src: "Quran 7:69: 'Ad were made successors after the people of Nuh." },
  { a: "hud", b: "salih", kind: "line", label: "came after", src: "Quran 7:74: Thamud were made successors after 'Ad." },
  { a: "nuh", b: "ibrahim", kind: "line", label: "on his way", src: "Quran 37:83: among those who followed Nuh's way was Ibrahim." },
  { a: "ibrahim", b: "lut", kind: "tie", label: "believed in him", src: "Quran 29:26: Lut believed in Ibrahim. Historians say he was Ibrahim's nephew." },
  { a: "ibrahim", b: "ismail", kind: "family", label: "son", src: "Quran 14:39: Allah gave Ibrahim Isma'il and Ishaq in old age." },
  { a: "ibrahim", b: "ishaq", kind: "family", label: "son", src: "Quran 14:39 and 11:71." },
  { a: "ishaq", b: "yaqub", kind: "family", label: "son", src: "Quran 11:71: good news of Ishaq, and after Ishaq, Ya'qub." },
  { a: "yaqub", b: "yusuf", kind: "family", label: "son", src: "Quran 12:4-6." },
  { a: "lut", b: "shuayb", kind: "tie", label: "not long after", src: "Quran 11:89: the people of Lut are not far from you." },
  { a: "ibrahim", b: "ayyub", kind: "line", label: "descendant", src: "Quran 6:84 names Ayyub among the guided line of Nuh and Ibrahim." },
  { a: "yaqub", b: "musa", kind: "line", label: "Children of Isra'il", src: "Isra'il is Ya'qub (Quran 3:93); Musa was sent to the Children of Isra'il." },
  { a: "musa", b: "harun", kind: "tie", label: "brothers", src: "Quran 20:29-30: Harun, my brother." },
  { a: "yaqub", b: "dawud", kind: "line", label: "Children of Isra'il", src: "Quran 2:246-251." },
  { a: "dawud", b: "sulayman", kind: "family", label: "son", src: "Quran 27:16 and 38:30." },
  { a: "yaqub", b: "zakariyya", kind: "line", label: "Children of Isra'il", src: "Quran 6:85 names Zakariyya, Yahya and 'Isa in the guided line." },
  { a: "zakariyya", b: "yahya", kind: "family", label: "son", src: "Quran 19:7." },
  { a: "zakariyya", b: "maryam", kind: "tie", label: "her guardian", src: "Quran 3:37." },
  { a: "maryam", b: "isa", kind: "family", label: "son", src: "Quran 19:22-34." },
  { a: "yahya", b: "isa", kind: "tie", label: "cousins", src: "The Prophet ﷺ called them 'the two maternal cousins' (Sahih al-Bukhari 3430)." },
  { a: "ismail", b: "muhammad", kind: "line", label: "descendant", src: "Sahih Muslim 2276: Allah chose Kinanah from the children of Isma'il … and chose me from Banu Hashim." },
];

export const webName = (id) => WEB_NODES.find((n) => n.id === id)?.name || PROPHETS.find((p) => p.id === id)?.name.replace(/ and .*/, "") || id;

/* ---------------- Collectible cards ---------------- */
// Earned by finishing chapter `ch`. The picture is scene `s` of that chapter
// (faceless silhouettes and light only, like every scene).
export const CARDS = [
  { p: "adam", ch: 3, s: 1, kind: "event", title: "The First Breath", text: "The soul entered the clay, and Adam lived.", ref: "Quran 15:29" },
  { p: "adam", ch: 4, s: 0, kind: "event", title: "The Names", text: "Allah taught Adam the names of all things.", ref: "Quran 2:31" },
  { p: "adam", ch: 6, s: 1, kind: "place", title: "The Garden", text: "Adam and Hawwa lived in the Garden, eating freely.", ref: "Quran 2:35" },
  { p: "adam", ch: 7, s: 5, kind: "event", title: "The First Repentance", text: "“Our Lord, we have wronged ourselves.”", ref: "Quran 7:23" },
  { p: "idris", ch: 3, s: 0, kind: "event", title: "A Man of Truth", text: "Idris was a man of truth, and a prophet.", ref: "Quran 19:56" },
  { p: "idris", ch: 6, s: 0, kind: "miracle", title: "Raised High", text: "Allah raised him to a high station.", ref: "Quran 19:57" },
  { p: "idris", ch: 6, s: 3, kind: "place", title: "The Fourth Heaven", text: "On the Night Journey, the Prophet ﷺ met Idris in the fourth heaven.", ref: "Sahih Muslim 162" },
  { p: "nuh", ch: 7, s: 0, kind: "event", title: "The Ark Is Built", text: "Build the ship under Our eyes and Our inspiration.", ref: "Quran 11:37" },
  { p: "nuh", ch: 8, s: 0, kind: "miracle", title: "The Gates of the Sky", text: "The gates of heaven opened with pouring water.", ref: "Quran 54:11" },
  { p: "nuh", ch: 9, s: 1, kind: "place", title: "Mount al-Judi", text: "The Ark came to rest on al-Judi.", ref: "Quran 11:44" },
  { p: "hud", ch: 1, s: 0, kind: "place", title: "Al-Ahqaf", text: "Hud warned his people among the curving sand dunes.", ref: "Quran 46:21" },
  { p: "hud", ch: 1, s: 2, kind: "place", title: "Iram of the Pillars", text: "Its like was never created in the lands.", ref: "Quran 89:7-8" },
  { p: "hud", ch: 7, s: 3, kind: "miracle", title: "Seven Nights of Wind", text: "A furious wind for seven nights and eight days.", ref: "Quran 69:7" },
  { p: "salih", ch: 1, s: 1, kind: "place", title: "Homes in the Rock", text: "They carved homes out of the mountains with skill.", ref: "Quran 26:149" },
  { p: "salih", ch: 4, s: 2, kind: "miracle", title: "The She-Camel of Allah", text: "A clear sign: a share of water for her, and a share for them.", ref: "Quran 26:155" },
  { p: "salih", ch: 8, s: 5, kind: "place", title: "Al-Hijr", text: "The people of al-Hijr denied the messengers.", ref: "Quran 15:80" },
  { p: "ibrahim", ch: 4, s: 3, kind: "event", title: "The Idols Broken", text: "He broke them into pieces, all but the biggest.", ref: "Quran 21:58" },
  { p: "ibrahim", ch: 6, s: 3, kind: "miracle", title: "The Fire Made Cool", text: "“O fire, be coolness and safety upon Ibrahim.”", ref: "Quran 21:69" },
  { p: "ibrahim", ch: 8, s: 4, kind: "miracle", title: "The Four Birds", text: "Call them, and they will come to you in haste.", ref: "Quran 2:260" },
  { p: "lut", ch: 5, s: 3, kind: "event", title: "Guests at the Door", text: "Lut stood to protect his guests.", ref: "Quran 11:78" },
  { p: "lut", ch: 7, s: 1, kind: "event", title: "Before Dawn", text: "Travel with your family in part of the night.", ref: "Quran 11:81" },
  { p: "lut", ch: 8, s: 1, kind: "place", title: "A Sign on the Road", text: "You pass by them in the morning and at night.", ref: "Quran 37:137-138" },
  { p: "ismail", ch: 3, s: 1, kind: "place", title: "Safa and Marwah", text: "Safa and Marwah are among the symbols of Allah.", ref: "Quran 2:158" },
  { p: "ismail", ch: 4, s: 3, kind: "miracle", title: "Zamzam", text: "Water burst from the ground in the dry valley.", ref: "Sahih al-Bukhari 3364" },
  { p: "ismail", ch: 8, s: 2, kind: "place", title: "The Kaaba Raised", text: "Ibrahim and Isma'il raised the foundations of the House.", ref: "Quran 2:127" },
  { p: "ishaq", ch: 3, s: 0, kind: "event", title: "The Honoured Guests", text: "Has the story of Ibrahim's honoured guests reached you?", ref: "Quran 51:24" },
  { p: "ishaq", ch: 4, s: 0, kind: "miracle", title: "Good News in Old Age", text: "Sarah was given the good news of Ishaq.", ref: "Quran 11:71-72" },
  { p: "ishaq", ch: 8, s: 3, kind: "event", title: "A Family of Prophets", text: "We gave him Ishaq and Ya'qub, and guided each.", ref: "Quran 6:84" },
  { p: "yaqub", ch: 3, s: 0, kind: "event", title: "Eleven Stars", text: "Eleven stars, the sun and the moon, bowing.", ref: "Quran 12:4" },
  { p: "yaqub", ch: 4, s: 7, kind: "event", title: "Beautiful Patience", text: "“So patience is most fitting.”", ref: "Quran 12:18" },
  { p: "yaqub", ch: 7, s: 6, kind: "miracle", title: "Sight Returns", text: "The shirt was cast over his face, and he could see.", ref: "Quran 12:96" },
  { p: "yusuf", ch: 2, s: 3, kind: "place", title: "The Well", text: "They put him in the bottom of the well.", ref: "Quran 12:15" },
  { p: "yusuf", ch: 7, s: 0, kind: "event", title: "Seven Fat Cows", text: "The king saw seven fat cows eaten by seven lean.", ref: "Quran 12:43" },
  { p: "yusuf", ch: 8, s: 5, kind: "place", title: "The Storehouses", text: "“Put me over the storehouses of the land.”", ref: "Quran 12:55" },
  { p: "ayyub", ch: 5, s: 0, kind: "event", title: "Harm Has Touched Me", text: "“And You are the Most Merciful of the merciful.”", ref: "Quran 21:83" },
  { p: "ayyub", ch: 6, s: 2, kind: "miracle", title: "The Healing Spring", text: "Strike with your foot: cool water to wash and drink.", ref: "Quran 38:42" },
  { p: "ayyub", ch: 8, s: 2, kind: "event", title: "Keeping the Oath", text: "Take a bundle of grass in your hand and strike with it.", ref: "Quran 38:44" },
  { p: "shuayb", ch: 3, s: 3, kind: "event", title: "The Even Balance", text: "Give full measure, and weigh with a straight balance.", ref: "Quran 26:181-182" },
  { p: "shuayb", ch: 5, s: 5, kind: "event", title: "Best of Judges", text: "“Our Lord, judge between us and our people with the truth.”", ref: "Quran 7:89" },
  { p: "shuayb", ch: 7, s: 2, kind: "miracle", title: "The Day of the Shadow", text: "The punishment of the Day of the Shadow seized them.", ref: "Quran 26:189" },
  { p: "musa", ch: 2, s: 3, kind: "event", title: "The Basket on the Nile", text: "The river carried him to the palace of his enemy.", ref: "Quran 28:8" },
  { p: "musa", ch: 5, s: 1, kind: "place", title: "The Valley of Tuwa", text: "Take off your sandals: you are in the sacred valley.", ref: "Quran 20:12" },
  { p: "musa", ch: 7, s: 5, kind: "miracle", title: "The Staff", text: "It swallowed up everything they had faked.", ref: "Quran 7:117" },
  { p: "musa", ch: 9, s: 4, kind: "miracle", title: "The Sea Split", text: "Each side like a huge mountain.", ref: "Quran 26:63" },
  { p: "musa", ch: 10, s: 2, kind: "miracle", title: "Twelve Springs", text: "Each tribe knew its own place to drink.", ref: "Quran 2:60" },
  { p: "musa", ch: 12, s: 3, kind: "place", title: "Where the Two Seas Meet", text: "A servant given knowledge from Allah Himself.", ref: "Quran 18:65" },
  { p: "dhulkifl", ch: 1, s: 0, kind: "event", title: "Among the Patient", text: "Isma'il, Idris and Dhul-Kifl: each was among the patient.", ref: "Quran 21:85" },
  { p: "dhulkifl", ch: 5, s: 0, kind: "event", title: "True Strength", text: "The strong one controls himself when angry.", ref: "Sahih al-Bukhari 6114" },
  { p: "dawud", ch: 2, s: 3, kind: "miracle", title: "The Ark Returns", text: "Carried by the angels, with calm from your Lord.", ref: "Quran 2:248" },
  { p: "dawud", ch: 3, s: 0, kind: "place", title: "The River", text: "Whoever drinks from it is not with me, except a handful.", ref: "Quran 2:249" },
  { p: "dawud", ch: 5, s: 3, kind: "event", title: "Dawud and Jalut", text: "And Dawud killed Jalut.", ref: "Quran 2:251" },
  { p: "dawud", ch: 7, s: 1, kind: "miracle", title: "The Mountains Praised", text: "O mountains, repeat praise with him, and you birds.", ref: "Quran 34:10" },
  { p: "sulayman", ch: 3, s: 1, kind: "miracle", title: "The Wind", text: "A month's journey by morning, and a month by evening.", ref: "Quran 34:12" },
  { p: "sulayman", ch: 5, s: 2, kind: "place", title: "The Valley of the Ants", text: "Ants, get into your homes!", ref: "Quran 27:18" },
  { p: "sulayman", ch: 6, s: 2, kind: "event", title: "The Hoopoe", text: "I have come from Saba' with certain news.", ref: "Quran 27:22" },
  { p: "sulayman", ch: 9, s: 2, kind: "place", title: "The Palace of Glass", text: "A palace floored smooth with glass.", ref: "Quran 27:44" },
  { p: "ilyas", ch: 2, s: 2, kind: "event", title: "The Best of Creators", text: "Do you call on Ba'l, and leave the Best of creators?", ref: "Quran 37:125" },
  { p: "ilyas", ch: 4, s: 1, kind: "event", title: "Peace upon Ilyas", text: "Peace be upon Il-Yasin.", ref: "Quran 37:130" },
  { p: "alyasa", ch: 1, s: 2, kind: "event", title: "Among the Best", text: "Isma'il, al-Yasa' and Dhul-Kifl: each among the best.", ref: "Quran 38:48" },
  { p: "yunus", ch: 3, s: 2, kind: "event", title: "The Storm", text: "He ran to the laden ship, and drew lots.", ref: "Quran 37:140-141" },
  { p: "yunus", ch: 5, s: 0, kind: "miracle", title: "The Du'a in the Dark", text: "There is no god but You. Glory be to You.", ref: "Quran 21:87" },
  { p: "yunus", ch: 6, s: 4, kind: "place", title: "The Gourd Plant", text: "We made a gourd plant grow over him.", ref: "Quran 37:146" },
  { p: "yunus", ch: 7, s: 2, kind: "place", title: "Nineveh Believed", text: "Except the people of Yunus: when they believed…", ref: "Quran 10:98" },
  { p: "zakariyya", ch: 2, s: 1, kind: "miracle", title: "Fruit in the Mihrab", text: "Maryam, where did you get this? It's from Allah.", ref: "Quran 3:37" },
  { p: "zakariyya", ch: 4, s: 1, kind: "miracle", title: "A Boy Named Yahya", text: "A name given to no one before him.", ref: "Quran 19:7" },
  { p: "isa", ch: 2, s: 4, kind: "miracle", title: "The Palm Tree", text: "Shake the trunk: fresh, ripe dates will fall.", ref: "Quran 19:25" },
  { p: "isa", ch: 3, s: 3, kind: "miracle", title: "The Baby Who Spoke", text: "I am the servant of Allah.", ref: "Quran 19:30" },
  { p: "isa", ch: 5, s: 1, kind: "miracle", title: "The Clay Bird", text: "It becomes a bird, by Allah's permission.", ref: "Quran 3:49" },
  { p: "isa", ch: 8, s: 4, kind: "event", title: "Raised Up", text: "Rather, Allah raised him up to Himself.", ref: "Quran 4:158" },
  { p: "muhammad", ch: 3, s: 3, kind: "miracle", title: "Read!", text: "Read, in the name of your Lord who created.", ref: "Quran 96:1" },
  { p: "muhammad", ch: 6, s: 5, kind: "event", title: "Mercy at Ta'if", text: "I hope Allah will bring from their children people who worship Him alone.", ref: "Sahih al-Bukhari 3231" },
  { p: "muhammad", ch: 7, s: 0, kind: "miracle", title: "The Night Journey", text: "From al-Masjid al-Haram to al-Masjid al-Aqsa.", ref: "Quran 17:1" },
  { p: "muhammad", ch: 8, s: 6, kind: "place", title: "The Cave of Thawr", text: "Don't be sad, Allah is with us.", ref: "Quran 9:40" },
  { p: "muhammad", ch: 9, s: 2, kind: "place", title: "The Prophet's Masjid", text: "Palm trunks, stone walls, and the companions carrying stones.", ref: "Sahih al-Bukhari 428" },
  { p: "muhammad", ch: 11, s: 4, kind: "event", title: "Truth Has Come", text: "Truth has come, and falsehood has vanished.", ref: "Quran 17:81" },
].map((c, i) => ({ ...c, id: `${c.p}-${c.ch}-${c.s}`, no: i + 1 }));

export const cardArt = (c) => STORIES[c.p]?.chapters.find((x) => x.n === c.ch)?.scenes[c.s]?.art || "cosmos";
export const hasCard = (progress, c) => !!progress?.[c.p]?.[c.ch];

/* ---------------- Story XP and ranks ---------------- */
export const BOSS_XP = 30;
export const RANKS = [
  { name: "Seeker", ar: "طالب", min: 0, note: "You have set out on the journey." },
  { name: "Scholar", ar: "عالم", min: 600, note: "You know the stories well." },
  { name: "Storyteller", ar: "راوي", min: 1800, note: "You can tell the stories to others." },
];
export function storyXp(progress, badges = []) {
  let xp = 0;
  for (const s of Object.values(STORIES)) {
    const done = s.chapters.filter((c) => progress?.[s.id]?.[c.n]).length;
    xp += done * CHAPTER_XP + (done === s.chapters.length ? STORY_XP : 0);
  }
  return xp + badges.length * BOSS_XP;
}
export function rankFor(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i += 1;
  const next = RANKS[i + 1];
  return { ...RANKS[i], i, next, pct: next ? Math.round(((xp - RANKS[i].min) / (next.min - RANKS[i].min)) * 100) : 100 };
}

/* ---------------- Where in the Quran ---------------- */
// The ayat of a chapter, joined into ranges: [{ surah, from, to }].
export function quranRanges(chapter) {
  const keys = [...new Set(chapter.scenes.flatMap((s) => s.ayat || []))]
    .map((k) => k.split(":").map(Number))
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const out = [];
  for (const [s, a] of keys) {
    const last = out[out.length - 1];
    if (last && last.surah === s && a === last.to + 1) last.to = a;
    else if (!(last && last.surah === s && a <= last.to)) out.push({ surah: s, from: a, to: a });
  }
  return out;
}
export const rangeKeys = (r) => Array.from({ length: r.to - r.from + 1 }, (_, i) => `${r.surah}:${r.from + i}`);
