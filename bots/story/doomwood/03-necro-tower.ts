/// name: Necro Tower
/// desc: Complete the Necro Tower chapter, the third part of the Doomwood saga.

const NECROTOWER = "necrotower";
const DOOMWOOD = "doomwood";
const LAST = 1101;

if (!bot.quest(LAST).done()) {

  bot.questPlan(1087, {
    "8005": [{ farm: { item: 8005, monster: "Doomwood Treeant", cell: "r2", map: NECROTOWER, source: "temp", pickup: 8005 } }],
    "8006": [{ farm: { item: 8006, monster: "Slimeskull", cell: "r2", map: NECROTOWER, source: "temp", pickup: 8006 } }],
  });

  bot.questPlan(1088, {
    "8008": [{ farm: { item: 8008, monster: "Doomwood Soldier", map: DOOMWOOD, source: "temp", pickup: 8008 } }],
    "8007": [{ farm: { item: 8007, monster: "Doomwood Soldier", map: DOOMWOOD, source: "temp", pickup: 8007 } }],
  });

  bot.questPlan(1090, {
    "8009": [{ farm: { item: 8009, monster: "*", id: 4, map: NECROTOWER, source: "temp", pickup: 8009 } }],
  });

  bot.questPlan(1091, {
    "8013": [{ gather: { id: 438, map: NECROTOWER } }],
  });

  bot.travel(NECROTOWER);
  for (let floor = 1092; floor <= 1101; floor += 1) {
    bot.questPlan(floor, {});
  }

  bot.notify("Necro Tower complete");
}
