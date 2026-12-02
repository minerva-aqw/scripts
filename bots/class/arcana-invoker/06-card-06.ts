/// name: Arcana Invoker - Card 6
/// desc: Lovers' Embrace (85461): Love Token 666, Time Heart 166, Storm Heart 6, Mercutio's Heart 66, merged at 2434 in arcana.

const CARD = 85461;
const CARD_NAME = "6 - The Lovers' Embrace";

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
  bot.notify("Arcana Invoker: card 6 already held");
} else {
  drop("Love Token", 666, "battlewedding", "Platinum Mech Dragon");
  drop("Time Heart", 166, "portalmazez", "Vorefax", "r25");
  drop("Storm Heart", 6, "pride", "Valsarian", "r13");
  drop("Mercutio's Heart", 66, "mercutio", "Mercutio");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 6 did not merge at 2434");
  bot.notify("Arcana Invoker: card 6 merged");
}
