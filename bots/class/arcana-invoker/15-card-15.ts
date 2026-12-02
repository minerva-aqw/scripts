/// name: Arcana Invoker - Card 15
/// desc: Devilish Temptation (85479): Fiendish Outlaw, Fiendish Remains 50, Glass Horns, Fiend Champion's Spike 15, merged at 2434 in arcana.

const CARD = 85479;
const CARD_NAME = "15 - Devilish Temptation";

// Quest 9532 Carnage Delenda Est pays one Fiendish Remains a turn-in; its three
// pieces are three different voidrefuge screens.
const REMAINS_QUEST = 9532;
const REMAINS = 83197;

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
  bot.notify("Arcana Invoker: card 15 already held");
} else {
  drop("Fiendish Outlaw", 1, "fiendpast", "*", "r15");

  farmQuestMaterial(REMAINS_QUEST, REMAINS, 50, 0, [
    { monster: "*", map: "voidrefuge", count: 3, cell: "r2" },
    { monster: "*", map: "voidrefuge", count: 8, cell: "r4" },
    { monster: "*", map: "voidrefuge", count: 1, cell: "r5" },
  ]);

  drop("Glass Horns", 1, "ashfallcamp", "*", "r11");
  drop("Fiend Champion's Spike", 15, "originul", "*", "r8");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 15 did not merge at 2434");
  bot.notify("Arcana Invoker: card 15 merged");
}
