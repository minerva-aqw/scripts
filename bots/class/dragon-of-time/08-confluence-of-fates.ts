/// name: Dragon of Time - Confluence of Fates
/// desc: Quest 7721: the void sword, a hundred Darkon receipts, Terrane's feather, the cross-dimensional armory, the star serpent and the collector's shop.

const QUEST = 7721;
const RUNES = 56730;
const RUNES_TIME = 56738;

const VOID_SWORD = 44720;
const RECEIPT = 52927;
const FEATHER = 56812;
const WEAPONS = 56813;
const SINGULARITY = 56814;
const COLLECTOR = 56815;

// 7324 Darkon's First Errand pays one receipt per 22 bananas.
const DARKON_QUEST = 7324;
const BANANA = 52924;
const RECEIPT_WANT = 100;

// Both feathers and singularities are quest rewards, so their quests run before
// the plan: a handler step cannot take a quest of its own.
const TERRANE_QUEST = 6286;
const TERRANE = 43469;
const SERPENT_QUEST = 5186;
const MEHEN = 35524;

// The collector row is bought at shop 325 in collection, which the Summer 2015
// Terrarium chapter unlocks; 1348 is that chapter's last quest.
const COLLECTION = 325;
const TERRARIUM_LAST = 1348;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(RUNES) || owned(RUNES_TIME)) {
  bot.notify("Dragon of Time: quest 7721 already taken");
} else {
  if (!(bot.quest(TERRARIUM_LAST).done() as boolean)) {
    stopRun("dragon of time: 7721 needs the collector row at shop 325 in collection, which opens after the Terrarium chapter of Summer 2015 closes at 1348 (no bot covers that saga yet)");
  }

  // Two reward rows: the debris is index 0 and the receipt is index 1, so the
  // choice is the receipt and not the default first row. The leg names the
  // requirement, so it stops at the quest's own 22 bananas.
  farmQuestMaterial(DARKON_QUEST, RECEIPT, RECEIPT_WANT, 1, [
    { monster: "*", map: "arcangrove", cell: "LeftBack", count: 22, item: BANANA },
  ]);

  if (!owned(FEATHER)) {
    bot.questPlan(TERRANE_QUEST, {
      [String(TERRANE)]: [
        {
          farm: {
            item: TERRANE,
            monster: "Terrane",
            map: "guardiantree",
            cell: "r12",
            pad: "Left",
            source: "temp",
            timeout: 1800,
          },
        },
      ],
    }, { choice: 0 });
  }

  if (!owned(SINGULARITY)) {
    bot.questPlan(SERPENT_QUEST, {
      [String(MEHEN)]: [
        {
          farm: {
            item: MEHEN,
            monster: "Mehensi Serpent",
            map: "whitehole",
            source: "temp",
            timeout: 1800,
          },
        },
      ],
    }, { choice: 0 });
  }

  if (heldQty(COLLECTOR) < 1) {
    buyStock(COLLECTION, "collection", COLLECTOR, "Collectible Collector", 1);
  }

  bot.questPlan(
    QUEST,
    {
      "44720": [{ farm: { item: VOID_SWORD, monster: "Ivoliss", map: "ivoliss", timeout: 1800 } }],
      // The bottom screen of aqw3d is the armory the reference farms; the other
      // rooms pay the lesser rows.
      "56813": [
        { farm: { item: WEAPONS, monster: "*", map: "aqw3d", cell: "r13", pad: "Bottom" } },
      ],
    },
    { choice: 0 }
  );

  if (!owned(RUNES) && !owned(RUNES_TIME)) stopRun("dragon of time: 7721 Confluence of Fates did not pay the runes");
  bot.notify("Dragon of Time: 7721 done");
}
