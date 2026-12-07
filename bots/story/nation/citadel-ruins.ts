/// name: Citadel Ruins
/// desc: Slot 15 end to end: Murry's eight quests in citadel and Polish's eleven in citadelruins, up to Mage's Gratitude.

const CITADEL = "citadel";
const RUINS = "citadelruins";
const LAST = 6182;

if (bot.quest(LAST).done()) {
  bot.notify("Citadel Ruins: already done to 6182");
} else {
  // Murry's chain shares slot 15 with Polish's, so these eight are the floor
  // under 6172 and not an optional prologue.
  if (!bot.quest(144).done()) bot.questPlan(144, {
    "691": [{ farm: { item: 691, monster: "Inquisitor Guard", map: CITADEL, source: "temp" } }],
  });
  if (!bot.quest(145).done()) bot.questPlan(145, {
    "689": [{ farm: { item: 689, monster: "Crusader", map: CITADEL, source: "temp" } }],
  });
  if (!bot.quest(146).done()) bot.questPlan(146, {
    "690": [{ farm: { item: 690, monster: "Inquisitor Captain", map: CITADEL, source: "temp" } }],
  });
  if (!bot.quest(147).done()) bot.questPlan(147, {
    "692": [{ farm: { item: 692, monster: "Burning Witch", map: CITADEL, source: "temp" } }],
  });
  if (!bot.quest(148).done()) bot.questPlan(148, {
    "693": [{ farm: { item: 693, monster: "Inquisitor Guard", map: CITADEL, source: "temp" } }],
  });
  if (!bot.quest(149).done()) bot.questPlan(149, {
    "694": [{ farm: { item: 694, monster: "Inquisitor Guard", map: CITADEL, source: "temp" } }],
  });
  if (!bot.quest(181).done()) bot.questPlan(181, {
    "841": [{ farm: { item: 841, monster: "Belrot The Fiend", map: CITADEL, source: "temp", timeout: 600 } }],
  });
  if (!bot.quest(182).done()) bot.questPlan(182, {
    "860": [
      { farm: { item: 860, monster: "Grand Inquisitor", map: CITADEL, source: "temp", timeout: 600 } },
    ],
  });

  // Polish's chain. Every click below is a gather on the map object, whose id
  // never equals the requirement it fills; the handler key is the requirement.
  if (!bot.quest(6172).done()) bot.questPlan(6172, {
    "42546": [{ gather: { id: 5592, map: RUINS } }],
    "42547": [{ farm: { item: 42547, monster: "Mana Sprites", map: RUINS, source: "temp" } }],
  });
  if (!bot.quest(6173).done()) bot.questPlan(6173, {
    "42548": [{ gather: { id: 5602, map: RUINS } }],
  });
  if (!bot.quest(6174).done()) bot.questPlan(6174, {
    "42549": [{ farm: { item: 42549, monster: "Inquisitor Hobo", map: RUINS, source: "temp" } }],
    "42550": [{ farm: { item: 42550, monster: "Inquisitor Hobo", map: RUINS, source: "temp" } }],
  });
  if (!bot.quest(6175).done()) bot.questPlan(6175, {
    "42551": [{ gather: { id: 5593, map: RUINS } }],
    "42552": [{ farm: { item: 42552, monster: "Inquisitor Hobo", map: RUINS, source: "temp" } }],
  });
  if (!bot.quest(6176).done()) bot.questPlan(6176, {
    "42553": [{ farm: { item: 42553, monster: "Inquisitor Heavy", map: RUINS, source: "temp" } }],
    "42554": [{ farm: { item: 42554, monster: "Inquisitor Heavy", map: RUINS, source: "temp" } }],
    "42555": [{ gather: { id: 5603, map: RUINS } }],
  });
  if (!bot.quest(6177).done()) bot.questPlan(6177, {
    "42557": [{ gather: { id: 5594, map: RUINS } }],
    "42558": [{ gather: { id: 5595, map: RUINS } }],
    "42559": [{ gather: { id: 5596, map: RUINS } }],
    "42556": [{ farm: { item: 42556, monster: "Inquisitor Hobo", map: RUINS, source: "temp" } }],
  });
  if (!bot.quest(6178).done()) bot.questPlan(6178, {
    "42560": [{ farm: { item: 42560, monster: "Mana Sprites", map: RUINS, source: "temp" } }],
    "42561": [{ gather: { id: 5597, map: RUINS } }],
  });
  if (!bot.quest(6179).done()) bot.questPlan(6179, {
    "42562": [{ gather: { id: 5598, map: RUINS } }],
  });
  if (!bot.quest(6180).done()) bot.questPlan(6180, {
    "42564": [{ gather: { id: 5599, map: RUINS } }],
    "42565": [{ gather: { id: 5600, map: RUINS } }],
    "42566": [{ gather: { id: 5601, map: RUINS } }],
    "42563": [{ farm: { item: 42563, monster: "Inquisitor Hobo", map: RUINS, source: "temp" } }],
  });
  if (!bot.quest(6181).done()) bot.questPlan(6181, {
    "42567": [
      { farm: { item: 42567, monster: "Grand Inquisitor Murry", map: RUINS, source: "temp", timeout: 600 } },
    ],
  });
  // Its reward is Mage's Gratitude, which the Lord of Order daily consumes.
  if (!bot.quest(6182).done()) bot.questPlan(6182, {
    "42568": [{ farm: { item: 42568, monster: "Enn'tröpy", map: RUINS, source: "temp", timeout: 900 } }],
  });

  if (!bot.quest(LAST).done()) stopRun("citadel ruins: 6182 Defeat Enn'tropy did not complete");
  bot.notify("Citadel Ruins complete, Mage's Gratitude is in the bag");
}
