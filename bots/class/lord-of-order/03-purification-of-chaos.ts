/// name: Lord of Order - Purification of Chaos
/// desc: Daily 3 of 10: quest 7158, Chaoroot from the Nation shop and three chaos drops.

const QUEST = 7158;
const CLASS_ITEM = 50741;

// Chaoroot is a merge row in Swindle's Ripoff Emporium: one Receipt of Swindle
// (300k gold, same shop) buys ten roots, so the quest's fifteen is two merges.
const CHAOROOT = 11481;
const RECEIPT = 57446;
const RECEIPT_COST = 300000;
const ROOT_SHOP = 1951;
const ROOT_MAP = "tercessuinotlim";
const ROOTS_PER_MERGE = 10;
const ROOTS_NEEDED = 15;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Purification of Chaos already turned in");
} else {
  requireDaily("lord of order purification of chaos", QUEST);

  // stormtemple jails the arrival frame below its own unlock (quest 2814).
  openQuestSlot("lord of order purification of chaos", 117, 17);

  const merges = Math.ceil((ROOTS_NEEDED - heldQty(CHAOROOT)) / ROOTS_PER_MERGE);
  if (merges > 0) {
    needGold("lord of order purification of chaos", RECEIPT_COST * merges);
    buyStock(ROOT_SHOP, ROOT_MAP, RECEIPT, "Receipt of Swindle", merges);
    buyStock(ROOT_SHOP, ROOT_MAP, CHAOROOT, "Chaoroot", merges);
  }
  if (heldQty(CHAOROOT) < ROOTS_NEEDED) {
    stopRun("lord of order: Chaoroot reads " + heldQty(CHAOROOT) + " after " + merges + " merges");
  }

  bot.questPlan(
    QUEST,
    {
      "50702": [{ farm: { item: 50702, monster: "Ultra Chaos Warlord", map: "chaosboss", timeout: 900 } }],
      "50703": [{ farm: { item: 50703, monster: "Chaorruption", map: "shadowgates" } }],
      "50704": [{ farm: { item: 50704, monster: "Chaos Lord Lionfang", map: "stormtemple" } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7158 Purification of Chaos did not complete");
  bot.notify("Lord of Order: 7158 done");
}
