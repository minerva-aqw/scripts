/// name: Arcana Invoker - Card 16
/// desc: The Tower's Upheaval (85481): Earth Stone 500, Dragon Runestone 20, Arcangrove Tower House, Nevanna's Revelation 16, merged at 2434 in arcana.

const CARD = 85481;
const CARD_NAME = "16 - The Tower's Upheaval";

// Quest 3317 pays two Earth Stones per turn-in.
const EARTH_QUEST = 3317;
const EARTH_STONE = 22317;

// The alchemy academy sells both halves of a Dragon Runestone: a 100k voucher,
// then the rune itself for it. Twenty runes are two million gold.
const ALCHEMY = "alchemyacademy";
const ALCHEMY_SHOP = 395;
const VOUCHER_100K = 62749;
const RUNESTONE = 7679;

// Arcangrove Tower House is four lines of material at 1729 in buyhouse.
const HOUSE = "buyhouse";
const HOUSE_SHOP = 1729;
const BLUEPRINT_SHOP = 214;
const BUILDING_QUEST = 6915;
const FOUNDATION_QUEST = 6916;
const DECOR_QUEST = 6917;

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 16 already held");
} else {
  farmQuestMaterial(EARTH_QUEST, EARTH_STONE, 500, 0, [
    { monster: "Earth Elemental", map: "fableforest", count: 5 },
    { monster: "Undead Satyr", map: "fableforest", count: 5 },
  ]);

  if (heldQty(RUNESTONE) < 20) {
    needGold("arcana invoker card 16", 20 * 100000);
    buyStock(ALCHEMY_SHOP, ALCHEMY, VOUCHER_100K, "Gold Voucher 100k", 20);
    buyStock(ALCHEMY_SHOP, ALCHEMY, RUNESTONE, "Dragon Runestone", 20);
  }

  if (bag("Arcangrove Tower House") < 1) {
    // The blueprint is Arcangrove rep shop stock, not a drop.
    buyStock(BLUEPRINT_SHOP, "arcangrove", "Arcangrove Blueprint", "Arcangrove Blueprint", 1);
    farmQuestMaterial(BUILDING_QUEST, 48755, 25, 0, [
      { monster: "Treeant", map: "farm", count: 5 },
      { monster: "Rhison", map: "bloodtusk", count: 1 },
      { monster: "ProtoSartorium", map: "crashsite", count: 10 },
    ]);
    farmQuestMaterial(FOUNDATION_QUEST, 48756, 25, 0, [
      { monster: "Zardman Fisher", map: "river", count: 5 },
      { monster: "Balboa", map: "dwarfprison", count: 3 },
      { monster: "Earth Elemental", map: "dragonplane", count: 1 },
      { monster: "Fire Elemental", map: "gilead", count: 3 },
    ]);
    farmQuestMaterial(DECOR_QUEST, 48757, 15, 0, [
      { monster: "Scarecrow", map: "farm", count: 5 },
      { monster: "Window", map: "undergroundlabb", count: 5 },
      { monster: "Can of Paint", map: "goose", count: 5 },
    ]);
    buyStock(HOUSE_SHOP, HOUSE, "Arcangrove Tower House", "Arcangrove Tower House", 1);
    if (bag("Arcangrove Tower House") < 1) stopRun("arcana invoker: Arcangrove Tower House did not merge at " + HOUSE_SHOP);
  }

  drop("Nevanna's Revelation", 16, "Nevanna", "gaiazor");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 16 did not merge at 2434");
  bot.notify("Arcana Invoker: card 16 merged");
}
