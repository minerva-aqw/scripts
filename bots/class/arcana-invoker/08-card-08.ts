/// name: Arcana Invoker - Card 8
/// desc: Justice's Righteousness (85465): Ouroboros Scale 88, Libran Scales, Akriloth's Scale 888, ArchFiend DragonKnight's Scale 8, merged at 2434 in arcana.

const CARD = 85465;
const CARD_NAME = "8 - Justice's Righteousness";

// Quest 9443 Cocooned Gold pays one scale a turn-in, and its three pieces are a
// different monster each; the two camlan bosses share the r9 screen.
const SCALE_QUEST = 9443;
const SCALE = 81030;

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
  bot.notify("Arcana Invoker: card 8 already held");
} else {
  farmQuestMaterial(SCALE_QUEST, SCALE, 88, 0, [
    { monster: "Bellona", map: "camlan", count: 1, cell: "r9" },
    { monster: "Sleih", map: "camlan", count: 1, cell: "r9" },
    { monster: "Metamorphosis Maw", map: "camlan", count: 1 },
  ]);

  drop("Libran Scales", 1, "lightoviacave", "Imbalanced Mage");
  drop("Akriloth's Scale", 888, "shadowstrike", "Sepulchuroth", undefined, 1800);
  drop("ArchFiend DragonKnight's Scale", 8, "underlair", "ArchFiend DragonKnight", "r3", 1800);
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 8 did not merge at 2434");
  bot.notify("Arcana Invoker: card 8 merged");
}
