/// name: Arcana Invoker - Card 19
/// desc: Sun's Optimism (85487): Golden Sun Seal 190, Sun Zone Chit 190, Armor of the Sun, The Sun's Enlightenment 19, merged at 2434 in arcana.

const CARD = 85487;
const CARD_NAME = "19 - The Sun's Optimism";

// Quest 9252 offers one, three, five or seven chits a turn-in; the seventh row
// is the only one worth 190 of them.
const CHIT_QUEST = 9252;
const CHIT = 77988;
const CHIT_ROW = 3;
const SUN_ZONE = "sunlightzone";

// Armor of the Sun is 60 tokens at 892 in thirdspell.
const SPELL_SHOP = 892;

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
  bot.notify("Arcana Invoker: card 19 already held");
} else {
  drop("Golden Sun Seal", 190, "titanattack", "*", "r4a", 1800);

  farmQuestMaterial(CHIT_QUEST, CHIT, 190, CHIT_ROW, [
    { monster: "*", map: SUN_ZONE, count: 10, cell: "r8" },
    { monster: "*", map: SUN_ZONE, count: 10, cell: "r9" },
    { monster: "*", map: SUN_ZONE, count: 1, cell: "r10" },
  ]);

  if (bag("Armor of the Sun") < 1) {
    drop("Thirdspell Token", 60, "thirdspell", "*", "r2");
    merge(SPELL_SHOP, "thirdspell", "Armor of the Sun");
    if (bag("Armor of the Sun") < 1) stopRun("arcana invoker: Armor of the Sun did not merge at " + SPELL_SHOP);
  }

  // Quest 8256 (slot 376, value 29) is what opens the castle room's own spawn.
  openQuestSlot("arcana invoker card 19", 376, 29);
  drop("The Sun's Enlightenment", 19, "astraviacastle", "*", "r11", 1800);
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 19 did not merge at 2434");
  bot.notify("Arcana Invoker: card 19 merged");
}
