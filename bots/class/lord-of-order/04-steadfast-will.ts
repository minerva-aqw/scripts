/// name: Lord of Order - Steadfast Will
/// desc: Daily 4 of 10: quest 7159, four boss pieces from four maps.

const QUEST = 7159;
const CLASS_ITEM = 50741;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Steadfast Will already turned in");
} else {
  requireDaily("lord of order steadfast will", QUEST);

  // treetitanbattle reads its own unlock on the arrival frame (quest 4361).
  openQuestSlot("lord of order steadfast will", 196, 14);

  bot.questPlan(
    QUEST,
    {
      "50705": [{ farm: { item: 50705, monster: "Gaiazor", map: "gaiazor", timeout: 900 } }],
      "50706": [{ farm: { item: 50706, monster: "Dakka the Dire Dragon", map: "treetitanbattle" } }],
      "50707": [{ farm: { item: 50707, monster: "Giant Necklace", map: "andre" } }],
      "50708": [{ farm: { item: 50708, monster: "Desolich", map: "desolich", timeout: 900 } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7159 Steadfast Will did not complete");
  bot.notify("Lord of Order: 7159 done");
}
