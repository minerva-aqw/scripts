/// name: Arcana Invoker - Card 16
/// desc: Tower's Upheaval (85481): Earth Stone 500, Dragon Runestone 20, Arcangrove Tower House, Nevanna's Revelation 16, merged at 2434 in arcana.

const CARD = 85481;
const CARD_NAME = "16 - The Tower's Upheaval";

// Quest 3317 pays two Earth Stones a turn-in.
const EARTH_QUEST = 3317;
const EARTH_STONE = 22317;

// The alchemy academy sells both halves of a Dragon Runestone: a 100k voucher,
// then the rune itself for it. Twenty runes are two million gold.
const ALCHEMY = "alchemyacademy";
const ALCHEMY_SHOP = 395;
const VOUCHER_100K = 62749;

// Arcangrove Tower House is four lines of material at 1729 in buyhouse.
const HOUSE = "buyhouse";
const HOUSE_SHOP = 1729;
const BLUEPRINT_SHOP = 214;
const BUILDING_QUEST = 6915;
const FOUNDATION_QUEST = 6916;
const DECOR_QUEST = 6917;

/// Backpack count of a card, a material or a reward.
function bag(id: number | string): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

/// One monster drop, skipped once the bag already holds the floor.
function drop(name: string, qty: number, map: string, monster: string, cell?: string): void {
  if (bag(name) >= qty) return;
  const spec: {
    itemName: string;
    qty: number;
    monster: string;
    map: string;
    cell?: string;
    noProgressTimeout: number;
    notify: string;
  } = {
    itemName: name,
    qty: qty,
    monster: monster,
    map: map,
    noProgressTimeout: 0,
    notify: name + " {held}/{qty}",
  };
  if (cell) spec.cell = cell;
  bot.farm(spec);
}

/// One merge row. A shop is only served in its own map, and the materials have
/// to be in the bag before the row is bought.
function merge(shop: number, map: string, item: string | number, qty?: number): void {
  buyStock(shop, map, item, String(item), qty === undefined ? 1 : qty);
}


if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 16 already held");
} else {
  farmQuestMaterial(EARTH_QUEST, EARTH_STONE, 500, 0, [
    { monster: "Earth Elemental", map: "fableforest", count: 5, cell: "r2" },
    { monster: "Undead Satyr", map: "fableforest", count: 5, cell: "r2" },
  ]);

  if (bag("Dragon Runestone") < 20) {
    needGold("arcana invoker card 16", 20 * 100000);
    merge(ALCHEMY_SHOP, ALCHEMY, VOUCHER_100K, 20);
    // By name: 7679 in the reference script is the shop row's id, not the item's.
  merge(ALCHEMY_SHOP, ALCHEMY, "Dragon Runestone", 20);
  }

  if (bag("Arcangrove Tower House") < 1) {
    // The blueprint is Arcangrove rep shop stock, not a drop.
    merge(BLUEPRINT_SHOP, "arcangrove", "Arcangrove Blueprint");
    farmQuestMaterial(BUILDING_QUEST, 48755, 25, 0, [
      { monster: "*", map: "farm", count: 5, cell: "End" },
      { monster: "*", map: "bloodtusk", count: 1, cell: "r3" },
      { monster: "*", map: "crashsite", count: 10, cell: "Boss" },
    ]);
    farmQuestMaterial(FOUNDATION_QUEST, 48756, 25, 0, [
      { monster: "*", map: "river", count: 5, cell: "Field1" },
      { monster: "*", map: "stalagbite", count: 3 },
      { monster: "*", map: "gilead", count: 1, cell: "r4" },
      { monster: "*", map: "gilead", count: 3, cell: "r4" },
    ]);
    farmQuestMaterial(DECOR_QUEST, 48757, 15, 0, [
      { monster: "*", map: "farm", count: 5, cell: "Crop1" },
      { monster: "*", map: "goose", count: 5, cell: "r6" },
      { monster: "*", map: "undergroundlabb", count: 5 },
    ]);
    merge(HOUSE_SHOP, HOUSE, "Arcangrove Tower House");
    if (bag("Arcangrove Tower House") < 1) {
      stopRun("arcana invoker: Arcangrove Tower House did not merge at " + HOUSE_SHOP);
    }
  }

  drop("Nevanna's Revelation", 16, "gaiazor", "*", "r7");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 16 did not merge at 2434");
  bot.notify("Arcana Invoker: card 16 merged");
}
