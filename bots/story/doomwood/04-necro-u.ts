/// name: Necro U
/// desc: Complete the Necro U chapter, the fourth part of the Doomwood saga.

const NECROU = "necrou";
const LAST = 1170;

if (!bot.quest(LAST).done()) {

  bot.questPlan(1112, {
    "8385": [{ farm: { item: 8385, monster: "Ghoul", map: NECROU, source: "temp", pickup: 8385 } }],
  });

  bot.questPlan(1113, {
    "8386": [{ gather: { id: 450, map: NECROU } }],
  });

  bot.questPlan(1114, {
    "8387": [{ farm: { item: 8387, monster: "Ghoul", map: NECROU, source: "temp", pickup: 8387 } }],
    "8388": [{ farm: { item: 8388, monster: "Doomwood Soldier", map: NECROU, source: "temp", pickup: 8388 } }],
    "8389": [{ farm: { item: 8389, monster: "Doomwood Soldier", map: NECROU, source: "temp", pickup: 8389 } }],
  });

  bot.questPlan(1115, {
    "8390": [{ gather: { id: 449, map: NECROU } }],
  });

  bot.questPlan(
    1116,
    {
      "8392": [{ farm: { item: 8392, monster: "Doomwood Soldier", map: NECROU, source: "temp", pickup: 8392 } }],
      "8391": [{ farm: { item: 8391, monster: "Doomwood Soldier", map: NECROU, source: "temp", pickup: 8391 } }],
    },
    { choice: 0 }
  );

  bot.questPlan(1117, {
    "8394": [{ gather: { id: 451, map: NECROU } }],
    "8395": [{ farm: { item: 8395, monster: "Doomwood Treeant", map: NECROU, source: "temp", pickup: 8395 } }],
  });

  bot.questPlan(1118, {
    "8396": [{ gather: { id: 452, map: NECROU } }],
    "8397": [{ farm: { item: 8397, monster: "Slimeskull", map: NECROU, source: "temp", pickup: 8397 } }],
  });

  bot.questPlan(1119, {
    "8398": [{ gather: { id: 453, map: NECROU } }],
  });

  bot.questPlan(
    1120,
    {
      "8399": [{ farm: { item: 8399, monster: "Doomwood Soldier", map: NECROU, source: "temp", pickup: 8399 } }],
    },
    { choice: 0 }
  );

  bot.questPlan(
    1121,
    {
      "8400": [{ gather: { id: 455, map: NECROU } }],
      "8401": [{ gather: { id: 454, map: NECROU } }],
      "8402": [{ farm: { item: 8402, monster: "Shelleton", map: NECROU, source: "temp", pickup: 8402 } }],
    },
    { choice: 0 }
  );

  bot.questPlan(1154, {});

  bot.questPlan(1170, {});

  bot.notify("Necro U complete");
}
