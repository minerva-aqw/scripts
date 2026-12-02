/// name: Arcana Invoker - Card 6
/// desc: The Lovers' Embrace (85461): Love Token 666, Time Heart 166, Storm Heart 6, Mercutio's Heart 66, merged at 2434 in arcana.

const CARD = 85461;
const CARD_NAME = "6 - The Lovers' Embrace";

/// A material the merge wants. The item id is not in any offline index, so the
/// name is handed to the engine, which learns the id from the client's own
/// lookup or the floor entry that carries it.
/// `bag(name)`: the backpack count of one material, zero when absent.
function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, notify: name + " {held}/{qty}" });
}

if (heldQty(CARD) > 0) {
  bot.notify("Arcana Invoker: card 6 already held");
} else {
  drop("Love Token", 666, "Platinum Mech Dragon", "battlewedding");
  drop("Time Heart", 166, "Vorefax", "portalmazec");
  drop("Storm Heart", 6, "Valsarian", "pride");
  drop("Mercutio's Heart", 66, "Mercutio", "mercutio");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (heldQty(CARD) < 1) stopRun("arcana invoker: card 6 did not merge at 2434");
  bot.notify("Arcana Invoker: card 6 merged");
}
