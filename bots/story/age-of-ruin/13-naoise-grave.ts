/// name: Naoise Grave
/// desc: Complete the Naoise Grave chapter of the Age of Ruin saga.

const MAP = "naoisegrave";
const LAST = 9777;

if (!bot.quest(LAST).done()) {

  if (!bot.quest(9768).done()) bot.questPlan(9768, {
    "86472": [{ gather: { id: 13296, map: MAP } }],
    "86471": [
      { farm: { item: 86471, monster: "Bananach Raven", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9769).done()) bot.questPlan(9769, {
    "86473": [
      { farm: { item: 86473, monster: "Energy Elemental", map: MAP, source: "temp" } },
    ],
    "86474": [{ gather: { id: 13297, map: MAP } }],
  });

  if (!bot.quest(9774).done()) bot.questPlan(9774, {
    "86476": [{ gather: { id: 13299, map: MAP } }],
    "86475": [{ gather: { id: 13298, map: MAP } }],
  });

  if (!bot.quest(9770).done()) bot.questPlan(9770, {
    "86477": [
      { farm: { item: 86477, monster: "Energy Elemental", map: MAP, source: "temp" } },
    ],
    "86478": [
      { farm: { item: 86478, monster: "Bananach Raven", map: MAP, source: "temp" } },
    ],
    "86479": [{ gather: { id: 13300, map: MAP } }],
  });

  if (!bot.quest(9771).done()) bot.questPlan(9771, {
    "86480": [
      { farm: { item: 86480, monster: "Ice Guardian", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9772).done()) bot.questPlan(9772, {
    "86481": [
      { farm: { item: 86481, monster: "Bone Dragonling", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9773).done()) bot.questPlan(9773, {
    "86482": [
      { farm: { item: 86482, monster: "Warden Iseul", map: MAP, source: "temp" } },
    ],
    "86483": [{ gather: { id: 13301, map: MAP } }],
  });

  if (!bot.quest(9775).done()) bot.questPlan(9775, {
    "86484": [
      { farm: { item: 86484, monster: "Ice Guardian", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9776).done()) bot.questPlan(9776, {
    "86485": [
      { farm: { item: 86485, monster: "Bone Dragonling", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9777).done()) bot.questPlan(9777, {
    "86486": [
      { farm: { item: 86486, monster: "Volgritian", map: MAP, source: "temp" } },
    ],
  });

  bot.notify("Naoise Grave complete");
}
