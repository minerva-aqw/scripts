/// name: Doomwood Forest
/// desc: Complete the Doomwood Forest chapter, the first part of the Doomwood saga.

const DOOMWOOD = "doomwood";
const KEEP = "doomundead";
const LAST = 1089;

if (!bot.quest(LAST).done()) {

  bot.questPlan(1080, {});

  bot.questPlan(1064, {
    "7676": [{ farm: { item: 7676, monster: "Doomwood Ectomancer", map: DOOMWOOD, source: "temp", pickup: 7676 } }],
    "7677": [{ farm: { item: 7677, monster: "Doomwood Bonemuncher", map: DOOMWOOD, source: "temp", pickup: 7677 } }],
    "7678": [{ farm: { item: 7678, monster: "Doomwood Soldier", cell: "r8", map: DOOMWOOD, source: "temp", pickup: 7678 } }],
  });

  bot.questPlan(1065, {
    "7679": [{ gather: { id: 423, map: DOOMWOOD } }],
  });

  bot.questPlan(1066, {
    "7734": [{ farm: { item: 7734, monster: "*", cell: "r6", map: DOOMWOOD, source: "temp", pickup: 7734 } }],
  });

  bot.questPlan(1067, {
    "7680": [{ gather: { id: 422, map: DOOMWOOD } }],
  });

  bot.questPlan(1068, {
    "7681": [{ farm: { item: 7681, monster: "Undead Paladin", map: DOOMWOOD, source: "temp", pickup: 7681 } }],
  });

  bot.questPlan(1069, {
    "7682": [{ farm: { item: 7682, monster: "Doomwood Bonemuncher", map: DOOMWOOD, source: "temp", pickup: 7682 } }],
    "7683": [{ farm: { item: 7683, monster: "Doomwood Ectomancer", map: DOOMWOOD, source: "temp", pickup: 7683 } }],
    "7684": [{ farm: { item: 7684, monster: "Doomwood Bonemuncher", map: DOOMWOOD, source: "temp", pickup: 7684 } }],
    "7685": [{ farm: { item: 7685, monster: "Doomwood Soldier", map: DOOMWOOD, source: "temp", pickup: 7685 } }],
  });

  bot.questPlan(1070, {
    "7686": [{ gather: { id: 427, map: KEEP } }],
    "32875": [{ farm: { item: 32875, monster: "*", cell: "r3", map: KEEP, source: "temp", pickup: 32875 } }],
  });

  bot.questPlan(1089, {});

  bot.notify("Doomwood Forest complete");
}
