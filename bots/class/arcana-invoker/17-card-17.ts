/// name: Arcana Invoker - Card 17
/// desc: Star's Hope (85483): Star Scrap 500, Rising Star Token 116, Dark Stars, Star Sapphire Fragment 17, merged at 2434 in arcana.

const CARD = 85483;
const CARD_NAME = "17 - The Star's Hope";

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
  bot.notify("Arcana Invoker: card 17 already held");
} else {
  drop("Star Scrap", 500, "starsinc", "*", "r9");
  drop("Rising Star Token", 116, "herolobby", "*");
  drop("Dark Stars", 1, "deadlines", "*", "r10");
  drop("Star Sapphire Fragment", 17, "skytower", "*", "r3");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 17 did not merge at 2434");
  bot.notify("Arcana Invoker: card 17 merged");
}
