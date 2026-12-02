/// name: Arcana Invoker - Card 9
/// desc: Hermit's Solitude (85467): Fa's Gamer Fuel 99, ARTX 3090 Controller, Soulseeker's Grim Hood, Nothing's Solus 999, merged at 2434 in arcana.

const CARD = 85467;
const CARD_NAME = "9 - The Hermit's Solitude";

/// Backpack count of a card, a material or a reward.
function bag(id: number | string): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

/// One monster drop, skipped once the character owns the floor. A banked stack
/// counts as owned, so a full bag does not send the bot back to the floor for
/// a material it already has.
function drop(name: string, qty: number, map: string, monster: string, cell?: string, timeout?: number): void {
  if (bag(name) >= qty) return;
  if ((bot.itemState(name) as { banked?: string }).banked === "present") {
    bot.ensureItemState(name, qty);
    if (bag(name) >= qty) return;
  }
  const spec: {
    itemName: string;
    qty: number;
    monster: string;
    map: string;
    cell?: string;
    timeout?: number;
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
  if (timeout) spec.timeout = timeout;
  bot.farm(spec);
}

/// One shop row bought up to a floor. A stack already in the bag is not paid
/// for twice, so a re-run after a failed merge does not burn gold.
function stock(shop: number, map: string, item: string | number, qty: number): void {
  const short = qty - bag(item);
  if (short <= 0) return;
  merge(shop, map, item, short);
}

/// One merge row. A shop is only served in its own map, and the materials have
/// to be in the bag before the row is bought.
function merge(shop: number, map: string, item: string | number, qty?: number): void {
  buyStock(shop, map, item, String(item), qty === undefined ? 1 : qty);
}


if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 9 already held");
} else {
  drop("Fa's Gamer Fuel", 99, "garden", "Fa", "r11", 1800);
  drop("ARTX 3090 Controller", 1, "mverse", "Major Mushroom", "r2");
  drop("Soulseeker's Grim Hood", 1, "marsh2", "Soulseeker", "End", 1800);
  drop("Nothing's Solus", 999, "pocketdimension", "Nothing", undefined, 1800);
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 9 did not merge at 2434");
  bot.notify("Arcana Invoker: card 9 merged");
}
