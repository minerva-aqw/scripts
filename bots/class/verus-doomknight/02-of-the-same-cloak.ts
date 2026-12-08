/// name: Verus DoomKnight - Of the Same Cloak
/// desc: Quest 9412: five one-off drops, the Empress' ShadowCloak being the rare one.

const QUEST = 9412;
// Empress' ShadowCloak, the rare one.
const CLOAK = 54415;

function held(item: number): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// Farm one rare item until it is in the bag: six-hundred-second bites, each with
/// its own clock and its own fight. `noProgressTimeout: 0` turns the window off,
/// so a dry bite lasts its full deadline instead of dying at ten minutes; a bite
/// that ends there is counted, not thrown.
function rareDrop(item: number, monster: string, map: string, label: string): void {
  let bites = 0;
  while (held(item) < 1) {
    bites += 1;
    try {
      bot.farm({
        item: item,
        qty: 1,
        monster: monster,
        map: map,
        noProgressTimeout: 0,
        timeout: 600,
        notify: label + " {held}/{qty} (bite " + bites + ")",
      });
    } catch (error) {
      // A bite that ends on its own deadline is the plan, not the end.
    }
  }
  bot.notify("Verus DoomKnight: " + label + " after " + bites + " bites");
}

if (!bot.quest(QUEST).done()) {
  requireLevel("verus doomknight", 50);
  // techfortress (24) and stonewooddeep (25) both read this slot on arrival.
  openQuestSlot("verus doomknight", 363, 25);
  // The Necropolis Dungeon rooms are the Doomwood dungeon chain (slot 77).
  // Below the Dracolich room's own value the client's move is refused and the
  // avatar lands back on Enter, which is what a swallowed cell move looks like.
  openQuestSlot("verus doomknight", 77, 17);

  // Every rare piece in this quest is farmed in bites, not in one call. One farm
  // call holds one deadline — and a no-progress window, which is what actually
  // fired on the Asherion Armor: "made no progress for 600s after 0/1" — so a 1%
  // drop inside one window is a coin flip on the whole run. A bite that ends on
  // its own clock is not a failure; the next one starts the fight again.
  const cloak = bot.quest(QUEST);
  if (cloak.active() !== true) cloak.accept();
  rareDrop(CLOAK, "Krahen", "innershadows", "Empress' ShadowCloak");
  // The reference files the Asherion Armor under OnePercentDrops, and it comes off
  // Sir Kut in stonewooddeep. Ten minutes is one window, not a farm.
  rareDrop(60948, "Sir Kut", "stonewooddeep", "Asherion Armor");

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
  });

  bot.notify("Verus DoomKnight: Of the Same Cloak done");
}
