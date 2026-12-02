/// name: Lord of Order - Spirit of Justice
/// desc: Daily 2 of 10: quest 7157, four judgements in four boss rooms.

const QUEST = 7157;
const CLASS_ITEM = 50741;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Spirit of Justice already turned in");
} else {
  requireDaily("lord of order spirit of justice", QUEST);

  bot.questPlan(
    QUEST,
    {
      "50698": [{ farm: { item: 50698, monster: "Warden Elfis", map: "dwarfprison" } }],
      "50699": [{ farm: { item: 50699, monster: "Piggy Drake", map: "prison" } }],
      "50700": [{ farm: { item: 50700, monster: "Mysterious Stranger", map: "mysteriousdungeon" } }],
      "50701": [{ farm: { item: 50701, monster: "Calico Cobby", map: "dreammaster" } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7157 Spirit of Justice did not complete");
  bot.notify("Lord of Order: 7157 done");
}
