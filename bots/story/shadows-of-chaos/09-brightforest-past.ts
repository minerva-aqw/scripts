/// name: Shadows of Chaos - Brightforest Past
/// desc: Complete the Brightforest Past chapter, up to Iadoa.

const MAP = "brightforestpast";
// The saga's own progression slot (368); LAST is the value this chapter ends on.
const LAST = 7766;

if (!bot.quest(LAST).done()) {
  // Slay the Wraiths
  if (!bot.quest(7759).done()) bot.questPlan(7759, {
    "57224": [{ farm: { item: 57224, monster: "Time Wraith", map: MAP, source: "temp", pickup: 57224 } }],
  });

  // Spacetime
  if (!bot.quest(7760).done()) bot.questPlan(7760, {
    "57226": [{ gather: { id: 7753, map: MAP } }],
    "57225": [{ farm: { item: 57225, monster: "Spacetime Energy", map: MAP, source: "temp", pickup: 57225 } }],
  });

  // Find Khasaanda
  if (!bot.quest(7761).done()) bot.questPlan(7761, {
    "57227": [{ gather: { id: 7756, map: MAP } }],
  });

  // Find the Heart
  if (!bot.quest(7762).done()) bot.questPlan(7762, {
    "57228": [{ farm: { item: 57228, monster: "Undead Minion", map: MAP, source: "temp", pickup: 57228 } }],
  });

  // Ooh, That Smell
  if (!bot.quest(7763).done()) bot.questPlan(7763, {
    "57229": [{ farm: { item: 57229, monster: "Undead Minion", map: MAP, source: "temp", pickup: 57229 } }],
  });

  // So Twisted
  if (!bot.quest(7764).done()) bot.questPlan(7764, {
    "57230": [{ farm: { item: 57230, monster: "Twisted Treeant", map: MAP, source: "temp", pickup: 57230 } }],
  });

  // Purifying Flames
  if (!bot.quest(7765).done()) bot.questPlan(7765, {
    "57232": [{ gather: { id: 7757, map: MAP } }],
    "57231": [{ farm: { item: 57231, monster: "Treeant", map: MAP, source: "temp", pickup: 57231 } }],
  });

  // Return to Iadoa
  if (!bot.quest(7766).done()) bot.questPlan(7766, {
    "57233": [{ gather: { id: 7758, map: MAP } }],
  });

  bot.notify("Shadows of Chaos: Brightforest Past complete");
}
