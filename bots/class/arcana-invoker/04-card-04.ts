/// name: Arcana Invoker - Card 4
/// desc: Emperor's Authority (85457): King Klunk's Crown, Crowned Skull of Na'al, Zealous Crown, Lich Emperor's Catalyst 4, merged at 2434 in arcana.

const CARD = 85457;
const CARD_NAME = "4 - The Emperor's Authority";

// Zealous Crown is a merge at 1899 in stonewood: a Zealous Veil off Kalron the
// Cryptborg plus four Zealous Badges out of quest 7616.
const LEGACY_SHOP = 1899;
const STONE = "stonewood";
const BADGE_QUEST = 7616;
const BADGE = 55735;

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
  bot.notify("Arcana Invoker: card 4 already held");
} else {
  drop("King Klunk's Crown", 1, "evilwarnul", "Laken");

  // The Na'al badge sells at 2336 in infernalarena, and only after the arena.
  if (bag("Crowned Skull of Na'al") < 1) merge(2336, "infernalarena", "Crowned Skull of Na'al");

  if (bag("Zealous Crown") < 1) {
    drop("Zealous Veil", 1, "techdungeon", "Kalron the Cryptborg");
    farmQuestMaterial(BADGE_QUEST, BADGE, 4, 0, [
      { monster: "Kalron the Cryptborg", map: "techdungeon", count: 7 },
      { monster: "DoomBorg Guard", map: "techdungeon", count: 30 },
    ]);
    merge(LEGACY_SHOP, STONE, "Zealous Crown");
    if (bag("Zealous Crown") < 1) stopRun("arcana invoker: Zealous Crown did not merge at " + LEGACY_SHOP);
  }

  drop("Lich Emperor's Catalyst", 4, "warundead", "Lich Emperor");
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 4 did not merge at 2434");
  bot.notify("Arcana Invoker: card 4 merged");
}
