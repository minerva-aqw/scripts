/// name: Arcana Invoker - Card 9
/// desc: The Hermit's Solitude (85467): Fa's Gamer Fuel 99, ARTX 3090 Controller 1, Soulseeker's Grim Hood 1, Nothing's Solus 999, merged at 2434 in arcana.

const CARD = 85467;
const CARD_NAME = "9 - The Hermit's Solitude";

/// `bag(name)`: the backpack count of one material, zero when absent.
function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, notify: name + " {held}/{qty}" });
}

if (heldQty(CARD) > 0) {
  bot.notify("Arcana Invoker: card 9 already held");
} else {
  drop("Fa's Gamer Fuel", 99, "Fa", "garden");
  drop("ARTX 3090 Controller", 1, "Major Mushroom", "mverse");
  drop("Soulseeker's Grim Hood", 1, "Soulseeker", "marsh2");
  drop("Nothing's Solus", 999, "Nothing", "pocketdimension");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (heldQty(CARD) < 1) stopRun("arcana invoker: card 9 did not merge at 2434");
  bot.notify("Arcana Invoker: card 9 merged");
}
