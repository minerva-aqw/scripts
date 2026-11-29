/// name: Chopping Maul
/// desc: Complete the Chopping Maul chapter, the second part of the Doomwood saga.

const MAUL = "maul";
const LAST = 1085;

if (!bot.quest(LAST).done()) {

  bot.questPlan(1081, {
    "7737": [{ gather: { id: 435, map: MAUL } }],
  });

  bot.questPlan(1082, {
    "7773": [{ gather: { id: 434, map: MAUL } }],
  });

  bot.questPlan(1083, {
    "7940": [{ farm: { item: 7940, monster: "Personal Chopper", map: MAUL, source: "temp", pickup: 7940 } }],
    "7915": [{ farm: { item: 7915, monster: "Slimeskull", map: MAUL, source: "temp", pickup: 7915 } }],
  });

  bot.questPlan(1084, {
    "7916": [{ farm: { item: 7916, monster: "*", cell: "r2", map: MAUL, source: "temp", pickup: 7916 } }],
    "7935": [{ gather: { id: 436, map: MAUL } }],
  });

  bot.questPlan(1085, {
    "7917": [{ farm: { item: 7917, monster: "Creature Creation", map: MAUL, source: "temp", pickup: 7917 } }],
  });

  bot.notify("Chopping Maul complete");
}
