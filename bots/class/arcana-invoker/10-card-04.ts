/// name: Arcana Invoker - Card 4
/// desc: The Emperor's Authority (85457): King Klunk's Crown, Crowned Skull of Na'al, Zealous Crown, Lich Emperor's Catalyst 4, merged at 2434 in arcana.

const CARD = 85457;
const CARD_NAME = "4 - The Emperor's Authority";

// Zealous Crown is a merge at 1899 in stonewood: a Zealous Veil off Kalron the
// Cryptborg plus four Zealous Badges out of quest 7616.
const LEGACY_SHOP = 1899;
const BADGE_QUEST = 7616;
const BADGE = 55735;

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 4 already held");
} else {
  drop("King Klunk's Crown", 1, "Laken", "evilwarnul");

  // The Na'al badge sells at 2336 in infernalarena, and only after the arena.
  if (bag("Crowned Skull of Na'al") < 1) {
    buyStock(2336, "infernalarena", "Crowned Skull of Na'al", "Crowned Skull of Na'al", 1);
  }

  if (bag("Zealous Crown") < 1) {
    drop("Zealous Veil", 1, "Kalron the Cryptborg", "techdungeon");
    farmQuestMaterial(BADGE_QUEST, BADGE, 4, 0, [
      { monster: "Kalron the Cryptborg", map: "techdungeon", count: 7 },
      { monster: "DoomBorg Guard", map: "techdungeon", count: 30 },
    ]);
    buyStock(LEGACY_SHOP, "stonewood", "Zealous Crown", "Zealous Crown", 1);
    if (bag("Zealous Crown") < 1) stopRun("arcana invoker: Zealous Crown did not merge at " + LEGACY_SHOP);
  }

  drop("Lich Emperor's Catalyst", 4, "Lich Emperor", "warundead");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 4 did not merge at 2434");
  bot.notify("Arcana Invoker: card 4 merged");
}
