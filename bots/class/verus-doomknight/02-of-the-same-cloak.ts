/// name: Verus DoomKnight - Of the Same Cloak
/// desc: Quest 9412: five one-off drops, the Empress' ShadowCloak being the rare one.

const QUEST = 9412;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 50);
  // techfortress (24) and stonewooddeep (25) both read this slot on arrival.
  openQuestSlot("verus doomknight", 363, 25);

  bot.questPlan(QUEST, {
    // The heads share the boss room, twenty cells deep. A MonMapID pin is not
    // stated until that room has been entered, and r22's own pad is Down, not
    // the default Spawn, so the cell is named with its pad and anything in it
    // counts.
    "12175": [
      {
        farm: {
          item: 12175,
          monster: "*",
          map: "necrodungeon",
          cell: "r22",
          pad: "Down",
        },
      },
    ],
    "45751": [{ farm: { item: 45751, monster: "Corrupted Luma", map: "lumafortress" } }],
    "54415": [
      {
        farm: {
          item: 54415,
          monster: "Krahen",
          map: "innershadows",
          noProgressTimeout: 0,
          notify: "Empress' ShadowCloak {held}/{qty}",
        },
      },
    ],
    "55895": [{ farm: { item: 55895, monster: "MechaVortrix", map: "techfortress" } }],
    "60948": [{ farm: { item: 60948, monster: "Sir Kut", map: "stonewooddeep" } }],
  });

  bot.notify("Verus DoomKnight: Of the Same Cloak done");
}
