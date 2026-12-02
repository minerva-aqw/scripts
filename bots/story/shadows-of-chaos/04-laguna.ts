/// name: Shadows of Chaos - Laguna
/// desc: Complete the Laguna chapter: the ship, Captain Laguna and the Chaos Amulet.

const MAP = "laguna";
// The saga's own progression slot (357); LAST is the value this chapter ends on.
const LAST = 7712;

if (!bot.quest(LAST).done()) {
  // Fight the Crew
  bot.questPlan(7702, {
    "56646": [{ farm: { item: 56646, monster: "ShadowChaos Brigand", map: MAP, source: "temp", pickup: 56646 } }],
  });

  // Reach the Ship
  bot.questPlan(7703, {
    "56647": [{ gather: { id: 7675, map: MAP } }],
  });

  // Get the Bombs
  bot.questPlan(7704, {
    "56648": [{ farm: { item: 56648, monster: "ShadowChaos Gunner", map: MAP, source: "temp", pickup: 56648 } }],
  });

  // Blow 'er Up!
  bot.questPlan(7705, {
    "56650": [{ gather: { id: 7676, map: MAP } }],
    "56649": [{ farm: { item: 56649, monster: "ShadowChaos Gunner", map: MAP, source: "temp", pickup: 56649 } }],
  });

  // Defeat the Captain
  bot.questPlan(7706, {
    "56652": [{ farm: { item: 56652, monster: "Captain Laguna", map: MAP, source: "temp", pickup: 56652 } }],
  });

  // More Pirates
  bot.questPlan(7707, {
    "56653": [{ farm: { item: 56653, monster: "ShadowChaos Brigand", map: MAP, source: "temp", pickup: 56653 } }],
  });

  // Steal for Scouts
  bot.questPlan(7708, {
    "56654": [{ farm: { item: 56654, monster: "Chaos Roe", map: MAP, source: "temp", pickup: 56654 } }],
  });

  // Make them Work
  bot.questPlan(7709, {
    "56655": [{ farm: { item: 56655, monster: "Chaos Burrower", map: MAP, source: "temp", pickup: 56655 } }],
  });

  // Find the Amulet
  bot.questPlan(7710, {
    "56657": [{ gather: { id: 7678, map: MAP } }],
    "56656": [{ farm: { item: 56656, monster: "ShadowChaos Brigand", map: MAP, source: "temp", pickup: 56656 } }],
  });

  // Retrieve the Amulet
  bot.questPlan(7711, {
    "56658": [{ farm: { item: 56658, monster: "Writhing Chaos", map: MAP, source: "temp", pickup: 56658 } }],
  });

  // Snack Time
  bot.questPlan(7712, {
    "56660": [{ farm: { item: 56660, monster: "Chaos Roe", map: MAP, source: "temp", pickup: 56660 } }],
  }, { choice: 0 });

  bot.notify("Shadows of Chaos: Laguna complete");
}
