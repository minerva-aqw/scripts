/// name: Lia Tara Hill
/// desc: Complete the Lia Tara Hill chapter of the Age of Ruin saga.

const MAP = "liatarahill";
const LAST = 9814;

if (!bot.quest(LAST).done()) {

  if (!bot.quest(9805).done()) bot.questPlan(9805, {
    "86878": [
      { farm: { item: 86878, monster: "Undead Garde", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9806).done()) bot.questPlan(9806, {
    "86879": [
      { farm: { item: 86879, monster: "Garde Wraith", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9807).done()) bot.questPlan(9807, {
    "86880": [
      { farm: { item: 86880, monster: "Undead Garde", map: MAP, source: "temp" } },
    ],
    "86881": [
      { farm: { item: 86881, monster: "Garde Wraith", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9808).done()) bot.questPlan(9808, {
    "86882": [{ gather: { id: 13364, map: MAP } }],
    "86883": [{ gather: { id: 13365, map: MAP } }],
  });

  if (!bot.quest(9809).done()) bot.questPlan(9809, {
    "86884": [
      { farm: { item: 86884, monster: "King Duncan", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9810).done()) bot.questPlan(9810, {
    "86885": [
      { farm: { item: 86885, monster: "Undead Garde", map: MAP, source: "temp" } },
    ],
    "86886": [
      { farm: { item: 86886, monster: "Garde Wraith", map: MAP, source: "temp" } },
    ],
    "86887": [{ gather: { id: 13368, map: MAP } }],
  });

  if (!bot.quest(9811).done()) bot.questPlan(9811, {
    "86888": [
      { farm: { item: 86888, monster: "Ice Guardian", map: MAP, source: "temp" } },
    ],
    "86889": [{ gather: { id: 13366, map: MAP } }],
  });

  if (!bot.quest(9812).done()) bot.questPlan(9812, {
    "86890": [
      { farm: { item: 86890, monster: "Skye Cailleach", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9813).done()) bot.questPlan(9813, {
    "86891": [
      { farm: { item: 86891, monster: "Ice Guardian", map: MAP, source: "temp" } },
    ],
    "86892": [
      { farm: { item: 86892, monster: "Skye Cailleach", map: MAP, source: "temp" } },
    ],
    "86893": [{ gather: { id: 13367, map: MAP } }],
  });

  if (!bot.quest(9814).done()) bot.questPlan(9814, {
    "86894": [
      { farm: { item: 86894, monster: "Warden Illaria", map: MAP, source: "temp" } },
    ],
  });

  bot.notify("Lia Tara Hill complete");
}
