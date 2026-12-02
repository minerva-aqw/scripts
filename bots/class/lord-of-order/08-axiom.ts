/// name: Lord of Order - Axiom
/// desc: Daily 8 of 10: quest 7163, five laws and a hundred red dragons.

const QUEST = 7163;
const CLASS_ITEM = 50741;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Axiom already turned in");
} else {
  requireDaily("lord of order axiom", QUEST);

  bot.questPlan(
    QUEST,
    {
      "50717": [{ farm: { item: 50717, monster: "Guardian Spirit", map: "elfhame" } }],
      "50718": [{ farm: { item: 50718, monster: "Kathool", map: "deepchaos", timeout: 900 } }],
      "50719": [{ farm: { item: 50719, monster: "ShadowStone Support", map: "necrocavern" } }],
      "50720": [{ farm: { item: 50720, monster: "Reflecteract", map: "blackholesun", timeout: 900 } }],
      "50721": [{ farm: { item: 50721, monster: "Tonitru", map: "thunderfang" } }],
      "50722": [{ farm: { item: 50722, monster: "Red Dragon", map: "lair", noProgressTimeout: 0 } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7163 Axiom did not complete");
  bot.notify("Lord of Order: 7163 done");
}
