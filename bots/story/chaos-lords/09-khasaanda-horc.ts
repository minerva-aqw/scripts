/// name: Chaos Saga - Khasaanda (Horc path)
/// desc: Complete the Khasaanda chapter of the Chaos Saga along the Horc path.

const LAST = 1473;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(1232).done()) bot.questPlan(1232, {
    "8938": [{ farm: { item: 8938, monster: "Chinchilizard", map: "crossroads", source: "temp" } }],
    "8916": [{ gather: { id: 523, map: "bloodtusk" } }],
    "8917": [{ farm: { item: 8917, monster: "Trollola Plant", map: "bloodtusk", source: "temp" } }],
  });
  if (!bot.quest(1233).done()) bot.questPlan(1233, {
    "8918": [{ farm: { item: 8918, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
    "8919": [{ farm: { item: 8919, monster: "Koalion", map: "crossroads", source: "temp" } }],
  });
  if (!bot.quest(1234).done()) bot.questPlan(1234, {
    "8937": [{ farm: { item: 8937, monster: "Crystal-Rock", map: "bloodtusk", cell: "r8", source: "temp" } }],
    "8921": [{ farm: { item: 8921, monster: "Chinchilizard", map: "crossroads", source: "temp" } }],
    "8922": [{ farm: { item: 8922, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
    "8966": [{ gather: { id: 525, map: "crossroads" } }],
  });
  if (!bot.quest(1235).done()) bot.questPlan(1235, {
    "8928": [{ farm: { item: 8928, monster: "Koalion", map: "crossroads", source: "temp" } }],
    "8923": [{ gather: { id: 521, map: "crossroads" } }],
    "8924": [{ farm: { item: 8924, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
    "8925": [{ farm: { item: 8925, monster: "Trollola Plant", map: "bloodtusk", source: "temp" } }],
  });
  if (!bot.quest(1236).done()) bot.questPlan(1236, {});
  // The two map items are gathered against the live quest so each grant lands
  // on whichever requirement it fills. Only while the quest is still open: a
  // finished one refuses the accept, the clicks then grant nothing, and the
  // gathers sit out their full timeout on every resumed run.
  if (!bot.quest(1237).done()) {
    bot.quest(1237).accept();
    bot.gatherState(524, "crossroads", 5, 1237);
    bot.gatherState(522, "crossroads", 5, 1237);
  }
  if (!bot.quest(1237).done()) bot.questPlan(1237, {
    "8933": [{ farm: { item: 8933, monster: "Rock", map: "bloodtusk", source: "temp" } }],
    "8934": [{ farm: { item: 8934, monster: "Koalion", map: "crossroads", source: "temp" } }],
    "8935": [{ farm: { item: 8935, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
  });
  if (!bot.quest(1241).done()) bot.questPlan(1241, {});
  if (!bot.quest(1273).done()) bot.questPlan(1273, {});
  if (!bot.quest(1280).done()) bot.questPlan(1280, {
    "9140": [{ gather: { id: 553, map: "ravinetemple" } }],
  });
  if (!bot.quest(1281).done()) bot.questPlan(1281, {
    "9141": [{ gather: { id: 554, map: "ravinetemple" } }],
    "9142": [{ gather: { id: 555, map: "ravinetemple" } }],
    "9143": [{ gather: { id: 556, map: "ravinetemple" } }],
  });
  if (!bot.quest(1282).done()) bot.questPlan(1282, {
    "9144": [{ farm: { item: 9144, monster: "Temple Guardian", map: "ravinetemple", source: "temp" } }],
  });
  if (!bot.quest(1283).done()) bot.questPlan(1283, {
    "9146": [{ farm: { item: 9146, monster: "Temple Guardian", map: "ravinetemple", source: "temp" } }],
    "9147": [{ gather: { id: 557, map: "ravinetemple" } }],
  });
  if (!bot.quest(1284).done()) bot.questPlan(1284, {
    "9148": [{ farm: { item: 9148, monster: "Temple Guardian", map: "ravinetemple", source: "temp" } }],
  });
  if (!bot.quest(1375).done()) bot.questPlan(1375, {
    "9808": [{ gather: { id: 679, map: "alliance" } }],
    "9783": [{ gather: { id: 680, map: "alliance" } }],
  });
  if (!bot.quest(1376).done()) bot.questPlan(1376, {
    "9784": [{ farm: { item: 9784, monster: "Good Soldier", map: "alliance", source: "temp" } }],
    "9785": [{ farm: { item: 9785, monster: "Evil Soldier", map: "alliance", source: "temp" } }],
  });
  if (!bot.quest(1377).done()) bot.questPlan(1377, {
    "9786": [{ gather: { id: 675, map: "alliance" } }],
  });
  if (!bot.quest(1378).done()) bot.questPlan(1378, {
    "9787": [{ gather: { id: 676, map: "alliance" } }],
  });
  if (!bot.quest(1379).done()) bot.questPlan(1379, {
    "9788": [{ farm: { item: 9788, monster: "Chaorrupted Evil Soldier", map: "alliance", source: "temp" } }],
  });
  if (!bot.quest(1380).done()) bot.questPlan(1380, {
    "9789": [{ farm: { item: 9789, monster: "General Cynari", map: "alliance", source: "temp" } }],
    "9790": [{ farm: { item: 9790, monster: "General Tibias", map: "alliance", source: "temp" } }],
  });
  if (!bot.quest(1424).done()) bot.questPlan(1424, {
    "9948": [{ farm: { item: 9948, monster: "Chaotic Vulture", map: "ancienttemple", source: "temp" } }],
  });
  if (!bot.quest(1425).done()) bot.questPlan(1425, {
    "9949": [{ gather: { id: 706, map: "ancienttemple" } }],
    "9950": [{ farm: { item: 9950, monster: "Chaotic Vulture", map: "ancienttemple", source: "temp" } }],
  });
  if (!bot.quest(1426).done()) bot.questPlan(1426, {
    "9951": [{ farm: { item: 9951, monster: "Chaos Troll Spirit", map: "ancienttemple", source: "temp" } }],
  });
  if (!bot.quest(1427).done()) bot.questPlan(1427, {
    "9952": [{ farm: { item: 9952, monster: "Serpentress", map: "ancienttemple", source: "temp" } }],
  });
  if (!bot.quest(1428).done()) bot.questPlan(1428, {
    "9953": [{ gather: { id: 707, map: "ancienttemple" } }],
  });
  if (!bot.quest(1456).done()) bot.questPlan(1456, {
    "10136": [{ gather: { id: 717, map: "orecavern" } }],
  });
  if (!bot.quest(1457).done()) bot.questPlan(1457, {
    "10137": [{ farm: { item: 10137, monster: "Crashroom", map: "orecavern", source: "temp" } }],
    "10138": [{ gather: { id: 719, map: "orecavern" } }],
  });
  if (!bot.quest(1458).done()) bot.questPlan(1458, {
    "10139": [{ gather: { id: 718, map: "orecavern" } }],
  });
  if (!bot.quest(1459).done()) bot.questPlan(1459, {
    "10141": [{ farm: { item: 10141, monster: "Chaorrupted Evil Soldier", map: "orecavern", source: "temp" } }],
  });
  if (!bot.quest(1460).done()) bot.questPlan(1460, {
    "10142": [{ farm: { item: 10142, monster: "Naga Baas", map: "orecavern", source: "temp" } }],
  });
  if (!bot.quest(1469).done()) bot.questPlan(1469, {
    "10164": [{ gather: { id: 734, map: "dreamnexus" } }],
    "10165": [{ gather: { id: 735, map: "dreamnexus" } }],
    "10166": [{ gather: { id: 736, map: "dreamnexus" } }],
    "10167": [{ gather: { id: 737, map: "dreamnexus" } }],
  });
  if (!bot.quest(1470).done()) bot.questPlan(1470, {
    "10168": [{ farm: { item: 10168, monster: "Dark Wyvern", map: "dreamnexus", source: "temp" } }],
    "10169": [{ farm: { item: 10169, monster: "Dark Wyvern", map: "dreamnexus", source: "temp" } }],
    "10170": [{ farm: { item: 10170, monster: "Aether Serpent", map: "dreamnexus", source: "temp" } }],
    "10171": [{ farm: { item: 10171, monster: "Aether Serpent", map: "dreamnexus", source: "temp" } }],
  });
  if (!bot.quest(1471).done()) bot.questPlan(1471, {
    "10172": [{ gather: { id: 739, map: "dreamnexus" } }],
    "10215": [{ gather: { id: 738, map: "dreamnexus" } }],
  });
  if (!bot.quest(1472).done()) bot.questPlan(1472, {
    "10173": [{ farm: { item: 10173, monster: "Solar Phoenix", map: "dreamnexus", source: "temp" } }],
    "10174": [{ farm: { item: 10174, monster: "Solar Phoenix", map: "dreamnexus", source: "temp" } }],
  });
  if (!bot.quest(1473).done()) bot.questPlan(1473, {
    "10175": [{ farm: { item: 10175, monster: "Khasaanda", map: "dreamnexus", cell: "r17a", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Khasaanda (Horc path) complete");
} else {
  bot.notify("Chaos Saga - Khasaanda (Horc path) already complete");
}
