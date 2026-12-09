/// name: Eternal Inversionist
/// desc: The 4D Pyramid Rep class: Sekt's chain for the shop, Eternal rank 10 for the row, then the buy at fourdpyramid shop 1275.

// refs/skua-scripts/Other/Classes/REP-based/EternalInversionist.cs is three lines:
// `TOD.FourthDimensionalPyramid()`, then `Adv.BuyItem("fourdpyramid", 1275,
// "Eternal Inversionist")`. Two fronts sit behind that buy, and both are read here
// rather than farmed:
//
// - the **story**: the pyramid's quests (5189-5212) are what put the NPC and the
//   shop row in front of you;
// - the **reputation**: aqwwiki.wikidot.com/4d-pyramid-rep prices the class row at
//   0 AC **Rank 10 Eternal**, not rank 1.
const CLASS = "Eternal Inversionist";
const MAP = "fourdpyramid";
const SHOP = 1275;
const LAST_STORY = 5212;
const FACTION = "Eternal";
const RANK = 10;
const STORY_ROUTE = "bots/story/throne-of-darkness/fourth-dimensional-pyramid.ts";
const REP_ROUTE = "bots/rep/eternal.ts";

function owned(name: string): boolean {
  const record = bot.itemState(name) as { presence: string; banked: string };
  return record.presence === "present" || record.banked === "present";
}

if (owned(CLASS)) {
  bot.notify("Eternal Inversionist: already in the bag");
} else {
  if (!bot.quest(LAST_STORY).done()) {
    stopRun(
      "eternal inversionist: the Fourth Dimensional Pyramid is not finished (5212) — run " +
        STORY_ROUTE +
        " first"
    );
  }
  const rep = bot.rep(FACTION) as { found: boolean; rank: number };
  const rank = rep.found ? rep.rank : 0;
  if (rank < RANK) {
    stopRun(
      "eternal inversionist: the class row is Rank " +
        RANK +
        " Eternal and this character is rank " +
        rank +
        " — run " +
        REP_ROUTE +
        " first"
    );
  }

  try {
    bot.travel(MAP);
  } catch (error) {
    bot.dungeon({ map: MAP });
  }
  const bought = bot.buyItemState(SHOP, CLASS, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    stopRun(
      "eternal inversionist: shop " +
        SHOP +
        " in " +
        MAP +
        " refused the row (" +
        bought.status +
        ") at Eternal rank " +
        rank
    );
  }
  if (!owned(CLASS)) {
    stopRun("eternal inversionist: the shop took the order without granting the class");
  }
  bot.notify("Eternal Inversionist: obtained — classes/eternal-inversionist/solo.ts drives it");
}
