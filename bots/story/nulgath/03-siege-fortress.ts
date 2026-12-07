/// name: Siege Fortress
/// desc: Complete the Siege Fortress chapter of Nulgath's birthday event.

const MAP = "siegefortress";
const LAST = 9143;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(9134).done()) bot.questPlan(9134, {
    "76790": [{ farm: { item: 76790, monster: "Legion Dreadmarch", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9135).done()) bot.questPlan(9135, {
    "76791": [{ farm: { item: 76791, monster: "Legion Dread Knight", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9136).done()) bot.questPlan(9136, {
    "76792": [{ gather: { id: 11312, map: MAP } }],
    "76793": [{ gather: { id: 11313, map: MAP } }],
  });
  if (!bot.quest(9137).done()) bot.questPlan(9137, {
    "76794": [{ farm: { item: 76794, monster: "Legion Dread Knight", map: MAP, source: "temp" } }],
    "76795": [{ farm: { item: 76795, monster: "Legion Dreadmarch", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9138).done()) bot.questPlan(9138, {
    "76796": [{ farm: { item: 76796, monster: "Shadow Traitor", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9139).done()) bot.questPlan(9139, {
    "76797": [{ farm: { item: 76797, monster: "Shadow Traitor", map: MAP, source: "temp" } }],
    "76798": [{ gather: { id: 11314, map: MAP } }],
  });
  if (!bot.quest(9140).done()) bot.questPlan(9140, {
    "76800": [{ farm: { item: 76800, monster: "Enslaved Elemental", map: MAP, source: "temp" } }],
    "76799": [{ gather: { id: 11315, map: MAP } }],
  });
  if (!bot.quest(9141).done()) bot.questPlan(9141, {
    "76801": [{ farm: { item: 76801, monster: "Shadow Traitor", map: MAP, source: "temp" } }],
    "76802": [{ farm: { item: 76802, monster: "Enslaved Elemental", map: MAP, source: "temp" } }],
    "76803": [{ gather: { id: 11316, map: MAP } }],
  });
  if (!bot.quest(9142).done()) bot.questPlan(9142, {
    "76804": [
      { farm: { item: 76804, monster: "Enslaved Astero", map: MAP, source: "temp", timeout: 600 } },
    ],
  });
  if (!bot.quest(9143).done()) bot.questPlan(9143, {
    "76805": [
      { farm: { item: 76805, monster: "Dage the Evil", map: MAP, source: "temp", timeout: 600 } },
    ],
  });
  bot.notify("Siege Fortress complete");
}
