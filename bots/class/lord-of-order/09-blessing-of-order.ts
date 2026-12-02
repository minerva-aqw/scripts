/// name: Lord of Order - Blessing of Order
/// desc: Daily 9 of 10: quest 7164, weapon imprints, the Lure of Order and two boss drops.

const QUEST = 7164;
const CLASS_ITEM = 50741;

const IMPRINT = 50723;
const RAXGORE_MAP = "doomvaultb";
const LURE = 50724;
const LURE_SHOP = 363;
const LURE_MAP = "greenguardwest";
const MANA = 50725;
const INFUSION = 50728;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Blessing of Order already turned in");
} else {
  requireDaily("lord of order blessing of order", QUEST);

  if (heldQty(LURE) < 1) {
    requireRank("lord of order blessing of order", "Fishing", 7);
    buyStock(LURE_SHOP, LURE_MAP, LURE, "Lure of Order", 1);
  }

  bot.questPlan(
    QUEST,
    {
      // Fifteen imprints off the one boss spawn in the map's last room.
      "50723": [
        { farm: { item: IMPRINT, monster: "Undead Raxgore", map: RAXGORE_MAP, cell: "r26", timeout: 900 } },
      ],
      "50725": [{ farm: { item: MANA, monster: "Chaos Lord Xiang", map: "mirrorportal", timeout: 900 } }],
      "50728": [{ farm: { item: INFUSION, monster: "Serepthys", map: "yasaris", timeout: 900 } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7164 Blessing of Order did not complete");
  bot.notify("Lord of Order: 7164 done");
}
