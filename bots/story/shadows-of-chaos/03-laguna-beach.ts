/// name: Shadows of Chaos - Laguna Beach
/// desc: Complete the Laguna Beach chapter, up to the Chaos-ShadowFlame sample.

const MAP = "lagunabeach";
// The saga's own progression slot (357); LAST is the value this chapter ends on.
const LAST = 7700;

if (!bot.quest(LAST).done()) {
  // Eyes on You
  bot.questPlan(7690, {
    "56349": [{ farm: { item: 56349, monster: "Flying Fisheye", map: MAP, source: "temp", pickup: 56349 } }],
  });

  // Behind the Tentacles
  bot.questPlan(7691, {
    "56350": [{ gather: { id: 7636, map: MAP } }],
  });

  // Overwhelming Minions
  bot.questPlan(7692, {
    "56351": [{ farm: { item: 56351, monster: "ShadowChaos Brigand", map: MAP, source: "temp", pickup: 56351 } }],
  });

  // Ground Kelp?
  bot.questPlan(7693, {
    "56352": [{ gather: { id: 7637, map: MAP } }],
    "56353": [{ farm: { item: 56353, monster: "Chaos Kelp", map: MAP, source: "temp", pickup: 56353 } }],
  }, { choice: 0 });

  // Slug 'em!
  bot.questPlan(7694, {
    "56354": [{ farm: { item: 56354, monster: "ShadowChaos Brigand", map: MAP, source: "temp", pickup: 56354 } }],
  });

  // Shadows and Chaos
  bot.questPlan(7695, {
    "56355": [{ farm: { item: 56355, monster: "Flying Fisheye", map: MAP, source: "temp", pickup: 56355 } }],
  });

  // Follow the Trail
  bot.questPlan(7696, {
    "56356": [{ gather: { id: 7638, map: MAP } }],
    "56357": [{ gather: { id: 7639, map: MAP } }],
  });

  // Clear the Tunnel
  bot.questPlan(7697, {
    "56358": [{ farm: { item: 56358, monster: "ShadowChaos Brigand", map: MAP, source: "temp", pickup: 56358 } }],
  });

  // Blow it up!
  bot.questPlan(7698, {
    "56360": [{ gather: { id: 7640, map: MAP } }],
    "56359": [{ farm: { item: 56359, monster: "ShadowChaos Gunner", map: MAP, source: "temp", pickup: 56359 } }],
  });

  // The Heart of the Matter
  bot.questPlan(7699, {
    "56361": [{ farm: { item: 56361, monster: "Heart of Chaos", map: MAP, source: "temp", pickup: 56361 } }],
  });

  //  A Closer Look
  bot.questPlan(7700, {
    "56478": [{ farm: { item: 56478, monster: "Flying Fisheye", map: MAP, source: "temp", pickup: 56478 } }],
  }, { choice: 0 });

  bot.notify("Shadows of Chaos: Laguna Beach complete");
}
