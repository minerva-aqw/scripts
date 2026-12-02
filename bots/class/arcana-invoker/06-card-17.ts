/// name: Arcana Invoker - Card 17
/// desc: The Star's Hope (85483): Star Scrap 500, Rising Star Token 116, Dark Stars 1, Star Sapphire Fragment 17, merged at 2434 in arcana.

const CARD = 85483;
const CARD_NAME = "17 - The Star's Hope";

/// `bag(name)`: the backpack count of one material, zero when absent.
function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, notify: name + " {held}/{qty}" });
}

if (heldQty(CARD) > 0) {
  bot.notify("Arcana Invoker: card 17 already held");
} else {
  drop("Star Scrap", 500, "Star Sprites", "starsinc");
  drop("Rising Star Token", 116, "Training Partner", "herolobby");
  drop("Dark Stars", 1, "Eternal Dragon", "deadlines");
  drop("Star Sapphire Fragment", 17, "Star Sapphire", "skytower");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (heldQty(CARD) < 1) stopRun("arcana invoker: card 17 did not merge at 2434");
  bot.notify("Arcana Invoker: card 17 merged");
}
