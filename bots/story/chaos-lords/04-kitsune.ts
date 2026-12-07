/// name: Chaos Saga - Kitsune
/// desc: Complete the Kitsune chapter of the Chaos Saga.

const LAST = 488;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(380).done()) bot.questPlan(380, {
    "44425": [{ gather: { id: 64, map: "yokaiboat" } }],
    "44426": [{ farm: { item: 44426, monster: "Kappa Ninja", map: "yokaiboat", source: "temp" } }],
  });
  if (!bot.quest(381).done()) bot.questPlan(381, {
    "1993": [{ farm: { item: 1993, monster: "*", map: "yokaiboat", cell: "r4", source: "temp" } }],
  });
  if (!bot.quest(382).done()) bot.questPlan(382, {
    "2008": [{ farm: { item: 2008, monster: "Ryoku", map: "dragonkoi", source: "temp" } }],
  });
  if (!bot.quest(402).done()) bot.questPlan(402, {
    "2222": [{ farm: { item: 2222, monster: "Ninja Nopperabo", map: "hachiko", source: "temp" } }],
    "2223": [{ farm: { item: 2223, monster: "Samurai Nopperabo", map: "hachiko", source: "temp" } }],
  });
  if (!bot.quest(403).done()) bot.questPlan(403, {
    "2224": [{ farm: { item: 2224, monster: "Samurai Nopperabo", map: "hachiko", source: "temp" } }],
  });
  if (!bot.quest(405).done()) bot.questPlan(405, {
    "2225": [{ farm: { item: 2225, monster: "Samurai Nopperabo", map: "hachiko", source: "temp" } }],
    "2226": [{ farm: { item: 2226, monster: "Ninja Nopperabo", map: "hachiko", source: "temp" } }],
    "2227": [{ farm: { item: 2227, monster: "Samurai Nopperabo", map: "hachiko", source: "temp" } }],
    "2228": [{ farm: { item: 2228, monster: "Ninja Nopperabo", map: "hachiko", source: "temp" } }],
  });
  if (!bot.quest(406).done()) bot.questPlan(406, {
    "2237": [{ farm: { item: 2237, monster: "Dai Tengu", map: "hachiko", source: "temp" } }],
  });
  if (!bot.quest(466).done()) bot.questPlan(466, {
    "2657": [{ gather: { id: 90, map: "bamboo" } }],
  });
  if (!bot.quest(467).done()) bot.questPlan(467, {
    "2658": [{ farm: { item: 2658, monster: "Tanuki", map: "bamboo", source: "temp" } }],
    "2659": [{ farm: { item: 2659, monster: "Tanuki", map: "bamboo", source: "temp" } }],
  });
  if (!bot.quest(468).done()) bot.questPlan(468, {
    "2660": [{ farm: { item: 2660, monster: "SoulTaker", map: "bamboo", source: "temp" } }],
  });
  if (!bot.quest(469).done()) bot.questPlan(469, {
    "2661": [{ gather: { id: 91, map: "junkyard" } }],
  });
  if (!bot.quest(470).done()) bot.questPlan(470, {
    "2665": [{ farm: { item: 2665, monster: "Wild Biwa-Bokuboku", map: "junkyard", source: "temp" } }],
    "2666": [{ farm: { item: 2666, monster: "Wild Koto-Furunushi", map: "junkyard", source: "temp" } }],
    "2667": [{ farm: { item: 2667, monster: "Wild Bakezouri", map: "junkyard", source: "temp" } }],
    "2662": [{ farm: { item: 2662, monster: "Wild Kara-Kasa", map: "junkyard", source: "temp" } }],
    "2663": [{ farm: { item: 2663, monster: "Wild Bura-Bura", map: "junkyard", source: "temp" } }],
  });
  if (!bot.quest(471).done()) bot.questPlan(471, {
    "2668": [{ farm: { item: 2668, monster: "Onibaba", map: "junkyard", source: "temp" } }],
  });
  if (!bot.quest(473).done()) bot.questPlan(473, {
    "2689": [{ farm: { item: 2689, monster: "Funa-yurei", map: "yokairiver", source: "temp" } }],
    "2691": [{ farm: { item: 2691, monster: "Funa-yurei", map: "yokairiver", source: "temp" } }],
    "2692": [{ farm: { item: 2692, monster: "Funa-yurei", map: "yokairiver", source: "temp" } }],
  });
  if (!bot.quest(474).done()) bot.questPlan(474, {
    "2696": [
      { kill: { monster: "Kappa Ninja", map: "yokairiver", cell: "r4", count: 10 } },
      { gather: { id: 92, map: "yokairiver" } },
    ],
  });
  if (!bot.quest(476).done()) bot.questPlan(476, {
    "2697": [{ farm: { item: 2697, monster: "Nure Onna", map: "yokairiver", source: "temp" } }],
  });
  if (!bot.quest(477).done()) bot.questPlan(477, {
    "2699": [{ farm: { item: 2699, monster: "Skello Kitty", map: "yokaigrave", source: "temp" } }],
  });
  if (!bot.quest(478).done()) bot.questPlan(478, {
    "2700": [{ farm: { item: 2700, monster: "Ninja Nopperabo", map: "yokaigrave", source: "temp" } }],
    "2701": [{ farm: { item: 2701, monster: "Samurai Nopperabo", map: "yokaigrave", source: "temp" } }],
  });
  if (!bot.quest(479).done()) bot.questPlan(479, {
    "2702": [{ farm: { item: 2702, monster: "Neko Mata", map: "yokaigrave", source: "temp" } }],
  });
  if (!bot.quest(481).done()) bot.questPlan(481, {
    "2716": [{ farm: { item: 2716, monster: "O-dokuro", map: "odokuro", source: "temp" } }],
  });
  if (!bot.quest(484).done()) bot.questPlan(484, {
    "2723": [{ farm: { item: 2723, monster: "O-Dokuro's Head", map: "yokaiwar", source: "temp" } }],
  });
  if (!bot.quest(488).done()) bot.questPlan(488, {
    "2770": [{ farm: { item: 2770, monster: "kitsune", map: "kitsune", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Kitsune complete");
} else {
  bot.notify("Chaos Saga - Kitsune already complete");
}
