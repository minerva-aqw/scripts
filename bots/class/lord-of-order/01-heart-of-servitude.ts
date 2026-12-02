/// name: Lord of Order - Heart of Servitude
/// desc: Daily 1 of 10: quest 7156, five errands and the Citadel Ruins story under one of them.

const QUEST = 7156;
const CLASS_ITEM = 50741;

const GRATITUDE = 50696;
const CITADEL = 6182;
const ENNTROPY = 42568;

const BLADES = 15637;
const RECEIPT = 33879;
const SPIRITS = 50695;
const TRUTH = 50697;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Heart of Servitude already turned in");
} else {
  requireDaily("lord of order heart of servitude", QUEST);

  // Mage's Gratitude is quest 6182's reward, and 6182 is the tail of the
  // Citadel Ruins chain, so the map and that story have to be open already.
  if (heldQty(GRATITUDE) < 1) {
    if (!bot.quest(CITADEL).available()) {
      stopRun(
        "lord of order: Mage's Gratitude needs quest 6182, run the Citadel Ruins story first (Murry 144-182, Polish 2500, 5592-5603, 6172-6182)"
      );
    }
    bot.questPlan(
      CITADEL,
      { "42568": [{ farm: { item: ENNTROPY, monster: "Enn'tröpy", map: "citadelruins", source: "temp" } }] },
      { choice: 0 }
    );
  }

  buyStock(1221, "dreadrock", RECEIPT, "Dreadrock Donation Receipt", 1);
  buyStock(614, "ravenscar", TRUTH, "Ravenscar's Truth", 1);

  bot.questPlan(
    QUEST,
    {
      "15637": [{ farm: { item: BLADES, monster: "Chaorrupted Knight", map: "watchtower" } }],
      "50695": [{ farm: { item: SPIRITS, monster: "Banshee Mallora", map: "deadmoor" } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7156 Heart of Servitude did not complete");
  bot.notify("Lord of Order: 7156 done");
}
