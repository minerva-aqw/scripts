/// name: Lord of Order - Steadfast Will
/// desc: Daily 4 of 10: quest 7159, four boss pieces from four maps.

const QUEST = 7159;
const CLASS_ITEM = 50741;

// One piece per boss. Each is a permanent drop, so the bag is what says whether
// the leg is done; the fight ceilings are the bosses' own, and none of them is a
// five-second kill.
type Piece = { item: number; name: string; monster: string; map: string; timeout: number };
const PIECES: Piece[] = [
  { item: 50705, name: "Gaiazor's Cornerstone", monster: "Gaiazor", map: "gaiazor", timeout: 1800 },
  { item: 50706, name: "Dakka's Crystal", monster: "Dakka the Dire Dragon", map: "treetitanbattle", timeout: 1800 },
  { item: 50707, name: "Andre's Necklace Fragment", monster: "Giant Necklace", map: "andre", timeout: 900 },
  { item: 50708, name: "Desolich's Skull", monster: "Desolich", map: "desolich", timeout: 1800 },
];

function held(id: number): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: Steadfast Will already turned in");
} else {
  requireDaily("lord of order steadfast will", QUEST);

  // treetitanbattle reads its own unlock on the arrival frame (quest 4361).
  openQuestSlot("lord of order steadfast will", 196, 14);

  // Registered sweep and four explicit farms, not one plan: the plan parks on
  // its own hand-in until the next read, and a four-map daily is exactly the run
  // that gets left "waiting" when it does. The sweep re-reads every tick and
  // hands the quest in once the fourth piece is in the bag.
  bot.quest.register([QUEST], { choice: 0, interval: 0 });
  try {
    for (const piece of PIECES) {
      if (held(piece.item) > 0) continue;
      // No noProgressTimeout of zero: a piece that never drops has to stop with
      // the engine's own "no progress" line naming the item, not wait forever.
      bot.farm({
        item: piece.item,
        qty: 1,
        monster: piece.monster,
        map: piece.map,
        timeout: piece.timeout,
      });
      if (held(piece.item) < 1) {
        stopRun(
          "lord of order: " +
            piece.name +
            " did not drop from " +
            piece.monster +
            " in " +
            piece.map +
            " (still " +
            held(piece.item) +
            "/1)"
        );
      }
      bot.notify("Lord of Order: " + piece.name + " in the bag");
    }

    // The sweep hands it in as the fourth piece lands. If it has not yet, hand it
    // in here — the four pieces are permanent and in the bag, so nothing is left
    // to farm and spinning a fight would only hide that.
    if (!bot.quest(QUEST).done()) {
      bot.quest(QUEST).turnIn(0);
    }
    if (!bot.quest(QUEST).done()) {
      stopRun(
        "lord of order: all four pieces are in the bag and 7159 still reads open — hand it in by hand and check the log"
      );
    }
  } finally {
    bot.quest.unregister([QUEST]);
  }

  bot.notify("Lord of Order: 7159 done");
}
