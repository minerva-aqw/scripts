/// name: Apprentice of Awe
/// desc: Finish The Dawn of Lore, then buy all four Apprentice of Awe pieces from Trissa.

const MAP = "museum";
const SHOP = 1994;
const DAWN = 8035;
const LEVEL = 25;

// Edvard is in lycanwar only while Dracowerepyre (567, slot 26 value 22) reads
// as reached; the reference script raises that before the kill.
const LYCAN_SLOT = 26;
const LYCAN_VALUE = 22;

const ARMOR = 58177;
const HOOD = 58178;
const SCARF = 58179;
const ARMBLADES = 58180;
const SET = [ARMOR, HOOD, SCARF, ARMBLADES];

const FILLS: QuestPlanHandlers = {
  // Block Head is a helm, so it lands in the backpack, not the temp bag.
  "1121": [{ farm: { item: 1121, monster: "Stone Golem", map: "cornelis" } }],
  "60665": [{ farm: { item: 60665, monster: "Chaos Egg", cell: "r3", map: "uppercity", source: "temp" } }],
  "60666": [{ farm: { item: 60666, monster: "Edvard", cell: "Boss", map: "lycanwar", source: "temp" } }],
  "60667": [{ farm: { item: 60667, monster: "O-dokuro", map: "odokuro", source: "temp" } }],
};

function owns(item: number): boolean {
  const record = bot.itemState(item) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

function dawnOfLore(): void {
  if (bot.quest(DAWN).done()) return;
  requireLevel("apprentice of awe", LEVEL);
  openQuestSlot("apprentice of awe", LYCAN_SLOT, LYCAN_VALUE);
  bot.questPlan(DAWN, FILLS);
}

function buySet(): void {
  let reached = false;
  for (let i = 0; i < SET.length; i += 1) {
    const item = SET[i];
    if (owns(item)) continue;

    // A shop answers only in its own map. The index loop is deliberate: an
    // `owns` call inside filter/map/forEach runs under a native frame and the
    // engine refuses to park there ("this call cannot be suspended").
    if (!reached) {
      bot.travel(MAP);
      reached = true;
    }

    const trade = bot.buyItemState(SHOP, item, 1) as {
      status: string;
      moved: number;
      after: number;
      limit: number;
    };
    if (trade.moved < 1) {
      stopRun("apprentice of awe: shop " + SHOP + " answered " + trade.status + " for item " + item);
    }
  }
}

dawnOfLore();
buySet();
bot.notify("Apprentice of Awe: set in the bag");
