/// name: Arcana Invoker - Card 18
/// desc: Moon's Illusion (85485): Moon Rock Fragments 300, Blood Moon Warrior, Celestial Khopesh, The Moon's Reflection 18, merged at 2434 in arcana.
///
/// The Celestial Khopesh half is Mogloween content: its shop is the Book of
/// Lore's moonlight ladder, and off-season the run stops naming it.

const CARD = 85485;
const CARD_NAME = "18 - The Moon's Illusion";

// The khopesh ladder at 1175 in the Book of Lore wants a Khonsu Seal at every
// rung, so four of them: Moonlit, Great Moonlit, Lunar, Stellar, Celestial.
const KHOPESH_SHOP = 1175;
const SEAL = "Khonsu Seal";
const RUNGS = [
  "Moonlit Khopesh",
  "Great Moonlit Khopesh",
  "Lunar Khopesh",
  "Stellar Khopesh",
  "Celestial Khopesh",
];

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
  bot.notify("Arcana Invoker: card 18 already held");
} else {
  drop("Moon Rock Fragments", 300, "lunacove", "*", "r6");
  drop("Blood Moon Warrior", 1, "marchosiasfight", "*", "r2");

  if (bag("Celestial Khopesh") < 1) {
    // Every rung but the first eats a seal, and the first is the seasonal item
    // itself: off Mogloween the shop refuses and the run says so.
    drop(SEAL, 4, "cruxship", "*", "r13");
    bot.travel("bookoflore");
    for (const rung of RUNGS) {
      const bought = bot.buyItemState(KHOPESH_SHOP, rung, 1) as { ok: boolean; status: string };
      if (!bought.ok) {
        stopRun("arcana invoker: " + rung + " needs the Mogloween Book of Lore shop (" + bought.status + ")");
      }
    }
  }

  drop("The Moon's Reflection", 18, "astravia", "*", "r10");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 18 did not merge at 2434");
  bot.notify("Arcana Invoker: card 18 merged");
}
