/// name: Chaos Saga - Kimberly
/// desc: Complete the Kimberly chapter of the Chaos Saga.

const LAST = 710;

if (!bot.quest(LAST).done()) {
  bot.questPlan(648, {
    "4989": [{ farm: { item: 4989, monster: "Grateful Undead", map: "stairway", source: "temp" } }],
    "4990": [{ farm: { item: 4990, monster: "Rock Lobster", map: "stairway", source: "temp" } }],
  });
  bot.questPlan(649, {
    "4991": [{ farm: { item: 4991, monster: "Rock Lobster", map: "stairway", source: "temp" } }],
  });
  bot.questPlan(650, {
    "4992": [{ farm: { item: 4992, monster: "Grateful Undead", map: "stairway", source: "temp" } }],
  });
  bot.questPlan(651, {
    "4993": [{ farm: { item: 4993, monster: "Elwood Bruise", map: "stairway", source: "temp" } }],
    "4994": [{ farm: { item: 4994, monster: "Jake Bruise", map: "stairway", source: "temp" } }],
  });
  bot.questPlan(658, {
    "5042": [{ farm: { item: 5042, monster: "Stinger", map: "beehive", source: "temp" } }],
  });
  bot.questPlan(659, {
    "5043": [{ farm: { item: 5043, monster: "Killer Queen Bee", map: "beehive", source: "temp" } }],
  });
  bot.questPlan(660, {
    "24447": [{ farm: { item: 24447, monster: "*", map: "beehive", source: "temp" } }],
  });
  bot.travel("beehive");
  bot.questPlan(661, {});
  bot.questPlan(675, {
    "5121": [{ farm: { item: 5121, monster: "Mozard", map: "orchestra", source: "temp" } }],
  });
  bot.questPlan(676, {
    "5122": [{ farm: { item: 5122, monster: "Pachelbel's Cannon", map: "orchestra", source: "temp" } }],
  });
  bot.questPlan(677, {
    "5123": [{ farm: { item: 5123, monster: "Mozard", map: "orchestra", source: "temp" } }],
  });
  bot.questPlan(678, {
    "5124": [{ farm: { item: 5124, monster: "Faust", map: "orchestra", source: "temp" } }],
  });
  bot.questPlan(4827, {
    "33568": [{ farm: { item: 33568, monster: "Rock Lobster", map: "stairway", source: "temp" } }],
    "33569": [{ farm: { item: 33569, monster: "Grateful Undead", map: "stairway", source: "temp" } }],
  });
  bot.questPlan(707, {});
  bot.questPlan(709, {
    "60664": [{ farm: { item: 60664, monster: "Pony Gary Yellow", map: "palooza", source: "temp" } }],
  });
  bot.questPlan(710, {
    "35168": [{ farm: { item: 35168, monster: "Kimberly", map: "palooza", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Kimberly complete");
} else {
  bot.notify("Chaos Saga - Kimberly already complete");
}
