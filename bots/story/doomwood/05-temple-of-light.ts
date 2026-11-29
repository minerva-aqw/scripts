/// name: Temple of the Light
/// desc: Complete the Temple of the Light chapter, the fifth part of the Doomwood saga.

const TEMPLE = "temple";
const LAST = 1148;
const SCROLL = 8490;

if (!bot.quest(LAST).done()) {

  bot.questPlan(1123, {
    "8449": [{ farm: { item: 8449, monster: "Slimeskull", cell: "r2", map: TEMPLE, source: "temp", pickup: 8449 } }],
    "8450": [{ farm: { item: 8450, monster: "Doomwood Bonemuncher", cell: "r2", map: TEMPLE, source: "temp", pickup: 8450 } }],
    "8451": [{ farm: { item: 8451, monster: "Shelleton", cell: "r2", map: TEMPLE, source: "temp", pickup: 8451 } }],
  });

  bot.questPlan(1124, {
    "8452": [{ gather: { id: 456, map: TEMPLE } }],
    "8453": [{ farm: { item: 8453, monster: "Undead Mage", cell: "r3", map: TEMPLE, source: "temp", pickup: 8453 } }],
    "8454": [{ farm: { item: 8454, monster: "Doomwood Ectomancer", cell: "r3", map: TEMPLE, source: "temp", pickup: 8454 } }],
  });

  bot.questPlan(1125, {
    "8456": [{ farm: { item: 8456, monster: "Lich", cell: "r4", map: TEMPLE, source: "temp", pickup: 8456 } }],
    "8455": [{ farm: { item: 8455, monster: "Ghoul", cell: "r4", map: TEMPLE, source: "temp", pickup: 8455 } }],
  });

  bot.questPlan(1126, {
    "8457": [{ gather: { id: 457, map: TEMPLE } }],
    "8458": [{ farm: { item: 8458, monster: "Skeletal Fire Mage", cell: "r5", map: TEMPLE, source: "temp", pickup: 8458 } }],
  });

  bot.questPlan(1127, {
    "8459": [{ farm: { item: 8459, monster: "Doomwood Ectomancer", map: TEMPLE, source: "temp", pickup: 8459 } }],
  });

  bot.questPlan(1128, {
    "8460": [{ farm: { item: 8460, monster: "Doomwood Bonemuncher", cell: "r2", map: TEMPLE, source: "temp", pickup: 8460 } }],
    "8461": [{ farm: { item: 8461, monster: "Sanguine Souleater", cell: "r7", map: TEMPLE, source: "temp", pickup: 8461 } }],
  });

  bot.questPlan(1129, {
    "8462": [{ gather: { id: 458, map: TEMPLE } }],
  });

  bot.questPlan(1130, {
    "8464": [{ farm: { item: 8464, monster: "Doomwood Ectomancer", map: TEMPLE, source: "temp", pickup: 8464 } }],
    "8463": [{ farm: { item: 8463, monster: "Skeletal Fire Mage", map: TEMPLE, source: "temp", pickup: 8463 } }],
  });

  bot.questPlan(1131, {
    "8465": [{ gather: { id: 459, map: TEMPLE } }],
    "8466": [{ farm: { item: 8466, monster: "Ghoul", map: TEMPLE, source: "temp", pickup: 8466 } }],
  });

  bot.questPlan(1132, {
    "8467": [{ farm: { item: 8467, monster: "Doomwood Ectomancer", map: TEMPLE, source: "temp", pickup: 8467 } }],
  });

  bot.questPlan(1133, {
    "8468": [{ gather: { id: 460, map: TEMPLE } }],
    "8469": [{ farm: { item: 8469, monster: "Sanguine Souleater", map: TEMPLE, source: "temp", pickup: 8469 } }],
  });

  bot.questPlan(1134, {
    "8470": [{ farm: { item: 8470, monster: "Slimeskull", map: TEMPLE, source: "temp", pickup: 8470 } }],
    "8471": [{ farm: { item: 8471, monster: "Doomwood Ectomancer", map: TEMPLE, source: "temp", pickup: 8471 } }],
  });

  bot.questPlan(1135, {
    "8472": [{ gather: { id: 461, map: TEMPLE } }],
  });

  bot.questPlan(1137, {
    "8473": [{ farm: { item: 8473, monster: "Doomwood Soldier", map: TEMPLE, source: "temp", pickup: 8473 } }],
  });

  bot.questPlan(1138, {
    "8474": [{ farm: { item: 8474, monster: "Ghoul", map: TEMPLE, source: "temp", pickup: 8474 } }],
  });

  bot.questPlan(1139, {
    "8475": [{ gather: { id: 462, map: TEMPLE } }],
  });

  bot.questPlan(1140, {
    "8476": [{ farm: { item: 8476, monster: "Doomwood Bonemuncher", map: TEMPLE, source: "temp", pickup: 8476 } }],
    "8477": [{ farm: { item: 8477, monster: "Skeleton", map: TEMPLE, source: "temp", pickup: 8477 } }],
  });

  bot.questPlan(1141, {
    "8478": [{ farm: { item: 8478, monster: "Undead Mage", map: TEMPLE, source: "temp", pickup: 8478 } }],
    "8479": [{ farm: { item: 8479, monster: "Skeletal Fire Mage", map: TEMPLE, source: "temp", pickup: 8479 } }],
  });

  bot.questPlan(1142, {
    "8480": [{ gather: { id: 463, map: TEMPLE } }],
    "8481": [{ farm: { item: 8481, monster: "Shelleton", map: TEMPLE, source: "temp", pickup: 8481 } }],
    "8482": [{ farm: { item: 8482, monster: "Skeleton", map: TEMPLE, source: "temp", pickup: 8482 } }],
  });

  bot.questPlan(1143, {
    "8483": [{ farm: { item: 8483, monster: "Lich", map: TEMPLE, source: "temp", pickup: 8483 } }],
  });

  bot.questPlan(1144, {
    "8525": [{ farm: { item: 8525, monster: "Dracolich", map: TEMPLE } }],
  });

  bot.questPlan(1145, {
    "8485": [{ gather: { id: 464, map: TEMPLE } }],
  });

  bot.questPlan(1146, {
    "8486": [{ farm: { item: 8486, monster: "Doomwood Bonemuncher", map: TEMPLE, source: "temp", pickup: 8486 } }],
  });

  bot.questPlan(1147, {
    "8487": [{ farm: { item: 8487, monster: "Cryptkeeper Lich", map: TEMPLE, source: "temp", pickup: 8487 } }],
  });

  bot.travel(TEMPLE);
  if (!(bot.ensureItemState(SCROLL, 1) as { ok: boolean }).ok) {
    stopRun(
      "temple: 1148 needs the Stone Paladin merge (shop 287): merge a Basilisk's Scale and a Scroll of Magic Inversion, both dropped by a Shelleton in r2, then run this bot again"
    );
  }
  bot.questPlan(1148, {});

  bot.notify("Temple of the Light complete");
}
