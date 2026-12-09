/// name: Junkheap
/// desc: Complete Junkheap, the seventh chapter of the Shadows of War saga: the rifts, Niknak's rescue, the wounded and the portal home.

const HEAP = "junkheap";
const HOARD = "junkhoard";
const LAST = 6974;

const SQUISHED = 48963;
const TINY = 48964;
const KEY = 48967;
const SHADOWS = 48969;
const PLANK = 48970;
const POTION = 48971;
const SALVE = 48972;
const FRUIT = 48974;
const CANTEEN = 48975;
const INK = 48976;
const BRUISER = 48977;
const YULGAR = 48978;

// Slot 304 54-67. The last step is a map object back in Junkhoard, so the
// chapter does not end on its own map.
// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Junkheap: already complete (quest " + LAST + ")");
if (!bot.quest(LAST).done()) {
  if (!bot.quest(6961).done()) bot.questPlan(6961, {
    "48962": [{ gather: { id: 6500, qty: 5, map: HEAP } }],
  });

  if (!bot.quest(6962).done()) bot.questPlan(6962, {
    "48963": [{ farm: { item: SQUISHED, monster: "Magpie", map: HEAP, source: "temp", pickup: SQUISHED } }],
  });

  if (!bot.quest(6963).done()) bot.questPlan(6963, {
    "48964": [
      { farm: { item: TINY, monster: "Tiny Manifestation", map: HEAP, source: "temp", pickup: TINY } },
    ],
    "48965": [{ gather: { id: 6501, map: HEAP } }],
  });

  if (!bot.quest(6964).done()) bot.questPlan(6964, {
    "48966": [{ gather: { id: 6502, map: HEAP } }],
  });

  if (!bot.quest(6965).done()) bot.questPlan(6965, {
    "48968": [{ gather: { id: 6503, map: HEAP } }],
    "48967": [
      { farm: { item: KEY, monster: "Shadowflame Scout", map: HEAP, source: "temp", pickup: KEY } },
    ],
  });

  if (!bot.quest(6966).done()) bot.questPlan(6966, {
    "48969": [{ farm: { item: SHADOWS, monster: "Shadow Imp", map: HEAP, source: "temp", pickup: SHADOWS } }],
  });

  if (!bot.quest(6967).done()) bot.questPlan(6967, {
    "48970": [{ farm: { item: PLANK, monster: "Dark Treeant", map: HEAP, source: "temp", pickup: PLANK } }],
  });

  // One imp pays both the salve and the potion counts.
  if (!bot.quest(6968).done()) bot.questPlan(6968, {
    "48972": [{ farm: { item: SALVE, monster: "Shadow Imp", map: HEAP, source: "temp", pickup: SALVE } }],
    "48971": [{ farm: { item: POTION, monster: "Shadow Imp", map: HEAP, source: "temp", pickup: POTION } }],
  });

  if (!bot.quest(6969).done()) bot.questPlan(6969, {
    "48973": [{ gather: { id: 6504, map: HEAP } }],
  });

  if (!bot.quest(6970).done()) bot.questPlan(6970, {
    "48974": [{ farm: { item: FRUIT, monster: "Dark Treeant", map: HEAP, source: "temp", pickup: FRUIT } }],
    "48975": [
      { farm: { item: CANTEEN, monster: "Shadowflame Scout", map: HEAP, source: "temp", pickup: CANTEEN } },
    ],
  });

  if (!bot.quest(6971).done()) bot.questPlan(6971, {
    "48976": [{ farm: { item: INK, monster: "Shadow Imp", map: HEAP, source: "temp", pickup: INK } }],
  });

  if (!bot.quest(6972).done()) bot.questPlan(6972, {
    "48977": [
      { farm: { item: BRUISER, monster: "Shadowflame Bruiser", map: HEAP, source: "temp", pickup: BRUISER } },
    ],
  });

  if (!bot.quest(6973).done()) bot.questPlan(6973, {
    "48978": [
      { farm: { item: YULGAR, monster: "Shadowflame Yulgar", map: HEAP, source: "temp", pickup: YULGAR } },
    ],
  });

  if (!bot.quest(6974).done()) bot.questPlan(6974, {
    "48979": [{ gather: { id: 6505, map: HOARD } }],
  });

  bot.notify("Junkheap: back through the portal");
}
