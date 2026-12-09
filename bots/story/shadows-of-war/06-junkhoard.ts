/// name: Junkhoard
/// desc: Complete Junkhoard, the sixth chapter of the Shadows of War saga: magpies, junk golems, the forge and Magpie Junk Heap.

const HOARD = "junkhoard";
const LAST = 6960;

const MAGPIE = 48884;
const PARTS = 48885;
const SPARK = 48886;
const METAL = 48887;
const FLAME = 48888;
const COAL = 48890;
const ELEMENTAL = 48891;
const TROVE = 48892;
const TRACKER = 48893;
const CHAKRAM = 48895;

// Slot 304 42-53. Two map objects (the forge and the chakram) and the rest are
// two-monster drops: the junk golems and the magpies carry every row.
// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Junkhoard: already complete (quest " + LAST + ")");
if (!bot.quest(LAST).done()) {
  if (!bot.quest(6949).done()) bot.questPlan(6949, {
    "48884": [{ farm: { item: MAGPIE, monster: "Magpie", map: HOARD, source: "temp", pickup: MAGPIE } }],
  });

  if (!bot.quest(6950).done()) bot.questPlan(6950, {
    "48885": [{ farm: { item: PARTS, monster: "Junk Golem", map: HOARD, source: "temp", pickup: PARTS } }],
  });

  if (!bot.quest(6951).done()) bot.questPlan(6951, {
    "48886": [
      { farm: { item: SPARK, monster: "Portal Manifestation", map: HOARD, source: "temp", pickup: SPARK } },
    ],
  });

  if (!bot.quest(6952).done()) bot.questPlan(6952, {
    "48887": [{ farm: { item: METAL, monster: "Junk Golem", map: HOARD, source: "temp", pickup: METAL } }],
  });

  if (!bot.quest(6953).done()) bot.questPlan(6953, {
    "48888": [
      { farm: { item: FLAME, monster: "Portal Manifestation", map: HOARD, source: "temp", pickup: FLAME } },
    ],
  });

  if (!bot.quest(6954).done()) bot.questPlan(6954, {
    "48889": [{ gather: { id: 6497, map: HOARD } }],
  });

  if (!bot.quest(6955).done()) bot.questPlan(6955, {
    "48890": [{ farm: { item: COAL, monster: "Magpie", map: HOARD, source: "temp", pickup: COAL } }],
  });

  if (!bot.quest(6956).done()) bot.questPlan(6956, {
    "48891": [
      { farm: { item: ELEMENTAL, monster: "Coal Elemental", map: HOARD, source: "temp", pickup: ELEMENTAL } },
    ],
  });

  if (!bot.quest(6957).done()) bot.questPlan(6957, {
    "48892": [{ farm: { item: TROVE, monster: "Magpie", map: HOARD, source: "temp", pickup: TROVE } }],
  });

  if (!bot.quest(6958).done()) bot.questPlan(6958, {
    "48893": [{ farm: { item: TRACKER, monster: "Junk Golem", map: HOARD, source: "temp", pickup: TRACKER } }],
  });

  if (!bot.quest(6959).done()) bot.questPlan(6959, {
    "48894": [{ gather: { id: 6498, map: HOARD } }],
  });

  if (!bot.quest(6960).done()) bot.questPlan(6960, {
    "48895": [
      { farm: { item: CHAKRAM, monster: "Magpie Junk Heap", map: HOARD, source: "temp", pickup: CHAKRAM } },
    ],
  });

  bot.notify("Junkhoard: chakram back");
}
