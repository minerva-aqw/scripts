/// name: Arcana Invoker - Card 1
/// desc: Magician's Desire (85452): Staff of Inversion, BattleMage Armor, Nightlocke War Staff, Calamitous Warlic's Tome, merged at 2434 in arcana.

const CARD = 85452;
const CARD_NAME = "1 - The Magician's Desire";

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
  // 10. The shop carries the name twice — a 500 AC copy and the gold one the
  // merge wants — so the row is resolved by its stock record (the engine picks
  // the gold row, `bCoins: 0`) and gated on that item id. 12773 in the
  // reference script is the shop row's own id, not the item's.
  requireRank("arcana invoker", "Swordhaven", 10);
  bot.travel("castleroof");
  const armor = bot.shopState(749, "BattleMage Armor") as {
    stock: string;
    item: { id: number } | null;
  };
  if (!armor.item) stopRun("arcana invoker: shop 749 carries no BattleMage Armor");
  if (bag(armor.item.id) < 1) {
    needGold("arcana invoker card 1", 100000);
    merge(749, "castleroof", armor.item.id);
  }

  drop("Nightlocke War Staff", 1, "aqw3d", "Nightlocke Staff", "r13");
  drop("Calamitous Warlic's Tome", 1, "ruinedcrown", "Calamitous Warlic", "r10");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 1 did not merge at 2434");
  bot.notify("Arcana Invoker: card 1 merged");
}
