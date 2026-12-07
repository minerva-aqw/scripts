/// name: Shadows of Chaos - Chaos Amulet
/// desc: Complete the Chaos Amulet chapter: the Shadow Medals and Goldun.

const MAP = "chaosamulet";
// The saga's own progression slot (357); LAST is the value this chapter ends on.
const LAST = 7688;

if (!bot.quest(LAST).done()) {
  // Shadow Medals
  if (!bot.quest(7685).done()) bot.questPlan(7685, {
    "56344": [{ farm: { item: 56344, monster: "Shadowflame Scout", map: MAP, source: "temp", pickup: 56344 } }],
  }, { choice: 0 });

  // Mega Shadow Medals
  if (!bot.quest(7686).done()) bot.questPlan(7686, {
    "56343": [{ farm: { item: 56343, monster: "Shadowflame Scout", map: MAP, source: "temp", pickup: 56343 } }],
  }, { choice: 0 });

  // Defeat Goldun
  if (!bot.quest(7687).done()) bot.questPlan(7687, {
    "56345": [{ farm: { item: 56345, monster: "Goldun", map: MAP, source: "temp", pickup: 56345 } }],
  });

  // Goldun Wants Revenge
  if (!bot.quest(7688).done()) bot.questPlan(7688, {
    "56345": [{ farm: { item: 56345, monster: "Goldun", map: MAP, source: "temp", pickup: 56345 } }],
    "56346": [{ farm: { item: 56346, monster: "Shadowflame Berserker", map: MAP, source: "temp", pickup: 56346 } }],
  }, { choice: 0 });

  bot.notify("Shadows of Chaos: Chaos Amulet complete");
}
