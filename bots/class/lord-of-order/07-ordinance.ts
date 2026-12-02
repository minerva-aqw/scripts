/// name: Lord of Order - Ordinance
/// desc: Daily 7 of 10: quest 7162, four war fronts at fifty each.

const QUEST = 7162;
const CLASS_ITEM = 50741;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Ordinance already turned in");
} else {
  requireDaily("lord of order ordinance", QUEST);

  bot.questPlan(
    QUEST,
    {
      "37056": [{ farm: { item: 37056, monster: "Alliance Healer", map: "newfinale" } }],
      "50712": [{ farm: { item: 50712, monster: "Drow Assassin", map: "wardwarf" } }],
      "50713": [{ farm: { item: 50713, monster: "Skeletal Fire Mage", map: "warundead" } }],
      "50714": [{ farm: { item: 50714, monster: "Horc Warrior", map: "warhorc" } }],
      "50715": [{ farm: { item: 50715, monster: "Weaver Queen's Hound", map: "weaverwar" } }],
      "50716": [{ farm: { item: 50716, monster: "Extriki", map: "extriki", timeout: 900 } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7162 Ordinance did not complete");
  bot.notify("Lord of Order: 7162 done");
}
