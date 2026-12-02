/// name: Arcana Invoker - Card 11
/// desc: Strength's Fortitude (85471): Enchanted Martial Artist's Gi, Strong Axe of Golmoth, Fortitude Tonic 11, Strong Drag's Intact Wing 11, merged at 2434 in arcana.

const CARD = 85471;
const CARD_NAME = "11 - Strength's Fortitude";

// Two sub-merges, both fed by one cell each of their own map.
const SLAYIN = "superslayin";
const SLAYIN_SHOP = 2321;
const PALACE = "dreampalace";
const PALACE_SHOP = 1961;

// The Fortitude Tonic is alchemy academy stock paid for with 500k vouchers.
const ALCHEMY = "alchemyacademy";
const TONIC_SHOP = 2116;
const VOUCHER_500K = "Gold Voucher 500k";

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
  bot.notify("Arcana Invoker: card 11 already held");
} else {
  if (bag("Enchanted Martial Artist's Gi") < 1) {
    drop("Martial Artist's Gi", 1, SLAYIN, "*", "r4");
    drop("Dragon Orb", 10, SLAYIN, "*", "r4");
    drop("Fatal Lily", 25, SLAYIN, "*", "r3");
    drop("Pockey Ball", 25, SLAYIN, "*", "r2");
    needGold("arcana invoker card 11", 4 * 25000);
    stock(SLAYIN_SHOP, SLAYIN, "Gold Voucher 25k", 4);
    merge(SLAYIN_SHOP, SLAYIN, "Enchanted Martial Artist's Gi");
    if (bag("Enchanted Martial Artist's Gi") < 1) {
      stopRun("arcana invoker: Enchanted Martial Artist's Gi did not merge at " + SLAYIN_SHOP);
    }
  }

  if (bag("Strong Axe of Golmoth") < 1) {
    drop("Axe of Golmoth", 1, PALACE, "*", "r5");
    drop("Scales of Golmoth", 15, PALACE, "*", "r5");
    drop("Token of Fire", 20, PALACE, "*", "r2");
    merge(PALACE_SHOP, PALACE, "Strong Axe of Golmoth");
    if (bag("Strong Axe of Golmoth") < 1) {
      stopRun("arcana invoker: Strong Axe of Golmoth did not merge at " + PALACE_SHOP);
    }
  }

  if (bag("Fortitude Tonic") < 11) {
    // Two 500k vouchers a tonic, so twenty-two of them.
    const tonics = 11 - bag("Fortitude Tonic");
    needGold("arcana invoker card 11", tonics * 2 * 500000);
    stock(TONIC_SHOP, ALCHEMY, VOUCHER_500K, tonics * 2);
    stock(TONIC_SHOP, ALCHEMY, "Fortitude Tonic", 11);
  }

  drop("Strong Drag's Intact Wing", 11, "dracocon", "Strong Drag", "r14");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 11 did not merge at 2434");
  bot.notify("Arcana Invoker: card 11 merged");
}
