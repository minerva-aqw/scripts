/// name: Kathool Adept - Evacuation Protocol Suit
/// desc: Merge 77092 at 2293 in twilightzone: 100 Sundered Tentacles and 12 Undine Visitor Badges.

const SHOP = 2293;
const MAP = "twilightzone";
const ITEM = 77092;
const GOLD = 4 * 25000;

const BADGE = 77995;
const BADGE_MONSTER = "Astravian Illusion";
const BADGE_MAP = "sunlightzone";

const TENTACLE = 78132;
const TENTACLE_QUEST = 9269;

if (heldQty(ITEM) > 0) {
  bot.notify("Kathool Adept: Evacuation Protocol Suit already held");
} else {
  needGold("kathool adept evacuation protocol suit", GOLD);

  bot.farm({
    item: BADGE,
    qty: 12,
    monster: BADGE_MONSTER,
    map: BADGE_MAP,
    noProgressTimeout: 0,
  });

  // Belly-Up pays two tentacles a turn-in, so 100 is fifty turns of the
  // Leviathan and its two escorts.
  farmQuestMaterial(TENTACLE_QUEST, TENTACLE, 100, -1, [
    { monster: "Leviathan", map: MAP, count: 1, timeout: 900 },
    { monster: "Decay Spirit", map: MAP, count: 8 },
    { monster: "Ice Guardian", map: MAP, count: 8 },
  ]);

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, ITEM, "Evacuation Protocol Suit", 1);
  if (heldQty(ITEM) < 1) stopRun("kathool adept: Evacuation Protocol Suit did not merge at shop 2293");
  bot.notify("Kathool Adept: Evacuation Protocol Suit merged");
}
