/// name: Lord of Order - Harmony
/// desc: Daily 6 of 10: quest 7161, three pieces and a hundred knights.

const QUEST = 7161;
const CLASS_ITEM = 50741;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Harmony already turned in");
} else {
  requireDaily("lord of order harmony", QUEST);

  bot.questPlan(
    QUEST,
    {
      "50709": [{ farm: { item: 50709, monster: "Tree of Destiny", map: "elemental", timeout: 900 } }],
      "50710": [{ farm: { item: 50710, monster: "Faust", map: "orchestra", timeout: 900 } }],
      "50711": [{ farm: { item: 50711, monster: "Pactagonal Knight", map: "cathedral" } }],
      "50729": [{ farm: { item: 50729, monster: "Queen's ArchSage", map: "goose", timeout: 900 } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7161 Harmony did not complete");
  bot.notify("Lord of Order: 7161 done");
}
