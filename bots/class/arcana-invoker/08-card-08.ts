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
  bot.notify("Arcana Invoker: card 8 already held");
} else {
  farmQuestMaterial(SCALE_QUEST, SCALE, 88, 0, [
    { monster: "Bellona", map: "camlan", count: 1, cell: "r9" },
    { monster: "Sleih", map: "camlan", count: 1, cell: "r9" },
    { monster: "Metamorphosis Maw", map: "camlan", count: 1 },
  ]);

  drop("Libran Scales", 1, "lightoviacave", "Imbalanced Mage");
  drop("Akriloth's Scale", 888, "shadowstrike", "Sepulchuroth");
  drop("ArchFiend DragonKnight's Scale", 8, "underlair", "ArchFiend DragonKnight", "r3");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 8 did not merge at 2434");
  bot.notify("Arcana Invoker: card 8 merged");
}
