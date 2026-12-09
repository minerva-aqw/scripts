/// name: Eternal reputation
/// desc: Farm quest 5198 Sphynxes are Riddled With Gems in fourdpyramid until Eternal reputation reaches rank 10 — the rank the Eternal Inversionist row wants.

// refs/skua-scripts/CoreFarms.cs -> EternalREP. 5198 is the Fourth Dimensional
// Pyramid's tenth rung and it is repeatable (`Once: false` in the quest data),
// which is what makes it the rep farm: two gems off each sphynx instance a
// turn-in, and rep for the hand-in.
//
// The class row itself (aqwwiki.wikidot.com/4d-pyramid-rep) is **Rank 10 Eternal**
// at the 4D Pyramid Rep shop, so rank 10 is the target, not rank 8.
const MAP = "fourdpyramid";
const QUEST = 5198;
// The two sphynx instances, by MonMapID: the wiki lists them as "Stone Sphynx
// (1)" and "(2)", so the name alone is ambiguous and the id is the selector.
const BLACK = 35542;
const WHITE = 35543;
const BLACK_ID = 20;
const WHITE_ID = 19;
const FACTION = "Eternal";
const TARGET = 10;
// Rounds with no rep movement before the run calls it stuck.
const STALL_ROUNDS = 40;
const STORY = "bots/story/throne-of-darkness/fourth-dimensional-pyramid.ts";

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0. The cumulative `rep` is what moves every
// turn-in; `repToRank` only moves when the rank does.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep(FACTION) as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

const start = readRep();

if (start.rank >= TARGET) {
  bot.notify("Eternal reputation already rank " + start.rank);
} else {
  // `questPlan` accepts a repeatable on its own, so this first accept is the gate
  // check: 5198 is the pyramid's tenth rung, and a character that has not walked
  // there has no repeatable to farm at all.
  const quest = bot.quest(QUEST);
  if (quest.active() !== true) {
    try {
      quest.accept();
    } catch (error) {
      stopRun(
        "eternal reputation: the game refused quest " +
          QUEST +
          " — " +
          String(error) +
          ". It is the Fourth Dimensional Pyramid's tenth rung, so run " +
          STORY +
          " first"
      );
    }
    if (bot.quest(QUEST).active() !== true) {
      stopRun(
        "eternal reputation: quest " + QUEST + " accepted without an error but the tracker does not list it"
      );
    }
  }

  let before = start;
  let stalled = 0;
  let rank = start.rank;
  while (rank < TARGET) {
    // One turn-in a pass. The two gems are temp counters, and the sphynxes are
    // named by id, which is the reference's own way of picking the instance.
    bot.questPlan(QUEST, {
      [String(BLACK)]: [
        { farm: { item: BLACK, monster: "Stone Sphynx", id: BLACK_ID, map: MAP, source: "temp" } },
      ],
      [String(WHITE)]: [
        { farm: { item: WHITE, monster: "Stone Sphynx", id: WHITE_ID, map: MAP, source: "temp" } },
      ],
    });

    const now = readRep();
    if (now.rep > before.rep || now.rank > before.rank) {
      stalled = 0;
      if (now.rank > before.rank) bot.notify("Eternal reputation: rank " + now.rank);
    } else {
      stalled += 1;
      if (stalled >= STALL_ROUNDS) {
        stopRun(
          "eternal reputation: stuck at rank " +
            now.rank +
            ", " +
            now.rep +
            " rep, after " +
            STALL_ROUNDS +
            " turn-ins — quest " +
            QUEST +
            " is handing in without paying rep"
        );
      }
    }
    before = now;
    rank = now.rank;
  }
  bot.notify("Eternal reputation: rank " + readRep().rank + " — the class row is open");
}
