/// name: Shadows of Chaos - Brightforest
/// desc: Complete the Brightforest chapter: the oils and the incense.

const MAP = "brightforest";
// The saga's own progression slot (368); LAST is the value this chapter ends on.
const LAST = 7758;

if (!bot.quest(LAST).done()) {
  // Blood and Ashes
  bot.questPlan(7756, {
    "57220": [{ farm: { item: 57220, monster: "Shadow Flame", map: MAP, source: "temp", pickup: 57220 } }],
    "57219": [{ farm: { item: 57219, monster: "Shadowflame Scout", map: MAP, source: "temp", pickup: 57219 } }],
  });

  // Drink and Fight
  bot.questPlan(7757, {
    "57221": [{ farm: { item: 57221, monster: "Shadowflame Scout", map: MAP, source: "temp", pickup: 57221 } }],
  });

  // Oooommm
  bot.questPlan(7758, {
    "57222": [{ gather: { id: 7754, map: MAP } }],
    "57223": [{ gather: { id: 7755, map: MAP } }],
  });

  bot.notify("Shadows of Chaos: Brightforest complete");
}
