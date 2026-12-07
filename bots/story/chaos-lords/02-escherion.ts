/// name: Chaos Saga - Escherion
/// desc: Complete the Escherion chapter of the Chaos Saga.

const LAST = 272;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(245).done()) bot.questPlan(245, {
    "1105": [{ farm: { item: 1105, monster: "Chaos Sp-Eye", map: "mobius", source: "temp" } }],
  });
  if (!bot.quest(246).done()) bot.questPlan(246, {
    "1119": [{ gather: { id: 42, map: "mobius" } }],
  });
  if (!bot.quest(247).done()) bot.questPlan(247, {
    "1106": [{ farm: { item: 1106, monster: "Fire Imp", map: "mobius", source: "temp" } }],
  });
  if (!bot.quest(260).done()) bot.questPlan(260, {
    "1124": [{ gather: { id: 44, map: "mobius" } }],
  });
  if (!bot.quest(248).done()) bot.questPlan(248, {
    "1107": [{ farm: { item: 1107, monster: "Cyclops Raider", map: "mobius", source: "temp" } }],
  });
  if (!bot.quest(249).done()) bot.questPlan(249, {
    "1108": [{ farm: { item: 1108, monster: "Slugfit", map: "mobius", source: "temp" } }],
  });
  if (!bot.quest(250).done()) bot.questPlan(250, {
    "1109": [{ farm: { item: 1109, monster: "Chainsaw Sneevil", map: "faerie", source: "temp" } }],
  });
  if (!bot.quest(251).done()) bot.questPlan(251, {
    "1110": [{ gather: { id: 43, map: "faerie" } }],
  });
  if (!bot.quest(252).done()) bot.questPlan(252, {
    "1111": [{ farm: { item: 1111, monster: "Chainsaw Sneevil", map: "faerie", source: "temp" } }],
  });
  if (!bot.quest(255).done()) bot.questPlan(255, {
    "1114": [{ farm: { item: 1114, monster: "Cyclops Warlord", map: "faerie", source: "temp" } }],
  });
  if (!bot.quest(256).done()) bot.questPlan(256, {
    "1115": [{ farm: { item: 1115, monster: "Aracara", map: "faerie", source: "temp" } }],
  });
  if (!bot.quest(257).done()) bot.questPlan(257, {
    "1116": [{ farm: { item: 1116, monster: "Gargoyle", map: "cornelis", source: "temp" } }],
  });
  if (!bot.quest(261).done()) bot.questPlan(261, {
    "1125": [{ gather: { id: 45, map: "cornelis" } }],
  });
  if (!bot.quest(258).done()) bot.questPlan(258, {
    "1117": [{ farm: { item: 1117, monster: "Gargoyle", map: "cornelis", source: "temp" } }],
  });
  if (!bot.quest(262).done()) bot.questPlan(262, {
    "1126": [{ gather: { id: 46, map: "cornelis" } }],
  });
  if (!bot.quest(259).done()) bot.questPlan(259, {
    "1118": [{ farm: { item: 1118, monster: "Stone Golem", map: "cornelis", source: "temp" } }],
  });
  if (!bot.quest(263).done()) bot.questPlan(263, {
    "1129": [{ gather: { id: 47, map: "cornelis" } }],
  });
  if (!bot.quest(266).done()) bot.questPlan(266, {
    "1142": [{ gather: { id: 48, map: "mobius" } }],
  });
  if (!bot.quest(267).done()) bot.questPlan(267, {
    "1143": [{ gather: { id: 49, map: "mobius" } }],
  });
  if (!bot.quest(264).done()) bot.questPlan(264, {
    "1140": [{ farm: { item: 1140, monster: "Cyclops Raider", map: "mobius", source: "temp" } }],
  });
  if (!bot.quest(265).done()) bot.questPlan(265, {
    "1141": [{ farm: { item: 1141, monster: "Chainsaw Sneevil", map: "faerie", source: "temp" } }],
  });
  if (!bot.quest(268).done()) bot.questPlan(268, {
    "1144": [{ farm: { item: 1144, monster: "Cyclops Raider", map: "relativity", source: "temp" } }],
  });
  if (!bot.quest(269).done()) bot.questPlan(269, {
    "1145": [{ farm: { item: 1145, monster: "Fire Imp", map: "relativity", source: "temp" } }],
  });
  if (!bot.quest(270).done()) bot.questPlan(270, {
    "1146": [{ farm: { item: 1146, monster: "Head Gargoyle", map: "relativity", source: "temp" } }],
  });
  if (!bot.quest(271).done()) bot.questPlan(271, {
    "1147": [{ gather: { id: 50, map: "hydra" } }],
    "1158": [{ gather: { id: 51, map: "hydra" } }],
    "1159": [{ gather: { id: 52, map: "hydra" } }],
  });
  if (!bot.quest(272).done()) bot.questPlan(272, {
    // Escherion is invulnerable while the Staff of Inversion stands; the
    // reference attacks MonMapID 2 (staff) then 3 (Escherion).
    "1178": [{ farm: { item: 1178, monster: "Escherion", id: 3, blockers: "Staff", map: "escherion", cell: "Boss", source: "temp" } }],
  });
  bot.notify("Chaos Saga - Escherion complete");
} else {
  bot.notify("Chaos Saga - Escherion already complete");
}
