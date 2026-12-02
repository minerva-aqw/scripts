/// name: Arcana Invoker - Card 1
/// desc: Magician's Desire (85452): Staff of Inversion, BattleMage Armor, Nightlocke War Staff, Calamitous Warlic's Tome, merged at 2434 in arcana.

const CARD = 85452;
const CARD_NAME = "1 - The Magician's Desire";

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
  bot.notify("Arcana Invoker: card 1 already held");
} else {
  // Escherion is untargetable while his staff stands, so the staff is a blocker:
  // it preempts the fight at any time and its death never counts, which leaves
  // Escherion as the only kill the mission is counting.
  if (bag("Staff of Inversion") < 1) {
    bot.farm({
      itemName: "Staff of Inversion",
      qty: 1,
      monster: "Escherion",
      blockers: ["Staff of Inversion"],
      map: "escherion",
      // The same screen the forge and Blade of Awe bots fight him on.
      cell: "Boss",
      timeout: 1800,
      noProgressTimeout: 0,
      notify: "Staff of Inversion {held}/{qty}",
    });
  }

  // BattleMage Armor is 100,000 gold at 749 in castleroof, gated on Swordhaven
  // 10. It is bought by name: 12773 in the reference script is the shop row's
  // own id, not the item's, and buyItemState wants the item.
  requireRank("arcana invoker", "Swordhaven", 10);
  merge(749, "castleroof", "BattleMage Armor");

  drop("Nightlocke War Staff", 1, "aqw3d", "Nightlocke Staff", "r13");
  drop("Calamitous Warlic's Tome", 1, "ruinedcrown", "Calamitous Warlic", "r10");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 1 did not merge at 2434");
  bot.notify("Arcana Invoker: card 1 merged");
}
