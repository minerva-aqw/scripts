/// name: Kathool Adept - Bottom Feeder
/// desc: Quest 10918 unlocks the class quest: 75 Kultist's Morsels and one Johnnyfish, or 10919 when Adeptus Kathooli is owned.

const QUEST = 10918;
const SHORTCUT = 10919;
const SHORTCUT_ITEM = 78153;

const MAP = "callofkathool";
const MORSEL = 104532;
const JOHNNYFISH = 104533;
const JOHNNY_SHOP = 363;
const JOHNNY_MAP = "greenguardwest";

// The accept gate: one of each, kept (nothing consumes them).
const ARMORS = [78276, 72843, 77964, 77092, 77487, 79050, 67431, 79161];

if (bot.quest(QUEST).done() || bot.quest(SHORTCUT).done()) {
  bot.notify("Kathool Adept: the unlock quest is already done");
} else if (heldQty(SHORTCUT_ITEM) > 0) {
  // Top of the Food Chain is the shortcut: it has no requirements at all.
  bot.questPlan(SHORTCUT, {});
  bot.notify("Kathool Adept: Top of the Food Chain done");
} else {
  for (const armor of ARMORS) {
    if (heldQty(armor) < 1) {
      stopRun("kathool adept: 10918 needs item " + armor + " in the bag, run files 02-09 first");
    }
  }

  if (heldQty(JOHNNYFISH) < 1) {
    // Johnnyfish is free but gated on Fishing rank 10.
    requireRank("kathool adept bottom feeder", "Fishing", 10);
    buyStock(JOHNNY_SHOP, JOHNNY_MAP, JOHNNYFISH, "Johnnyfish", 1);
  }

  bot.questPlan(QUEST, {
    "104532": [
      { farm: { item: MORSEL, monster: "Kathool Kultist", map: MAP, noProgressTimeout: 0 } },
    ],
  });

  if (!bot.quest(QUEST).done()) {
    stopRun("kathool adept: 10918 Bottom Feeder did not complete");
  }
  bot.notify("Kathool Adept: Bottom Feeder done");
}
