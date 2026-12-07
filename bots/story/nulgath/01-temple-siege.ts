/// name: Temple Siege
/// desc: Complete the Temple Siege chapter of Nulgath's birthday event.

const MAP = "templesiege";
const LAST = 9067;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(9058).done()) bot.questPlan(9058, {
    "75697": [{ farm: { item: 75697, monster: "Light Elemental", map: MAP, source: "temp" } }],
    "75698": [{ gather: { id: 11129, map: MAP } }],
  });
  if (!bot.quest(9059).done()) bot.questPlan(9059, {
    "75699": [{ farm: { item: 75699, monster: "Overdriven Paladin", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9060).done()) bot.questPlan(9060, {
    "75700": [{ farm: { item: 75700, monster: "Overdriven Paladin", map: MAP, source: "temp" } }],
    "75701": [{ farm: { item: 75701, monster: "Light Elemental", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9061).done()) bot.questPlan(9061, {
    "75702": [{ gather: { id: 11130, map: MAP } }],
    "75703": [{ gather: { id: 11131, map: MAP } }],
    "75704": [{ gather: { id: 11132, map: MAP } }],
  });
  if (!bot.quest(9062).done()) bot.questPlan(9062, {
    "75705": [{ farm: { item: 75705, monster: "Overdriven Paladin", map: MAP, source: "temp" } }],
    "75706": [{ farm: { item: 75706, monster: "Light Elemental", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9063).done()) bot.questPlan(9063, {
    "75707": [{ gather: { id: 11133, map: MAP } }],
    "75708": [{ gather: { id: 11134, map: MAP } }],
  });
  if (!bot.quest(9064).done()) bot.questPlan(9064, {
    "75709": [{ farm: { item: 75709, monster: "Doomed Beast", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9065).done()) bot.questPlan(9065, {
    "75710": [{ farm: { item: 75710, monster: "Doomed Troll", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9066).done()) bot.questPlan(9066, {
    "75711": [{ farm: { item: 75711, monster: "Doomed Beast", map: MAP, source: "temp" } }],
    "75712": [{ farm: { item: 75712, monster: "Doomed Troll", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9067).done()) bot.questPlan(9067, {
    "75713": [
      { farm: { item: 75713, monster: "Doomed Oblivion", map: MAP, source: "temp", timeout: 600 } },
    ],
  });
  bot.notify("Temple Siege complete");
}
