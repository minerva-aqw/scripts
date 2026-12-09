/// name: Blacksea Keep
/// desc: Complete Blacksea Keep, the fifth chapter of the Shadows of War saga: keys, chests, the spell and First Mate Bloodbone.

const KEEP = "blackseakeep";
const LAST = 6896;

const KEY = 48541;
const SHADOW = 48543;
const PRIVATEER = 48544;
const PICKS = 48545;
const BOOTY = 48547;
const REAGENTS = 48548;
const MAGE = 48549;
const PITCH = 48551;
const EYE = 48553;

// Slot 304 31-41. Four map objects (the chests, the door, the lamps, the
// bonfire) mixed with the keep's drops.
// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Blacksea Keep: already complete (quest " + LAST + ")");
if (!bot.quest(LAST).done()) {
  if (!bot.quest(6886).done()) bot.questPlan(6886, {
    "48541": [
      { farm: { item: KEY, monster: "Blacksea Scallywag", map: KEEP, source: "temp", pickup: KEY } },
    ],
  });

  if (!bot.quest(6887).done()) bot.questPlan(6887, {
    "48542": [{ gather: { id: 6446, qty: 6, map: KEEP } }],
    "48543": [
      { farm: { item: SHADOW, monster: "Pure Darkness", map: KEEP, source: "temp", pickup: SHADOW } },
    ],
  });

  if (!bot.quest(6888).done()) bot.questPlan(6888, {
    "48544": [
      { farm: { item: PRIVATEER, monster: "Blacksea Privateer", map: KEEP, source: "temp", pickup: PRIVATEER } },
    ],
  });

  if (!bot.quest(6889).done()) bot.questPlan(6889, {
    "48545": [
      { farm: { item: PICKS, monster: "Blacksea Scallywag", map: KEEP, source: "temp", pickup: PICKS } },
    ],
  });

  if (!bot.quest(6890).done()) bot.questPlan(6890, {
    "48546": [{ gather: { id: 6448, map: KEEP } }],
  });

  if (!bot.quest(6891).done()) bot.questPlan(6891, {
    "48547": [
      { farm: { item: BOOTY, monster: "Blacksea Privateer", map: KEEP, source: "temp", pickup: BOOTY } },
    ],
  });

  // One mage pays both the reagents and the compliant mage.
  if (!bot.quest(6892).done()) bot.questPlan(6892, {
    "48548": [
      { farm: { item: REAGENTS, monster: "BlackSea Pirate Mage", map: KEEP, source: "temp", pickup: REAGENTS } },
    ],
    "48549": [
      { farm: { item: MAGE, monster: "BlackSea Pirate Mage", map: KEEP, source: "temp", pickup: MAGE } },
    ],
  });

  if (!bot.quest(6893).done()) bot.questPlan(6893, {
    "48550": [{ gather: { id: 6449, qty: 7, map: KEEP } }],
  });

  if (!bot.quest(6894).done()) bot.questPlan(6894, {
    "48551": [
      { farm: { item: PITCH, monster: "Blacksea Privateer", map: KEEP, source: "temp", pickup: PITCH } },
    ],
  });

  if (!bot.quest(6895).done()) bot.questPlan(6895, {
    "48552": [{ gather: { id: 6450, qty: 8, map: KEEP } }],
  });

  if (!bot.quest(6896).done()) bot.questPlan(6896, {
    "48553": [
      { farm: { item: EYE, monster: "First Mate Bloodbone", map: KEEP, source: "temp", pickup: EYE } },
    ],
  });

  bot.notify("Blacksea Keep: Bloodbone down");
}
