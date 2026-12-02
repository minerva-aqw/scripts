/// name: Arcana Invoker - Card 3
/// desc: Empress' Initiative (85455): Queen's Sage Scythe, ShadowFlame Empress, Fragment of the Queen 10, Empress' Finger's Ring 3, merged at 2434 in arcana.

const CARD = 85455;
const CARD_NAME = "3 - The Empress' Initiative";

// ShadowFlame Empress wants a Shadowed Empress, which is the same recipe again:
// 100 scraps and 8 vouchers each, so 200 scraps and 16 vouchers in total.
const BRIGHT = "brightforest";
const BRIGHT_SHOP = 1911;
const SCRAP_QUEST = 7768;
const SCRAP = 57237;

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
  bot.notify("Arcana Invoker: card 3 already held");
} else {
  // 200 Cysero's Cookies, off every monster in Cysero's Secret.
  drop("Cysero's Cookie", 200, "goose", "*");

  if (bag("ShadowFlame Empress") < 1) {
    farmQuestMaterial(SCRAP_QUEST, SCRAP, 200, 0, [
      { monster: "Shadowflame Scout", map: BRIGHT, count: 30 },
      { monster: "ShadowFlame Dragon", map: BRIGHT, count: 1 },
    ]);
    needGold("arcana invoker card 3", 16 * 25000);
    merge(BRIGHT_SHOP, BRIGHT, "Gold Voucher 25k", 16);
    merge(BRIGHT_SHOP, BRIGHT, "Shadowed Empress");
    merge(BRIGHT_SHOP, BRIGHT, "ShadowFlame Empress");
    if (bag("ShadowFlame Empress") < 1) {
      stopRun("arcana invoker: ShadowFlame Empress did not merge at " + BRIGHT_SHOP);
    }
  }

  // Quest 8094 is what the transformation room reads before it drops this.
  openQuestSlot("arcana invoker card 3", 405, 12);
  drop("Fragment of the Queen", 10, "transformation", "Queen of Monsters");
  // Empress' Finger is a single fixed spawn on the first observatory's screen.
  if (bag("Empress' Finger's Ring") < 3) {
    bot.farm({
      itemName: "Empress' Finger's Ring",
      qty: 3,
      monster: "Empress' Finger",
      map: "firstobservatory",
      noProgressTimeout: 0,
    });
  }
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 3 did not merge at 2434");
  bot.notify("Arcana Invoker: card 3 merged");
}
