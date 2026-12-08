/// name: Vampire reputation
/// desc: Farm Twisted Paw in Safiria on the repeatable quest 522 until the Vampire faction reaches rank 10.

const MAP = "safiria";
const MONSTER = "Twisted Paw";
const QUEST = 522;
const HEAD = 2933;
const FACTION = "Vampire";
const TARGET = 10;

// Twisted Paw is a boss: run this with a solo class, not the farm lane.
const ROUND = 5;
const STALL_ROUNDS = 40;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
// `repToRank` is the rank's own threshold and only moves when the rank does; the
// cumulative `rep` is what every turn-in moves, so that is the progress read.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep(FACTION) as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

if (readRep().rank < TARGET) {
  // Twisted Paw sits in the Wolfwing chapter of the Chaos Saga, and quest 522 is
  // only offered once that chain has walked up to it.
  if (!bot.quest(QUEST).done()) {
    stopRun(
      "Vampire reputation: the Safiria chapter is not open (quest " +
        QUEST +
        " is not reached) — run bots/story/chaos-lords/05-wolfwing.ts first"
    );
  }

  bot.quest.register(QUEST, { interval: 0 });
  try {
    let before = readRep();
    let stalled = 0;
    while (before.rank < TARGET) {
      // Farmed by requirement, not by `kill`: the head is a temp counter, and
      // the sweep hands it in the moment it lands, so the loop is one drop per
      // turn-in rather than a bag of heads to lose.
      bot.farm({ item: HEAD, monster: MONSTER, map: MAP, source: "temp" });
      const now = readRep();
      if (now.rank > before.rank || now.rep > before.rep) {
        stalled = 0;
        if (now.rank > before.rank) bot.notify(FACTION + ": rank " + now.rank);
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          throw new Error(
            FACTION +
              " reputation: stuck at rank " +
              now.rank +
              ", " +
              now.rep +
              " rep, after " +
              STALL_ROUNDS +
              " rounds of " +
              MONSTER
          );
        }
      }
      before = now;
    }
  } finally {
    bot.quest.unregister(QUEST);
  }

  const done = readRep();
  bot.notify(FACTION + ": rank " + done.rank + ", " + done.rep + " rep");
} else {
  bot.notify(FACTION + ": already rank " + readRep().rank);
}
