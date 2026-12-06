/// name: Chaos reputation
/// desc: Farm the repeatable Embrace Your Chaos quest in mountdoomskull until the faction reaches rank 10.

const MAP = "mountdoomskull";
const CELL = "b1";
const QUEST = 3594;
const TARGET = 10;
const ROUND = 10;
const STALL_ROUNDS = 50;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
// `repToRank` is the rank's own threshold, not what is left of it: it only moves
// when the rank does, so a run between two rank-ups reads it standing still.
// The cumulative `rep` is what every turn-in moves.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep("Chaos") as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

function progressed(now: { rank: number; rep: number }, before: { rank: number; rep: number }): boolean {
  return now.rank > before.rank || now.rep > before.rep;
}

let rank = readRep().rank;

if (rank < TARGET) {
  bot.travel(MAP);
  bot.quest.register(QUEST);
  try {
    let before = readRep();
    let stalled = 0;
    while (rank < TARGET) {
      bot.cell(CELL, "Left");
      bot.kill({ monster: "*", count: ROUND });
      const now = readRep();
      stalled = progressed(now, before) ? 0 : stalled + 1;
      if (now.rank > before.rank) bot.notify("Chaos reputation: rank " + now.rank);
      if (stalled >= STALL_ROUNDS) {
        throw new Error(
          "Chaos reputation stuck at rank " + now.rank + ", " + now.rep + " rep, after " + STALL_ROUNDS + " rounds"
        );
      }
      before = now;
      rank = now.rank;
    }
  } finally {
    bot.quest.unregister(QUEST);
  }
}

bot.notify("Chaos reputation reached rank " + rank);
