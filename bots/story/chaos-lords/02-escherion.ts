/// name: Chaos Saga - Escherion
/// desc: Complete the Escherion chapter of the Chaos Saga.

const LAST = 272;

if (!bot.quest(LAST).done()) {
  bot.questPlan(245, {
    "1105": [{ farm: { item: 1105, monster: "Chaos Sp-Eye", map: "mobius", source: "temp" } }],
  });
  bot.questPlan(246, {
    "1119": [{ gather: { id: 42, map: "mobius" } }],
  });
  bot.questPlan(247, {
    "1106": [{ farm: { item: 1106, monster: "Fire Imp", map: "mobius", source: "temp" } }],
  });
  bot.questPlan(260, {
    "1124": [{ gather: { id: 44, map: "mobius" } }],
  });
  bot.questPlan(248, {
    "1107": [{ farm: { item: 1107, monster: "Cyclops Raider", map: "mobius", source: "temp" } }],
  });
  bot.questPlan(249, {
    "1108": [{ farm: { item: 1108, monster: "Slugfit", map: "mobius", source: "temp" } }],
  });
  bot.questPlan(250, {
    "1109": [{ farm: { item: 1109, monster: "Chainsaw Sneevil", map: "faerie", source: "temp" } }],
  });
  bot.questPlan(251, {
    "1110": [{ gather: { id: 43, map: "faerie" } }],
  });
  bot.questPlan(252, {
    "1111": [{ farm: { item: 1111, monster: "Chainsaw Sneevil", map: "faerie", source: "temp" } }],
  });
  bot.questPlan(255, {
    "1114": [{ farm: { item: 1114, monster: "Cyclops Warlord", map: "faerie", source: "temp" } }],
  });
  bot.questPlan(256, {
    "1115": [{ farm: { item: 1115, monster: "Aracara", map: "faerie", source: "temp" } }],
  });
  bot.questPlan(257, {
    "1116": [{ farm: { item: 1116, monster: "Gargoyle", map: "cornelis", source: "temp" } }],
  });
  bot.questPlan(261, {
    "1125": [{ gather: { id: 45, map: "cornelis" } }],
  });
  bot.questPlan(258, {
    "1117": [{ farm: { item: 1117, monster: "Gargoyle", map: "cornelis", source: "temp" } }],
  });
  bot.questPlan(262, {
    "1126": [{ gather: { id: 46, map: "cornelis" } }],
  });
  bot.questPlan(259, {
    "1118": [{ farm: { item: 1118, monster: "Stone Golem", map: "cornelis", source: "temp" } }],
  });
  bot.questPlan(263, {
    "1129": [{ gather: { id: 47, map: "cornelis" } }],
  });
  bot.questPlan(266, {
    "1142": [{ gather: { id: 48, map: "mobius" } }],
  });
  bot.questPlan(267, {
    "1143": [{ gather: { id: 49, map: "mobius" } }],
  });
  bot.questPlan(264, {
    "1140": [{ farm: { item: 1140, monster: "Cyclops Raider", map: "mobius", source: "temp" } }],
  });
  bot.questPlan(265, {
    "1141": [{ farm: { item: 1141, monster: "Chainsaw Sneevil", map: "faerie", source: "temp" } }],
  });
  bot.questPlan(268, {
    "1144": [{ farm: { item: 1144, monster: "Cyclops Raider", map: "relativity", source: "temp" } }],
  });
  bot.questPlan(269, {
    "1145": [{ farm: { item: 1145, monster: "Fire Imp", map: "relativity", source: "temp" } }],
  });
  bot.questPlan(270, {
    "1146": [{ farm: { item: 1146, monster: "Head Gargoyle", map: "relativity", source: "temp" } }],
  });
  bot.questPlan(271, {
    "1147": [{ gather: { id: 50, map: "hydra" } }],
    "1158": [{ gather: { id: 51, map: "hydra" } }],
    "1159": [{ gather: { id: 52, map: "hydra" } }],
  });
  bot.questPlan(272, {
    // Escherion is invulnerable while the Staff of Inversion stands; the
    // reference attacks MonMapID 2 (staff) then 3 (Escherion).
    "1178": [{ farm: { item: 1178, monster: "Escherion", id: 3, blockers: "Staff", map: "escherion", cell: "Boss", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Escherion complete");
} else {
  bot.notify("Chaos Saga - Escherion already complete");
}
