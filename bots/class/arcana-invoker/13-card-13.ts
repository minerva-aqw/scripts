/// name: Arcana Invoker - Card 13
/// desc: Death's Mortality (85475): Death's Oversight 10, Death Pit Arena Medal 250, Enchanted DeathKnight, Super Death's Scythe Fragment 13, merged at 2434 in arcana.

const CARD = 85475;
const CARD_NAME = "13 - Death's Mortality";

// Enchanted DeathKnight is 60 Bonecastle Tokens at 1242 in bonecastle.
const BONE = "bonecastle";
const BONE_SHOP = 1242;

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
  bot.notify("Arcana Invoker: card 13 already held");
} else {
  drop("Death's Oversight", 10, "shadowattack", "Death", "Boss", 1800);
  drop("Death Pit Arena Medal", 250, "deathpit", "*", "r15");

  if (bag("Enchanted DeathKnight") < 1) {
    drop("Bonecastle Token", 60, BONE, "*", "r25");
    merge(BONE_SHOP, BONE, "Enchanted DeathKnight");
    if (bag("Enchanted DeathKnight") < 1) stopRun("arcana invoker: Enchanted DeathKnight did not merge at " + BONE_SHOP);
  }

  drop("Super Death's Scythe Fragment", 13, "superdeath", "*", "r13", 1800);
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 13 did not merge at 2434");
  bot.notify("Arcana Invoker: card 13 merged");
}
