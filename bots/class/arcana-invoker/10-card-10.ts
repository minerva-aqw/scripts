/// name: Arcana Invoker - Card 10
/// desc: Wheel of Fortune's Destiny (85469): Lucky Pet, Second Chance Coin 10, Treasure Chest 250, Ultra Lobthulu's Fortune 100, merged at 2434 in arcana.

const CARD = 85469;
const CARD_NAME = "10 - Wheel of Fortune's Destiny";

// Quest 7781 I heard you like Gacha pays a Second Chance Coin as its last reward
// row, and each turn-in eats one Gachapon Coin from the onsen shop.
const GACHA_QUEST = 7781;
const GACHA_COIN = 57419;
const SECOND_CHANCE = 57421;
const SECOND_CHANCE_ROW = 21;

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
  bot.notify("Arcana Invoker: card 10 already held");
} else {
  drop("Lucky Pet", 1, "pilgrimage", "Lucky", "r11");

  // One coin per turn-in, so the ten of them are bought up front and the legs are
  // only the bone.
  if (heldQty(SECOND_CHANCE) < 10) {
    needGold("arcana invoker card 10", 10 * 1000);
    merge(1926, "onsen", GACHA_COIN, 10);
    farmQuestMaterial(GACHA_QUEST, SECOND_CHANCE, 10, SECOND_CHANCE_ROW, [
      { monster: "Skello Kitty", map: "yokaigrave", count: 1 },
    ]);
  }

  drop("Treasure Chest", 250, "icestormunder", "*", "r2");
  // A raid boss: one fight can outlast the default ceiling.
  if (bag("Ultra Lobthulu's Fortune") < 100) {
    bot.farm({
      itemName: "Ultra Lobthulu's Fortune",
      qty: 100,
      monster: "Ultra Lobthulhu",
      map: "ultralob",
      timeout: 1800,
      noProgressTimeout: 0,
      notify: "Ultra Lobthulu's Fortune {held}/{qty}",
    });
  }
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 10 did not merge at 2434");
  bot.notify("Arcana Invoker: card 10 merged");
}
