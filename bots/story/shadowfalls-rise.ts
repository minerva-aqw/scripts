/// name: Shadowfall's Rise
/// desc: Complete the Shadowfall's Rise chapter, from Noxus Tower to Luma Fortress.

const NOXUS = "noxustower";
const WAR = "lightguardwar";
const LUMA = "lumafortress";

const SLOT = 283;
const LAST = 30;

function runQuest(value: number, quest: number, handlers: QuestPlanHandlers, opts?: QuestPlanOpts): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers, opts);
}

function drop(item: number, monster: string, map: string): QuestPlanHandlers {
  const key = String(item);
  const handlers: QuestPlanHandlers = {};
  handlers[key] = [{ farm: { item, monster, map, source: "temp", pickup: item } }];
  return handlers;
}

if ((bot.questValue(SLOT) as number) >= LAST) {
  bot.notify("Shadowfall's Rise already complete");
} else {
  runQuest(1, 6539, drop(45261, "Slimeskull", NOXUS));
  runQuest(2, 6540, drop(45262, "Doomwood Treeant", NOXUS));
  runQuest(3, 6541, drop(45263, "Sanguine Souleater", NOXUS));
  runQuest(4, 6542, drop(45264, "Lightguard Caster", NOXUS));
  runQuest(5, 6543, drop(45265, "Lightguard Caster", NOXUS));

  runQuest(6, 6544, {
    "45266": [{ farm: { item: 45266, monster: "Lightguard Caster", map: NOXUS, source: "temp", pickup: 45266 } }],
    "45267": [{ gather: { id: 6018, map: NOXUS, qty: 4 } }],
  });

  runQuest(7, 6545, drop(45268, "Lightguard Wolf", NOXUS));
  runQuest(8, 6546, drop(45269, "Lightguard Paladin", NOXUS));

  runQuest(9, 6547, {
    "45272": [{ farm: { item: 45272, monster: "Slimeskull", map: NOXUS, source: "temp", pickup: 45272 } }],
    "45270": [{ farm: { item: 45270, monster: "Lightguard Caster", map: NOXUS, source: "temp", pickup: 45270 } }],
    "45271": [{ farm: { item: 45271, monster: "Doomwood Treeant", map: NOXUS, source: "temp", pickup: 45271 } }],
  });

  runQuest(10, 6548, { "45273": [{ gather: { id: 6019, map: NOXUS, qty: 1 } }] });
  runQuest(11, 6549, { "45274": [{ gather: { id: 6020, map: NOXUS, qty: 1 } }] });
  runQuest(12, 6550, drop(45275, "General Goldhammer", NOXUS));

  runQuest(13, 6560, drop(45379, "Citadel Crusader", WAR), { choice: 0 });
  runQuest(14, 6562, drop(45381, "Citadel Crusader", WAR), { choice: 0 });
  runQuest(15, 6564, drop(45383, "Lightguard Engine", WAR), { choice: 0 });
  runQuest(16, 6565, drop(45384, "Scorching Flame", WAR), { choice: 0 });
  runQuest(17, 6566, drop(45385, "Citadel Crusader", WAR), { choice: 0 });
  runQuest(18, 6567, drop(45386, "Sigrid Sunshield", WAR));

  runQuest(19, 6581, {
    "45722": [{ gather: { id: 6098, map: LUMA, qty: 8 } }],
    "45723": [{ farm: { item: 45723, monster: "Invasive Shadow", map: LUMA, source: "temp", pickup: 45723 } }],
  });

  runQuest(20, 6582, {
    "45724": [{ farm: { item: 45724, monster: "Light Treeant", map: LUMA, source: "temp", pickup: 45724 } }],
    "45725": [{ gather: { id: 6099, map: LUMA, qty: 7 } }],
  });

  runQuest(21, 6583, drop(45726, "Light Elemental", LUMA));
  runQuest(22, 6584, drop(45727, "Hapless Skeleton", LUMA));
  runQuest(23, 6585, drop(45728, "Light Treeant", LUMA));

  runQuest(24, 6586, {
    "45729": [{ gather: { id: 6100, map: LUMA, qty: 1 } }],
    "45730": [{ farm: { item: 45730, monster: "Lightwing", map: LUMA, source: "temp", pickup: 45730 } }],
  });

  runQuest(25, 6587, { "45731": [{ gather: { id: 6101, map: LUMA, qty: 1 } }] });
  runQuest(26, 6588, drop(45732, "Light Elemental", LUMA));
  runQuest(27, 6589, drop(45733, "Living Shadow", LUMA));
  runQuest(28, 6590, drop(45734, "Skeleton Minion", LUMA));
  runQuest(29, 6591, drop(45735, "Corrupted Luma", LUMA));
  runQuest(30, 6592, drop(45736, "Light Elemental", LUMA), { choice: 0 });

  if ((bot.questValue(SLOT) as number) >= LAST) {
    bot.notify("Shadowfall's Rise complete");
  } else {
    stopRun("shadowfall's rise: chain 283 is at " + (bot.questValue(SLOT) as number) + "/" + LAST + " after the sweep");
  }
}
