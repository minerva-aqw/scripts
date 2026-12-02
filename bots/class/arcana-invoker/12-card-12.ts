/// name: Arcana Invoker - Card 12
/// desc: Hanged Man's Discernment (85473): Chained Rune Bonebreakers, Noble Sacrifice, The Answer, Astero's Insight 12, merged at 2434 in arcana.

const CARD = 85473;
const CARD_NAME = "12 - The Hanged Man's Discernment";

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
  bot.notify("Arcana Invoker: card 12 already held");
} else {
  drop("Chained Rune Bonebreakers", 1, "archportal", "*", "r8");
  drop("Noble Sacrifice", 1, "necrodungeon", "*", "r22");
  drop("The Answer", 1, "battlefowl", "Zeuster Projection");
  drop("Astero's Insight", 12, "fortressdelve", "Astero", "r12");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 12 did not merge at 2434");
  bot.notify("Arcana Invoker: card 12 merged");
}
