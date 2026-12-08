// Small daily sunnahs, each with the hadith (or ayah) it comes from.
export const AREAS = [
  {
    id: "mornings", label: "Mornings", emoji: "🌅",
    items: [
      { id: "miswak", text: "Use the miswak (or brush your teeth) when you wake up", source: "Bukhari 245" },
      { id: "fajr2", text: "Pray the two sunnah rak'ahs before Fajr", source: "Muslim 725" },
      { id: "morning-adhkar", text: "Say the morning adhkar", source: "Ticks itself when you finish them in the Duas tab", to: "/duas/morning" },
      { id: "duha", text: "Pray Duha in the late morning", source: "Muslim 720" },
    ],
  },
  {
    id: "eating", label: "Eating", emoji: "🍽️",
    items: [
      { id: "bismillah-eat", text: "Say Bismillah before eating", source: "Bukhari 5376" },
      { id: "right-hand", text: "Eat and drink with your right hand", source: "Bukhari 5376" },
      { id: "in-front", text: "Eat from what is in front of you", source: "Bukhari 5376" },
      { id: "hamd-eat", text: "Say Alhamdulillah after eating and drinking", source: "Muslim 2734" },
    ],
  },
  {
    id: "manners", label: "Manners", emoji: "🤝",
    items: [
      { id: "salam", text: "Spread salam to people you know and don't know", source: "Bukhari 12" },
      { id: "smile", text: "Smile at your brother or sister (it is charity)", source: "Tirmidhi 1956" },
      { id: "sneeze", text: "Reply “Yarhamuk Allah” when someone says Alhamdulillah after sneezing", source: "Bukhari 6224" },
      { id: "harm", text: "Remove something harmful from the path", source: "Muslim 35" },
    ],
  },
  {
    id: "wellness", label: "Wellness", emoji: "🌿",
    items: [
      { id: "sit-drink", text: "Drink while sitting", source: "Muslim 2024" },
      { id: "three-breaths", text: "Drink in three breaths", source: "Muslim 2028" },
      { id: "third", text: "Leave a third of your stomach for food, a third for drink, a third for air", source: "Tirmidhi 2380" },
    ],
  },
  {
    id: "family", label: "Family", emoji: "🏡",
    items: [
      { id: "help-home", text: "Help out with the housework", source: "Bukhari 676" },
      { id: "parents", text: "Speak to your parents gently and kindly", source: "Quran 17:23" },
      { id: "visit-sick", text: "Visit someone who is ill", source: "Muslim 2568" },
    ],
  },
  {
    id: "sleep", label: "Sleep", emoji: "🌙",
    items: [
      { id: "wudu-sleep", text: "Make wudu before going to bed", source: "Bukhari 247" },
      { id: "right-side", text: "Lie down on your right side", source: "Bukhari 247" },
      { id: "dust-bed", text: "Dust off your bed before lying down", source: "Bukhari 6320" },
      { id: "quls-sleep", text: "Recite the three Quls into your hands and wipe over your body", source: "Bukhari 5017" },
    ],
  },
];

export const ALL_SUNNAH_IDS = AREAS.flatMap((a) => a.items.map((i) => i.id));
