/// name: Verus DoomKnight - Of the Same Cloak
/// desc: Quest 9412: five one-off drops, the Empress' ShadowCloak being the rare one.

const QUEST = 9412;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 50);
  // techfortress (24) and stonewooddeep (25) both read this slot on arrival.
  openQuestSlot("verus doomknight", 363, 25);
  // The Necropolis Dungeon rooms are the Doomwood dungeon chain (slot 77).
  // Below the Dracolich room's own value the client's move is refused and the
  // avatar lands back on Enter, which is what a swallowed cell move looks like.
  openQuestSlot("verus doomknight", 77, 17);

  bot.questPlan(QUEST, {
    // The mask drops from the fourth head only, and the heads share the deepest
    // room. A MonMapID pin cannot be placed before that room is entered, so the
    // head is named and the room's own pad is given.
    "12175": [
      {
        farm: {
          item: 12175,
          monster: "Dracolich Head 4",
          map: "necrodungeon",
          cell: "r22",
          pad: "Down",
          timeout: 600,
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
