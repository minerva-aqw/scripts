/// name: Arcana Invoker - Card 2
/// desc: High Priestess' Intuition (85453): Dishpan Cleric Costume, Chaotic Healer, Battle Cleric of the Dragon, Amia's Cult Secret 2, merged at 2434 in arcana.

const CARD = 85453;
const CARD_NAME = "2 - The High Priestess' Intuition";

const TEMPLE = "terminatemple";
const TEMPLE_SHOP = 2259;
const SIGIL_QUEST = 9215;
const SIGIL = 77674;
// Quest 9215 pays two sigils a turn-in on its fifth reward row.
const SIGIL_ROW = 4;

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
  bot.notify("Arcana Invoker: card 2 already held");
} else {
  drop("Dishpan Cleric Costume", 1, "cleric", "Chaos Dragon", "Frame3");
  // Chaotic Healer is stock at 891, and the shop only answers in newfinale.
  if (bag("Chaotic Healer") < 1) merge(891, "newfinale", "Chaotic Healer");
  drop("Amia's Cult Secret", 2, "fotia", "Amia the Cult Leader", "r6");

  // Battle Cleric of the Dragon: 16 vouchers, 90 sigils and 15 badges at 2259.
  if (bag("Battle Cleric of the Dragon") < 1) {
    drop("DragonGuard Badge", 15, TEMPLE, "Termina Defender");
    farmQuestMaterial(SIGIL_QUEST, SIGIL, 90, SIGIL_ROW, [
      { monster: "Termina Defender", map: TEMPLE, count: 8 },
    ]);
    needGold("arcana invoker card 2", 16 * 25000);
    stock(TEMPLE_SHOP, TEMPLE, "Gold Voucher 25k", 16);
    merge(TEMPLE_SHOP, TEMPLE, "Battle Cleric of the Dragon");
    if (bag("Battle Cleric of the Dragon") < 1) {
      stopRun("arcana invoker: Battle Cleric of the Dragon did not merge at " + TEMPLE_SHOP);
    }
  }
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 2 did not merge at 2434");
  bot.notify("Arcana Invoker: card 2 merged");
}
