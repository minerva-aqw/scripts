/// name: Arcana Invoker - Card 20
/// desc: Judgement's Absolution (85489): Trumpet, Judgment Tonic 20, Enchanted Lance of Doom Reborn, Minos' Sentence 20, merged at 2434 in arcana.
///
/// The lance half is Friday the 13th content, and the tonic is alchemy stock.
/// Off-season the shop refuses and the run stops naming it.

const CARD = 85489;
const CARD_NAME = "20 - Judgement's Absolution";

// The lance is two turns of the same row: a Lance of Doom Reborn (30 whispers)
// and then the enchanted one (30 more).
const SHADOW = "shadowbattleon";
const SHADOW_SHOP = 2347;
const WHISPER_QUESTS = [9421, 9422];
const WHISPER = 80694;

// The Judgment Tonic is alchemy academy stock paid for with 500k vouchers.
const ALCHEMY = "alchemyacademy";
const TONIC_SHOP = 2114;
const VOUCHER_500K = "Gold Voucher 500k";

function whispers(need: number): void {
  const legs = [{ monster: "*", map: SHADOW, count: 5, cell: "r7" }];
  farmQuestMaterial(9421, WHISPER, need, 0, legs);
}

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
  bot.notify("Arcana Invoker: card 20 already held");
} else {
  drop("Trumpet", 1, "astraviajudge", "*", "r5");

  if (bag("Judgment Tonic") < 20) {
    // One 500k voucher a tonic on the voucher row, only for what is missing.
    const tonics = 20 - bag("Judgment Tonic");
    needGold("arcana invoker card 20", tonics * 500000);
    stock(395, ALCHEMY, VOUCHER_500K, tonics);
    stock(TONIC_SHOP, ALCHEMY, "Judgment Tonic", 20);
  }

  if (bag("Enchanted Lance of Doom Reborn") < 1) {
    // Both rungs sit in the Friday the 13th shop; off-season the row refuses.
    // A resume that already holds the plain lance skips its thirty whispers.
    if (bag("Lance of Doom Reborn") < 1) {
      whispers(30);
      merge(SHADOW_SHOP, SHADOW, "Lance of Doom Reborn");
    }
    whispers(30);
    merge(SHADOW_SHOP, SHADOW, "Enchanted Lance of Doom Reborn");
    if (bag("Enchanted Lance of Doom Reborn") < 1) {
      stopRun("arcana invoker: Enchanted Lance of Doom Reborn did not merge at " + SHADOW_SHOP);
    }
  }

  drop("Minos' Sentence", 20, "judgement", "*", "r9");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 20 did not merge at 2434");
  bot.notify("Arcana Invoker: card 20 merged");
}
