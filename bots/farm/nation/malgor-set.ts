/// name: Malgor's Armor Set
/// desc: Quest 9127 in fireavatar for ShadowLord's Helm and Malgor the ShadowLord: thirty Gold Voucher 500k and six Shadow of War merge pieces, two turn-ins for the two rewards.

const QUEST = 9127;
const LEVEL = 80;
const RANK = 10;
const FACTION_RANK = 10;

const HELM = 76560;
const ARMOR = 76559;

const VOUCHER = 61043;
const VOUCHER_NEED = 30;
const VOUCHER_SHOP = 395;
const ALCHEMY = "alchemyacademy";
// Thirty rows at half a million each.
const VOUCHER_GOLD = 500000 * VOUCHER_NEED;

// Each set piece is a merge of its own, in its own Shadow of War shop, and the
// ingredients are server-side: a missing one is named with the map and the shop
// that sells it, because no bot in this tree walks those six merges.
const PIECES = [
  { item: 71905, name: "Dark Dragon Slayer", map: "streamwar", shop: 2163 },
  { item: 76482, name: "Dragon's Tear", map: "manacradle", shop: 2242 },
  { item: 70580, name: "Timestream Ravager", map: "deadlines", shop: 2169 },
  { item: 71608, name: "Mana Guardian", map: "timekeep", shop: 2161 },
  { item: 73570, name: "Mystical Devotee of Mana", map: "worldscore", shop: 2182 },
  { item: 70606, name: "ShadowFlame Defender", map: "ruinedcrown", shop: 2156 },
];

// The quest pays two rows and each turn-in takes one, so the set costs two
// passes: twelve pieces and sixty vouchers, not six and thirty.
const PASSES = 2;

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function requirePieces(): void {
  for (const piece of PIECES) {
    if (heldOf(piece.item) > 0) continue;
    const ready = bot.ensureItemState(piece.item, 1) as { ok: boolean; item?: { qty: number } };
    if (ready.ok) continue;
    stopRun(
      "malgor's armor set: " +
        piece.name +
        " is not in the bag (held " +
        (ready.item?.qty ?? 0) +
        ") — it merges in shop " +
        piece.shop +
        " in " +
        piece.map +
        ", and nothing in the library walks that merge"
    );
  }
}

if (heldOf(HELM) > 0 && heldOf(ARMOR) > 0) {
  bot.notify("Malgor's Armor Set already held");
} else {
  requireLevel("malgor's armor set", LEVEL);
  requireRank("malgor's armor set", "Evil", FACTION_RANK);
  requireRank("malgor's armor set", "Blacksmithing", RANK);

  // The pieces are read before the gold is spent: a merge this tree cannot make
  // is cheaper to learn about than fifteen million gold into vouchers.
  requirePieces();

  let pass = 0;
  while (!bot.ShouldExit && (heldOf(HELM) < 1 || heldOf(ARMOR) < 1) && pass < PASSES) {
    // Row 0 is the helm and row 1 the armour in the quest's own reward order; a
    // pass that pays the wrong row is caught by the missing check below.
    needGold("malgor's armor set", VOUCHER_GOLD);
    buyStock(VOUCHER_SHOP, ALCHEMY, VOUCHER, "Gold Voucher 500k", VOUCHER_NEED);
    if (heldOf(VOUCHER) < VOUCHER_NEED) {
      stopRun(
        "malgor's armor set: shop " +
          VOUCHER_SHOP +
          " in " +
          ALCHEMY +
          " left " +
          heldOf(VOUCHER) +
          "/" +
          VOUCHER_NEED +
          " vouchers in the bag"
      );
    }

    const hadHelm = heldOf(HELM);
    const hadArmor = heldOf(ARMOR);
    bot.questPlan(QUEST, {}, { choice: pass === 0 ? 0 : 1 });
    pass++;

    // Neither row grew: the vouchers are gone either way, so this is a refused
    // hand-in and not a farm to keep buying for.
    if (heldOf(HELM) <= hadHelm && heldOf(ARMOR) <= hadArmor) {
      stopRun("malgor's armor set: quest " + QUEST + " turned in without paying a row — the reward order wants re-reading live");
    }
  }

  if (heldOf(HELM) < 1 || heldOf(ARMOR) < 1) {
    stopRun(
      "malgor's armor set: helm " +
        heldOf(HELM) +
        "/1 and armour " +
        heldOf(ARMOR) +
        "/1 after " +
        pass +
        " passes — the second row needs another six pieces and thirty vouchers"
    );
  }
  bot.notify("Malgor's Armor Set: ShadowLord's Helm and Malgor the ShadowLord held");
}
