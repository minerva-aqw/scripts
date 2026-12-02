/// name: Lord of Order - Purification of Chaos
/// desc: Daily 3 of 10: quest 7158, Chaoroot from the Nation shop and three chaos drops.

const QUEST = 7158;
const CLASS_ITEM = 50741;
const CHAOROOT = 11481;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Purification of Chaos already turned in");
} else {
  requireDaily("lord of order purification of chaos", QUEST);

  // stormtemple jails the arrival frame below its own unlock (quest 2814).
  openQuestSlot("lord of order purification of chaos", 117, 17);

  buyStock(1951, "tercessuinotlim", CHAOROOT, "Chaoroot", 15);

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
