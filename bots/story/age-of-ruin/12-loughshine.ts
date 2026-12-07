/// name: Loughshine
/// desc: Complete the Loughshine chapter of the Age of Ruin saga.

const MAP = "loughshine";
const LAST = 9764;

if (!bot.quest(LAST).done()) {

  if (!bot.quest(9755).done()) bot.questPlan(9755, {
    "86258": [
      { farm: { item: 86258, monster: "Skye Cailleach", map: MAP, source: "temp" } },
    ],
    "86259": [{ gather: { id: 13273, map: MAP } }],
  });

  if (!bot.quest(9756).done()) bot.questPlan(9756, {
    "86260": [
      { farm: { item: 86260, monster: "Scorched Elder Yew", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9757).done()) bot.questPlan(9757, {
    "86261": [{ gather: { id: 13274, map: MAP, qty: 5 } }],
    "86262": [{ gather: { id: 13275, map: MAP } }],
  });

  if (!bot.quest(9758).done()) bot.questPlan(9758, {
    "86264": [
      { farm: { item: 86264, monster: "Skye Cailleach", map: MAP, source: "temp" } },
    ],
    "86263": [
      { farm: { item: 86263, monster: "Scorched Elder Yew", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9759).done()) bot.questPlan(9759, {
    "86265": [{ gather: { id: 13276, map: MAP } }],
  });

  if (!bot.quest(9760).done()) bot.questPlan(9760, {
    "86266": [
      { farm: { item: 86266, monster: "Skye Executor", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9761).done()) bot.questPlan(9761, {
    "86268": [{ gather: { id: 13277, map: MAP } }],
    "86267": [
      { farm: { item: 86267, monster: "Energy Elemental", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9762).done()) bot.questPlan(9762, {
    "86269": [{ gather: { id: 13278, map: MAP, qty: 5 } }],
    "86270": [{ gather: { id: 13279, map: MAP } }],
  });

  if (!bot.quest(9763).done()) bot.questPlan(9763, {
    "86272": [
      { farm: { item: 86272, monster: "Skye Executor", map: MAP, source: "temp" } },
    ],
    "86273": [{ gather: { id: 13280, map: MAP } }],
    "86271": [
      { farm: { item: 86271, monster: "Energy Elemental", map: MAP, source: "temp" } },
    ],
  });

  if (!bot.quest(9764).done()) bot.questPlan(9764, {
    "86274": [
      { farm: { item: 86274, monster: "Warden Iseul", map: MAP, source: "temp" } },
    ],
  });

  bot.notify("Loughshine complete");
}
