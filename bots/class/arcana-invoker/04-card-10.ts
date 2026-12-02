/// name: Arcana Invoker - Card 10
/// desc: Wheel of Fortune's Destiny (85469): Lucky Pet 1, Second Chance Coin 10, Treasure Chest 250, Ultra Lobthulu's Fortune 100, merged at 2434 in arcana.

const CARD = 85469;
const CARD_NAME = "10 - Wheel of Fortune's Destiny";

// Quest 7781 I heard you like Gacha pays a Second Chance Coin as its last reward
// row, and each turn-in eats one Gachapon Coin from the onsen shop.
const GACHA_QUEST = 7781;
const GACHA_COIN = 57419;
const SECOND_CHANCE = 57421;
const SECOND_CHANCE_ROW = 21;

/// `bag(name)`: the backpack count of one material, zero when absent.
function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, notify: name + " {held}/{qty}" });
}

if (heldQty(CARD) > 0) {
  bot.notify("Arcana Invoker: card 10 already held");
} else {
  drop("Lucky Pet", 1, "Lucky", "pilgrimage");

  // One coin per turn-in, so the ten of them are bought up front and the legs
  // are only the bone.
  if (heldQty(SECOND_CHANCE) < 10) {
    buyStock(1926, "onsen", GACHA_COIN, "Gachapon Coin", 10);
    farmQuestMaterial(GACHA_QUEST, SECOND_CHANCE, 10, SECOND_CHANCE_ROW, [
      { monster: "Skello Kitty", map: "yokaigrave", count: 1 },
    ]);
  }

  drop("Treasure Chest", 250, "*", "finalbattle");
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

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (heldQty(CARD) < 1) stopRun("arcana invoker: card 10 did not merge at 2434");
  bot.notify("Arcana Invoker: card 10 merged");
}
