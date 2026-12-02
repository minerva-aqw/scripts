/// name: Arcana Invoker - Card 14
/// desc: Temperance's Frugality (85477): Celestial Wings of Guiding, Blessed Coffee Cup, Northern Crown 10, Azkorath's Wing 14, merged at 2434 in arcana.

const CARD = 85477;
const CARD_NAME = "14 - Temperance's Frugality";

// Celestial Wings of Guiding is 100 Infernal Tokens at 132 in celestialrealm.
const REALM = "celestialrealm";
const REALM_SHOP = 132;

// Quest 5405 Holy Roast pays the cup as its second row.
const COFFEE_QUEST = 5405;
const COFFEE = 36618;
const COFFEE_ROW = 1;

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 14 already held");
} else {
  if (bag("Celestial Wings of Guiding") < 1) {
    drop("Infernal Token", 100, "Fallen Knight", REALM);
    buyStock(REALM_SHOP, REALM, "Celestial Wings of Guiding", "Celestial Wings of Guiding", 1);
    if (bag("Celestial Wings of Guiding") < 1) {
      stopRun("arcana invoker: Celestial Wings of Guiding did not merge at " + REALM_SHOP);
    }
  }

  if (bag(COFFEE) < 1) {
    farmQuestMaterial(COFFEE_QUEST, COFFEE, 1, COFFEE_ROW, [
      { monster: "Oasis Monkey", map: "sandsea", count: 1 },
    ]);
  }

  drop("Northern Crown", 10, "Jon S'NOOOOOOO", "snowmore");
  drop("Azkorath's Wing", 14, "Azkorath", "infernalspire");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 14 did not merge at 2434");
  bot.notify("Arcana Invoker: card 14 merged");
}
