/// name: Doomwood - part one
/// desc: The whole of Doomwood part one in one run: Forest, Chopping Maul, Necro Tower, Necro U, Temple of the Light and the Mad Scientist's Lab, quests 1064-1170.

const DOOMWOOD = "doomwood";
const KEEP = "doomundead";
const MAUL = "maul";
const TOWER = "necrotower";
const NECROU = "necrou";
const TEMPLE = "temple";
const LAB = "lab";
const MOUNTAIN = "mountain";
const SCROLL = 8490;

// Each chapter closes its own chain slot and all six read Once: true, so a
// finished chapter is a no-op and an interrupted run resumes at the first
// chapter still short.
const FOREST_LAST = 1089;
const MAUL_LAST = 1085;
const TOWER_LAST = 1101;
const NECROU_LAST = 1170;
const TEMPLE_LAST = 1148;
const LAB_LAST = 1169;

function doomwoodForest(): void {
  if (bot.quest(FOREST_LAST).done() as boolean) return;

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

  bot.notify("Doomwood: Forest complete");
}

function choppingMaul(): void {
  if (bot.quest(MAUL_LAST).done() as boolean) return;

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

  bot.notify("Doomwood: Chopping Maul complete");
}

function necroTower(): void {
  if (bot.quest(TOWER_LAST).done() as boolean) return;

  bot.questPlan(1087, {
    "8005": [{ farm: { item: 8005, monster: "Doomwood Treeant", cell: "r2", map: TOWER, source: "temp", pickup: 8005 } }],
    "8006": [{ farm: { item: 8006, monster: "Slimeskull", cell: "r2", map: TOWER, source: "temp", pickup: 8006 } }],
  });

  bot.questPlan(1088, {
    "8008": [{ farm: { item: 8008, monster: "Doomwood Soldier", map: DOOMWOOD, source: "temp", pickup: 8008 } }],
    "8007": [{ farm: { item: 8007, monster: "Doomwood Soldier", map: DOOMWOOD, source: "temp", pickup: 8007 } }],
  });

  bot.questPlan(1090, {
    "8009": [{ farm: { item: 8009, monster: "*", id: 4, map: TOWER, source: "temp", pickup: 8009 } }],
  });

  bot.questPlan(1091, {
    "8013": [{ gather: { id: 438, map: TOWER } }],
  });

  bot.travel(TOWER);
  for (let floor = 1092; floor <= 1101; floor += 1) {
    bot.questPlan(floor, {});
  }

  bot.notify("Doomwood: Necro Tower complete");
}

function necroU(): void {
  if (bot.quest(NECROU_LAST).done() as boolean) return;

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

  if (!bot.quest(1116).done()) bot.questPlan(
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

  if (!bot.quest(1120).done()) bot.questPlan(
    1120,
    {
      "8399": [{ farm: { item: 8399, monster: "Doomwood Soldier", map: NECROU, source: "temp", pickup: 8399 } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(1121).done()) bot.questPlan(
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

  bot.notify("Doomwood: Necro U complete");
}

function templeOfTheLight(): void {
  if (bot.quest(TEMPLE_LAST).done() as boolean) return;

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
      "doomwood: 1148 needs the Stone Paladin merge (shop 287): merge a Basilisk's Scale and a Scroll of Magic Inversion, both dropped by a Shelleton in r2, then run this bot again"
    );
  }
  bot.questPlan(1148, {});

  bot.notify("Doomwood: Temple of the Light complete");
}

function madScientistsLab(): void {
  if (bot.quest(LAB_LAST).done() as boolean) return;

  bot.questPlan(1155, {
    "8615": [{ gather: { id: 488, map: LAB } }],
  });

  bot.questPlan(1156, {
    "8616": [{ farm: { item: 8616, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8616 } }],
  });

  bot.questPlan(1157, {
    "8617": [{ farm: { item: 8617, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8617 } }],
    "8618": [{ gather: { id: 489, map: LAB } }],
  });

  bot.questPlan(1158, {
    "8619": [{ farm: { item: 8619, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8619 } }],
  });

  bot.questPlan(1159, {
    "8620": [{ farm: { item: 8620, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8620 } }],
  });

  bot.questPlan(1160, {
    "8621": [{ gather: { id: 490, map: LAB } }],
  });

  bot.questPlan(1161, {
    "8622": [{ gather: { id: 491, map: LAB } }],
    "8623": [{ farm: { item: 8623, monster: "Giant Scorpion", map: LAB, source: "temp", pickup: 8623 } }],
  });

  bot.questPlan(1162, {
    "8624": [{ farm: { item: 8624, monster: "Ant Giant", map: LAB, source: "temp", pickup: 8624 } }],
  });

  bot.questPlan(1163, {
    "8625": [{ gather: { id: 492, map: LAB } }],
  });

  bot.questPlan(1164, {
    "8626": [{ gather: { id: 493, map: MOUNTAIN } }],
  });

  bot.questPlan(1169, {
    "8627": [{ gather: { id: 494, map: MOUNTAIN } }],
  });

  bot.notify("Doomwood: Mad Scientist's Lab complete");
}

// The six chapters in chain order. Each one returns early when its own last
// quest is done, so a finished part one costs six reads and a run that stopped
// in the middle resumes at the chapter it stopped in.
doomwoodForest();
choppingMaul();
necroTower();
necroU();
templeOfTheLight();
madScientistsLab();

bot.notify("Doomwood part one complete");
