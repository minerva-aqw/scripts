/// name: Lord of Order - Strike of Order
/// desc: Daily 5 of 10: quest 7160, five relics, one of them from DragonFable Origins.

const QUEST = 7160;
const CLASS_ITEM = 50741;

const BLADE = 2238;
const KITSUNE_MAP = "kitsune";

const STAFF = 6232;
const DRAGONOID = 15004;
const ORB = 41694;
const MAXIUS_ITEM = 5470;
const KATANA = 43684;
const KATANA_QUEST = 6319;
const INFERNO = 43739;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Strike of Order already turned in");
} else {
  requireDaily("lord of order strike of order", QUEST);

  // Ice Katana is quest 6319's reward, and 6319 is the tail of DragonFable
  // Origins (6294-6319), so that saga has to be finished already.
  if (heldQty(KATANA) < 1) {
    if (!bot.quest(KATANA_QUEST).available()) {
      stopRun(
        "lord of order: Ice Katana needs quest 6319, run DragonFable Origins first (Great Fire War, North Mountain, Charred Plains, Drakonnan 6294-6319)"
      );
    }
    bot.questPlan(
      KATANA_QUEST,
      { "43739": [{ farm: { item: INFERNO, monster: "Living Fire", map: "drakonnan", source: "temp" } }] },
      { choice: 0 }
    );
  }

  bot.questPlan(
    QUEST,
    {
      // The Koi Blade is one fixed spawn in the map's Boss cell.
      "2238": [
        {
          farm: {
            item: BLADE,
            monster: "Kitsune",
            map: KITSUNE_MAP,
            cell: "Boss",
            pad: "Left",
            timeout: 900,
          },
        },
      ],
      "6232": [{ farm: { item: STAFF, monster: "Ledgermayne", map: "ledgermayne", timeout: 900 } }],
      "15004": [{ farm: { item: DRAGONOID, monster: "Dragonoid", map: "mqlesson" } }],
      "41694": [{ gather: { id: MAXIUS_ITEM, map: "maxius" } }],
    },
    { choice: 0 }
  );

  if (!bot.quest(QUEST).done()) stopRun("lord of order: 7160 Strike of Order did not complete");
  bot.notify("Lord of Order: 7160 done");
}
