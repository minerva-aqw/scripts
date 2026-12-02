/// name: Arcana Invoker - Card 15
/// desc: Devilish Temptation (85479): Fiendish Outlaw 1, Fiendish Remains 50, Glass Horns 1, Fiend Champion's Spike 15, merged at 2434 in arcana.

const CARD = 85479;
const CARD_NAME = "15 - Devilish Temptation";

// Quest 9532 Carnage Delenda Est pays one Fiendish Remains per turn-in.
const REMAINS_QUEST = 9532;
const REMAINS = 83197;

/// `bag(name)`: the backpack count of one material, zero when absent.
function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, notify: name + " {held}/{qty}" });
}

if (heldQty(CARD) > 0) {
  bot.notify("Arcana Invoker: card 15 already held");
} else {
  drop("Fiendish Outlaw", 1, "Dage the Lich", "fiendpast");

  farmQuestMaterial(REMAINS_QUEST, REMAINS, 50, 0, [
    { monster: "Paladin Ascendant", map: "voidrefuge", count: 3 },
    { monster: "Nation Outrider", map: "voidrefuge", count: 8 },
    { monster: "Carnage", map: "voidrefuge", count: 1 },
  ]);

  drop("Glass Horns", 1, "Blackrawk", "ashfallcamp");
  drop("Fiend Champion's Spike", 15, "Fiend Champion", "originul");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (heldQty(CARD) < 1) stopRun("arcana invoker: card 15 did not merge at 2434");
  bot.notify("Arcana Invoker: card 15 merged");
}
