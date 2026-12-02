/// name: Arcana Invoker - Card 2
/// desc: The High Priestess' Intuition (85453): Dishpan Cleric Costume, Chaotic Healer, Battle Cleric of the Dragon, Amia's Cult Secret 2, merged at 2434 in arcana.

const CARD = 85453;
const CARD_NAME = "2 - The High Priestess' Intuition";

// Battle Cleric of the Dragon sits at 2259 in terminatemple for 16 Gold Voucher
// 25k, 90 Termina Sigil and 15 DragonGuard Badge.
const TEMPLE = "terminatemple";
const TEMPLE_SHOP = 2259;
const SIGIL_QUEST = 9215;
const SIGIL = 77674;
// Quest 9215 pays two sigils per turn-in, and the sigil row is its fifth.
const SIGIL_ROW = 4;
const VOUCHER_25K = "Gold Voucher 25k";

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string, cell?: string): void {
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

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 2 already held");
} else {
  drop("Dishpan Cleric Costume", 1, "Chaos Dragon", "cleric", "Frame3");
  // Chaotic Healer is stock at 891, and a shop only answers in its own map.
  buyStock(891, "newfinale", "Chaotic Healer", 1);
  drop("Amia's Cult Secret", 2, "Amia the Cult Leader", "fotia", "r6");

  if (bag("Battle Cleric of the Dragon") < 1) {
    drop("DragonGuard Badge", 15, "Termina Defender", TEMPLE);
    farmQuestMaterial(SIGIL_QUEST, SIGIL, 90, SIGIL_ROW, [
      { monster: "Termina Defender", map: TEMPLE, count: 8 },
    ]);
    needGold("arcana invoker card 2", 16 * 25000);
    buyStock(TEMPLE_SHOP, TEMPLE, VOUCHER_25K, "Gold Voucher 25k", 16);
    buyStock(TEMPLE_SHOP, TEMPLE, "Battle Cleric of the Dragon", "Battle Cleric of the Dragon", 1);
    if (bag("Battle Cleric of the Dragon") < 1) {
      stopRun("arcana invoker: Battle Cleric of the Dragon did not merge at " + TEMPLE_SHOP);
    }
  }

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 2 did not merge at 2434");
  bot.notify("Arcana Invoker: card 2 merged");
}
