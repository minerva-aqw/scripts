/// name: Shadowlord Keep
/// desc: Complete Shadowlord Keep, the second chapter of the Shadows of War saga: nine quests through the keep and out the portal.

const KEEP = "shadowlordkeep";
const STREAM = "timestream";
const LAST = 6864;

const MINION = 48344;
const GUNPOWDER = 48346;
const TORCH = 48347;
const CLOTH = 48348;
const CREATURES = 48350;
const POTION = 48351;
const STRAY = 48352;
const GUARD = 48354;

// Slot 304 8-16. The chapter's map objects are its own gates (the cave-in, the
// fuse, the field, the portal), so each is a gather step on this chapter's map.
// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Shadowlord Keep: already complete (quest " + LAST + ")");
if (!bot.quest(LAST).done()) {
  if (!bot.quest(6856).done()) bot.questPlan(6856, {
    "48344": [
      { farm: { item: MINION, monster: "Shadow Gunner", map: KEEP, source: "temp", pickup: MINION } },
    ],
    "48345": [{ gather: { id: 6390, map: KEEP } }],
  });

  if (!bot.quest(6857).done()) bot.questPlan(6857, {
    "48346": [
      { farm: { item: GUNPOWDER, monster: "Shadow Gunner", map: KEEP, source: "temp", pickup: GUNPOWDER } },
    ],
  });

  if (!bot.quest(6858).done()) bot.questPlan(6858, {
    "48348": [{ farm: { item: CLOTH, monster: "Shadow Mage", map: KEEP, source: "temp", pickup: CLOTH } }],
    "48347": [{ farm: { item: TORCH, monster: "Shadow Mage", map: KEEP, source: "temp", pickup: TORCH } }],
  });

  if (!bot.quest(6859).done()) bot.questPlan(6859, {
    "48349": [{ gather: { id: 6391, map: KEEP } }],
  });

  if (!bot.quest(6860).done()) bot.questPlan(6860, {
    "48350": [
      { farm: { item: CREATURES, monster: "Shadow Imp", map: KEEP, source: "temp", pickup: CREATURES } },
    ],
  });

  if (!bot.quest(6861).done()) bot.questPlan(6861, {
    "48351": [
      { farm: { item: POTION, monster: "Shadow Mage", map: KEEP, source: "temp", pickup: POTION } },
    ],
  });

  if (!bot.quest(6862).done()) bot.questPlan(6862, {
    "48352": [
      { farm: { item: STRAY, monster: "Stray Energy", map: KEEP, source: "temp", pickup: STRAY } },
    ],
    "48353": [{ gather: { id: 6392, map: KEEP } }],
  });

  if (!bot.quest(6863).done()) bot.questPlan(6863, {
    "48354": [
      { farm: { item: GUARD, monster: "Portal Guard", map: KEEP, source: "temp", pickup: GUARD } },
    ],
  });

  // The portal itself is in the Timestream room, which is why the chapter's
  // last step travels out of the keep.
  if (!bot.quest(6864).done()) bot.questPlan(6864, {
    "48355": [{ gather: { id: 6393, map: STREAM } }],
  });

  bot.notify("Shadowlord Keep: portal open");
}
