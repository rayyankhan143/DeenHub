// The journey through the stories of the prophets, in order (following the
// order of Ibn Kathir's Qasas al-Anbiya). Each one unlocks after the one
// before it. Only stories with `live: true` are built so far.
// TESTING SWITCH: true opens every built prophet and chapter, so the owner can
// test them all. Set back to false to lock them in order again (also used by
// the server in worker/stories.js).
export const UNLOCK_ALL = false; // admins always get everything (Stories.jsx, worker/stories.js)

export const PROPHETS = [
  { id: "adam", name: "Adam", ar: "آدم", live: true, tagline: "The first human, and the first prophet" },
  { id: "idris", name: "Idris", ar: "إدريس", live: true, tagline: "A man of truth, raised to a high station" },
  { id: "nuh", name: "Nuh", ar: "نوح", live: true, tagline: "Patience through 950 years, and the Ark" },
  { id: "hud", name: "Hud", ar: "هود", live: true, tagline: "The people of 'Ad and their towering pride" },
  { id: "salih", name: "Salih", ar: "صالح", live: true, tagline: "Thamud and the she-camel of Allah" },
  { id: "ibrahim", name: "Ibrahim", ar: "إبراهيم", live: true, tagline: "The friend of Allah, and the fire made cool" },
  { id: "lut", name: "Lut", ar: "لوط", live: true, tagline: "Standing alone for what is right" },
  { id: "ismail", name: "Isma'il", ar: "إسماعيل", live: true, tagline: "Zamzam, the Kaaba and true submission" },
  { id: "ishaq", name: "Ishaq", ar: "إسحاق", live: true, tagline: "Good news to Ibrahim and Sarah" },
  { id: "yaqub", name: "Ya'qub", ar: "يعقوب", live: true, tagline: "Beautiful patience" },
  { id: "yusuf", name: "Yusuf", ar: "يوسف", live: true, tagline: "The best of stories" },
  { id: "ayyub", name: "Ayyub", ar: "أيوب", live: true, tagline: "The patience of Ayyub" },
  { id: "shuayb", name: "Shu'ayb", ar: "شعيب", live: true, tagline: "Honest weights and fair trade" },
  { id: "musa", name: "Musa and Harun", ar: "موسى وهارون", live: true, tagline: "Pharaoh, the sea and the Torah" },
  { id: "dhulkifl", name: "Dhul-Kifl", ar: "ذو الكفل", live: true, tagline: "Among the patient" },
  { id: "dawud", name: "Dawud", ar: "داود", live: true, tagline: "Goliath, the Zabur and the mountains that praised" },
  { id: "sulayman", name: "Sulayman", ar: "سليمان", live: true, tagline: "A kingdom like no other" },
  { id: "ilyas", name: "Ilyas", ar: "إلياس", live: true, tagline: "Calling his people back to Allah" },
  { id: "alyasa", name: "Al-Yasa'", ar: "اليسع", live: true, tagline: "Among the best" },
  { id: "yunus", name: "Yunus", ar: "يونس", live: true, tagline: "The du'a from the belly of the whale" },
  { id: "zakariyya", name: "Zakariyya and Yahya", ar: "زكريا ويحيى", live: true, tagline: "A du'a answered in old age" },
  { id: "isa", name: "'Isa", ar: "عيسى", live: true, tagline: "The son of Maryam, and the miracles" },
  { id: "muhammad", name: "Muhammad ﷺ", ar: "محمد ﷺ", live: true, tagline: "The final messenger, a mercy to the worlds" },
];

export const findProphet = (id) => PROPHETS.find((p) => p.id === id);
export const honorific = (p) => (p.id === "muhammad" ? "" : "عليه السلام");
