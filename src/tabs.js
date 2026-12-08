import { LanternIcon, BellIcon, CoinIcon, CrescentIcon, KhatmIcon, StarIcon, CalendarIcon, CompassIcon, MosqueIcon, CapIcon, PeopleIcon, TrophyIcon, BuddyIcon, DuasIcon, HadithIcon, HomeIcon, QuranIcon, SunnahIcon } from "./components/Icons.jsx";

// The five pillars of the app. "piece" is the build step each one arrives in.
export const PILLARS = [
  {
    path: "/quran",
    label: "Quran",
    arabic: "القرآن الكريم",
    icon: QuranIcon,
    piece: 2,
    live: true, // built: src/quran/
    blurb: "Read and listen to all 114 Surahs with translation.",
    coming: [
      "All 114 Surahs and 30 Juz, with instant search",
      "Clean reading view with font size and translation controls",
      "Audio by Mishary Rashid Alafasy and others, highlighting each ayah as it plays",
    ],
  },
  {
    path: "/hadith",
    label: "Hadith",
    arabic: "الحديث الشريف",
    icon: HadithIcon,
    piece: 3,
    live: true,
    blurb: "The six major collections, with a clear grade on every hadith.",
    coming: [
      "Sahih al-Bukhari, Sahih Muslim, Abu Dawud, Tirmidhi, Nasa'i and Ibn Majah",
      "Browse each book chapter by chapter",
      "A clear Sahih, Hasan or Da'if badge on every single hadith",
    ],
  },
  {
    path: "/duas",
    label: "Duas",
    arabic: "الأذكار والأدعية",
    icon: DuasIcon,
    piece: 4,
    live: true,
    blurb: "Morning and evening adhkar with a tap counter.",
    coming: [
      "Morning, evening and after-salah adhkar from Hisn al-Muslim",
      "Arabic, transliteration, meaning and virtue for each one",
      "A big tap counter with a gentle vibration on every count",
    ],
  },
  {
    path: "/sunnah",
    label: "Sunnah",
    arabic: "السنة النبوية",
    icon: SunnahIcon,
    piece: 4,
    live: true,
    blurb: "Small daily habits from the life of the Prophet ﷺ.",
    coming: [
      "Six areas: manners, sleep, eating, mornings, wellness and family",
      "Each sunnah turned into simple steps you can tick off",
      "Your ticks count towards today's progress",
    ],
  },
  {
    path: "/buddy",
    label: "QuranBuddy",
    arabic: "المساعد",
    icon: BuddyIcon,
    piece: 5,
    blurb: "A careful search helper that only quotes the app's own texts.",
    coming: [
      "Ask a question and get matching ayat, hadith and duas with their sources",
      "It never gives its own opinion or rulings",
      "A safety reminder is always shown: for real questions, ask a qualified scholar",
    ],
  },
];

export const HOME = { path: "/home", label: "Home", icon: HomeIcon };
export const ARENA = { path: "/arena", label: "Arena", icon: TrophyIcon };
export const ACADEMY = { path: "/academy", label: "Academy", icon: CapIcon };
export const STORIES = { path: "/stories", label: "Stories", arabic: "قصص الأنبياء", icon: LanternIcon };
export const COMMUNITY = { path: "/community", label: "Community", icon: PeopleIcon };

// Everyday tools (parts 5 to 10 of the redesign).
export const TOOLS = [
  { path: "/calendar", label: "Hijri calendar", short: "Calendar", arabic: "التقويم", icon: CalendarIcon },
  { path: "/qibla", label: "Qibla", arabic: "القبلة", icon: CompassIcon },
  { path: "/mosques", label: "Mosques near me", short: "Mosques", arabic: "المساجد", icon: MosqueIcon },
  { path: "/reminders", label: "Prayer alerts", short: "Alerts", arabic: "الأذان", icon: BellIcon },
  { path: "/ramadan", label: "Ramadan", arabic: "رمضان", icon: CrescentIcon },
  { path: "/khatm", label: "Khatm planner", short: "Khatm", arabic: "ختم القرآن", icon: KhatmIcon },
  { path: "/zakat", label: "Zakat calculator", short: "Zakat", arabic: "الزكاة", icon: CoinIcon },
  { path: "/names", label: "99 Names", arabic: "الأسماء الحسنى", icon: StarIcon },
];
