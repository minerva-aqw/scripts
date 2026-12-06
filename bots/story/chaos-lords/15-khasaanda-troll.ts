/// name: Chaos Saga - Khasaanda (Troll path)
/// desc: Complete the alternate Khasaanda path of the Chaos Saga, along the Troll side.

const LAST = 1468;

if (!bot.quest(LAST).done()) {
  bot.questPlan(1226, {
    "8938": [{ farm: { item: 8938, monster: "Chinchilizard", map: "crossroads", source: "temp" } }],
    "8916": [{ gather: { id: 523, map: "bloodtusk" } }],
    "8917": [{ farm: { item: 8917, monster: "Trollola Plant", map: "bloodtusk", source: "temp" } }],
  });
  bot.questPlan(1227, {
    "8918": [{ farm: { item: 8918, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
    "8919": [{ farm: { item: 8919, monster: "Koalion", map: "crossroads", source: "temp" } }],
  });
  bot.questPlan(1228, {
    "8920": [{ farm: { item: 8920, monster: "Crystal-Rock", map: "bloodtusk", source: "temp" } }],
    "8921": [{ farm: { item: 8921, monster: "Chinchilizard", map: "crossroads", source: "temp" } }],
    "8922": [{ farm: { item: 8922, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
  });
  bot.questPlan(1229, {
    "8928": [{ farm: { item: 8928, monster: "Koalion", map: "crossroads", source: "temp" } }],
    "8923": [{ gather: { id: 521, map: "crossroads" } }],
    "8924": [{ farm: { item: 8924, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
    "8925": [{ farm: { item: 8925, monster: "Trollola Plant", map: "bloodtusk", source: "temp" } }],
  });
  bot.questPlan(1230, {});
  // The two map items are gathered against the live quest so each grant lands
  // on whichever requirement it fills. Only while the quest is still open: a
  // finished one refuses the accept, the clicks then grant nothing, and the
  // gathers sit out their full timeout on every resumed run.
  if (!bot.quest(1231).done()) {
    bot.quest(1231).accept();
    bot.gatherState(522, "crossroads", 5, 1231);
    bot.gatherState(524, "crossroads", 10, 1231);
  }
  bot.questPlan(1231, {
    "8932": [{ farm: { item: 8932, monster: "Crystal-Rock", map: "bloodtusk", source: "temp" } }],
    "8934": [{ farm: { item: 8934, monster: "Koalion", map: "crossroads", source: "temp" } }],
    "8935": [{ farm: { item: 8935, monster: "Lemurphant", map: "crossroads", source: "temp" } }],
  });
  bot.questPlan(1240, {});
  bot.questPlan(1272, {});
  bot.questPlan(1274, {
    "9140": [{ gather: { id: 553, map: "ravinetemple" } }],
  });
  bot.questPlan(1275, {
    "9141": [{ gather: { id: 554, map: "ravinetemple" } }],
    "9142": [{ gather: { id: 555, map: "ravinetemple" } }],
    "9143": [{ gather: { id: 556, map: "ravinetemple" } }],
  });
  bot.questPlan(1276, {
    "9144": [{ farm: { item: 9144, monster: "Temple Guardian", map: "ravinetemple", source: "temp" } }],
  }, { choice: 0 });
  bot.questPlan(1277, {
    "9146": [{ farm: { item: 9146, monster: "Temple Guardian", map: "ravinetemple", source: "temp" } }],
    "9147": [{ gather: { id: 557, map: "ravinetemple" } }],
  });
  bot.questPlan(1278, {
    "9148": [{ farm: { item: 9148, monster: "Temple Guardian", map: "ravinetemple", source: "temp" } }],
  });
  bot.questPlan(1369, {
    "9808": [{ gather: { id: 679, map: "alliance" } }],
    "9783": [{ gather: { id: 680, map: "alliance" } }],
  });
  bot.questPlan(1370, {
    "9784": [{ farm: { item: 9784, monster: "Good Soldier", map: "alliance", source: "temp" } }],
    "9785": [{ farm: { item: 9785, monster: "Evil Soldier", map: "alliance", source: "temp" } }],
  });
  bot.questPlan(1371, {
    "9786": [{ gather: { id: 675, map: "alliance" } }],
  });
  bot.questPlan(1372, {
    "9787": [{ gather: { id: 676, map: "alliance" } }],
  });
  bot.questPlan(1373, {
    "9788": [{ farm: { item: 9788, monster: "Chaorrupted Evil Soldier", map: "alliance", source: "temp" } }],
  });
  bot.questPlan(1374, {
    "9789": [{ farm: { item: 9789, monster: "General Cynari", map: "alliance", source: "temp" } }],
    "9790": [{ farm: { item: 9790, monster: "General Tibias", map: "alliance", source: "temp" } }],
  });
  bot.questPlan(1419, {
    "9948": [{ farm: { item: 9948, monster: "Chaotic Vulture", map: "ancienttemple", source: "temp" } }],
  });
  bot.questPlan(1420, {
    "9949": [{ gather: { id: 706, map: "ancienttemple" } }],
    "9950": [{ farm: { item: 9950, monster: "Chaotic Vulture", map: "ancienttemple", source: "temp" } }],
  });
  bot.questPlan(1421, {
    "9951": [{ farm: { item: 9951, monster: "Chaos Troll Spirit", map: "ancienttemple", source: "temp" } }],
  });
  bot.questPlan(1422, {
    "9952": [{ farm: { item: 9952, monster: "Serpentress", map: "ancienttemple", source: "temp" } }],
  });
  bot.questPlan(1423, {
    "9953": [{ gather: { id: 707, map: "ancienttemple" } }],
  });
  bot.questPlan(1451, {
    "10136": [{ gather: { id: 717, map: "orecavern" } }],
  });
  bot.questPlan(1452, {
    "10137": [{ farm: { item: 10137, monster: "Crashroom", map: "orecavern", source: "temp" } }],
    "10138": [{ gather: { id: 719, map: "orecavern" } }],
  });
  bot.questPlan(1453, {
    "10139": [{ gather: { id: 718, map: "orecavern" } }],
  });
  bot.questPlan(1454, {
    "10141": [{ farm: { item: 10141, monster: "Chaorrupted Evil Soldier", map: "orecavern", source: "temp" } }],
  });
  bot.questPlan(1455, {
    "10142": [{ farm: { item: 10142, monster: "Naga Baas", map: "orecavern", source: "temp" } }],
  });
  bot.questPlan(1464, {
    "10164": [{ gather: { id: 734, map: "dreamnexus" } }],
    "10165": [{ gather: { id: 735, map: "dreamnexus" } }],
    "10166": [{ gather: { id: 736, map: "dreamnexus" } }],
    "10167": [{ gather: { id: 737, map: "dreamnexus" } }],
  });
  bot.questPlan(1465, {
    "10168": [{ farm: { item: 10168, monster: "Dark Wyvern", map: "dreamnexus", source: "temp" } }],
    "10169": [{ farm: { item: 10169, monster: "Dark Wyvern", map: "dreamnexus", source: "temp" } }],
    "10170": [{ farm: { item: 10170, monster: "Aether Serpent", map: "dreamnexus", source: "temp" } }],
    "10171": [{ farm: { item: 10171, monster: "Aether Serpent", map: "dreamnexus", source: "temp" } }],
  });
  bot.questPlan(1466, {
    "10172": [{ gather: { id: 739, map: "dreamnexus" } }],
    "10215": [{ gather: { id: 738, map: "dreamnexus" } }],
  });
  bot.questPlan(1467, {
    "10173": [{ farm: { item: 10173, monster: "Solar Phoenix", map: "dreamnexus", source: "temp" } }],
    "10174": [{ farm: { item: 10174, monster: "Solar Phoenix", map: "dreamnexus", source: "temp" } }],
  });
  bot.questPlan(1468, {
    "10175": [{ farm: { item: 10175, monster: "Khasaanda", map: "dreamnexus", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Khasaanda (Troll path) complete");
} else {
  bot.notify("Chaos Saga - Khasaanda (Troll path) already complete");
}
