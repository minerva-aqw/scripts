/// name: Arcana Invoker - Card 14
/// desc: Temperance's Frugality (85477): Celestial Wings of Guiding, Blessed Coffee Cup, Northern Crown 10, Azkorath's Wing 14, merged at 2434 in arcana.

const CARD = 85477;
const CARD_NAME = "14 - Temperance's Frugality";

// Celestial Wings of Guiding is 100 Infernal Tokens at 132 in lostruins.
const RUINS = "lostruins";
const RUINS_SHOP = 132;

// Quest 5405 Holy Roast pays the cup on its second row.
const COFFEE_QUEST = 5405;
const COFFEE = 36618;
const COFFEE_ROW = 1;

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
  bot.notify("Arcana Invoker: card 14 already held");
} else {
  if (bag("Celestial Wings of Guiding") < 1) {
    drop("Infernal Token", 100, RUINS, "*", "r5");
    merge(RUINS_SHOP, RUINS, "Celestial Wings of Guiding");
    if (bag("Celestial Wings of Guiding") < 1) {
      stopRun("arcana invoker: Celestial Wings of Guiding did not merge at " + RUINS_SHOP);
    }
  }

  farmQuestMaterial(COFFEE_QUEST, COFFEE, 1, COFFEE_ROW, [
    { monster: "Oasis Monkey", map: "sandsea", count: 1 },
  ]);

  drop("Northern Crown", 10, "snowmore", "*", "r7");
  drop("Azkorath's Wing", 14, "infernalspire", "*", "r16", 1800);
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 14 did not merge at 2434");
  bot.notify("Arcana Invoker: card 14 merged");
}
