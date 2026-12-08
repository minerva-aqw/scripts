/// name: Verus DoomKnight - Of the Same Cloak
/// desc: Quest 9412: five one-off drops, the Empress' ShadowCloak being the rare one.

const QUEST = 9412;
// Empress' ShadowCloak, the rare one.
const CLOAK = 54415;

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 50);
  // techfortress (24) and stonewooddeep (25) both read this slot on arrival.
  openQuestSlot("verus doomknight", 363, 25);
  // The Necropolis Dungeon rooms are the Doomwood dungeon chain (slot 77).
  // Below the Dracolich room's own value the client's move is refused and the
  // avatar lands back on Enter, which is what a swallowed cell move looks like.
  openQuestSlot("verus doomknight", 77, 17);

  // The Empress' ShadowCloak is the quest's famously rare drop: the reference
  // script warns it can take "hours". One farm call holds one deadline, and the
  // host ends an op that runs past about twenty minutes, so a single call dies
  // at the cap with nothing to show and takes the run with it. Run it in bites
  // instead: each bite carries its own deadline, a bite that ends there is not a
  // failure, and the next one starts the fight again.
  const cloak = bot.quest(QUEST);
  if (cloak.active() !== true) cloak.accept();
  let bites = 0;
  while (((bot.itemState(CLOAK) as { qty?: number }).qty || 0) < 1) {
    bites += 1;
    try {
      bot.farm({
        item: CLOAK,
        monster: "Krahen",
        map: "innershadows",
        noProgressTimeout: 0,
        timeout: 600,
        notify: "Empress' ShadowCloak {held}/{qty} (bite " + bites + ")",
      });
    } catch (error) {
      // A bite that ends on its own deadline is the plan, not the end: the drop
      // is rare enough that most bites end this way.
    }
  }
  bot.notify("Verus DoomKnight: Empress' ShadowCloak after " + bites + " bites");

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
    "55895": [{ farm: { item: 55895, monster: "MechaVortrix", map: "techfortress" } }],
    "60948": [{ farm: { item: 60948, monster: "Sir Kut", map: "stonewooddeep" } }],
  });

  bot.notify("Verus DoomKnight: Of the Same Cloak done");
}
