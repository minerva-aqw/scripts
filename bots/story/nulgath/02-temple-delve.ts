/// name: Temple Delve
/// desc: Complete the Temple Delve chapter of Nulgath's birthday event.

const MAP = "templedelve";
const LAST = 9089;

if (!bot.quest(LAST).done()) {
  if (!bot.quest(9080).done()) bot.questPlan(9080, {
    "75956": [{ farm: { item: 75956, monster: "Overdriven Paladin", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9081).done()) bot.questPlan(9081, {
    "75957": [{ farm: { item: 75957, monster: "Doomed Troll", map: MAP, source: "temp" } }],
    "75958": [{ gather: { id: 11160, map: MAP } }],
    "75959": [{ gather: { id: 11161, map: MAP } }],
  });
  if (!bot.quest(9082).done()) bot.questPlan(9082, {
    "75960": [{ farm: { item: 75960, monster: "Doomed Beast", map: MAP, source: "temp" } }],
    "75961": [{ gather: { id: 11162, map: MAP } }],
  });
  if (!bot.quest(9083).done()) bot.questPlan(9083, {
    "75962": [{ farm: { item: 75962, monster: "Delirious Elemental", map: MAP, source: "temp" } }],
    "75963": [{ farm: { item: 75963, monster: "Infested Nation", map: MAP, source: "temp" } }],
    "75964": [{ gather: { id: 11163, map: MAP } }],
  });
  if (!bot.quest(9084).done()) bot.questPlan(9084, {
    "75965": [{ farm: { item: 75965, monster: "Infested Nation", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9085).done()) bot.questPlan(9085, {
    "75966": [{ farm: { item: 75966, monster: "Delirious Elemental", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9086).done()) bot.questPlan(9086, {
    "75967": [{ gather: { id: 11164, map: MAP } }],
    "75968": [{ gather: { id: 11165, map: MAP } }],
  });
  if (!bot.quest(9087).done()) bot.questPlan(9087, {
    "75969": [{ farm: { item: 75969, monster: "Delirious Elemental", map: MAP, source: "temp" } }],
    "75970": [{ gather: { id: 11166, map: MAP } }],
    "75971": [{ gather: { id: 11167, map: MAP } }],
  });
  if (!bot.quest(9088).done()) bot.questPlan(9088, {
    "75972": [{ farm: { item: 75972, monster: "Delirious Elemental", map: MAP, source: "temp" } }],
    "75973": [{ farm: { item: 75973, monster: "Infested Nation", map: MAP, source: "temp" } }],
  });
  if (!bot.quest(9089).done()) bot.questPlan(9089, {
    "75974": [
      { farm: { item: 75974, monster: "Doomed Fiend", map: MAP, source: "temp", timeout: 600 } },
    ],
  });
  bot.notify("Temple Delve complete");
}
