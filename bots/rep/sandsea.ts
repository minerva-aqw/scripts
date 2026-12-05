/// name: Sandsea reputation
/// desc: Farm the five Sandsea repeatables until the faction reaches rank 10.

const MAP = "sandsea";
const QUESTS = [916, 917, 919, 921, 922];
const TARGET = 10;
const ROUND = 10;
const STALL_ROUNDS = 50;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function readRep(): { rank: number; toRank: number } {
  const record = bot.rep("Sandsea") as { found: boolean; rank: number; repToRank: number };
  return record.found ? { rank: record.rank, toRank: record.repToRank } : { rank: 0, toRank: 0 };
}

function progressed(now: { rank: number; toRank: number }, before: { rank: number; toRank: number }): boolean {
  return now.rank > before.rank || (now.rank === before.rank && now.toRank < before.toRank);
}

let rank = readRep().rank;

if (rank < TARGET) {
  bot.travel(MAP);
  bot.quest.register(QUESTS);
  try {
    let before = readRep();
    let stalled = 0;
    while (rank < TARGET) {
      bot.kill({ monster: "*", count: ROUND });
      const now = readRep();
      stalled = progressed(now, before) ? 0 : stalled + 1;
      if (now.rank > before.rank) bot.notify("Sandsea reputation: rank " + now.rank);
      if (stalled >= STALL_ROUNDS) {
        throw new Error(
          "Sandsea reputation stuck at rank " + now.rank + ", " + now.toRank + " rep to rank, after " + STALL_ROUNDS + " rounds"
        );
      }
      before = now;
      rank = now.rank;
    }
  } finally {
    bot.quest.unregister(QUESTS);
  }
}

bot.notify("Sandsea reputation reached rank " + rank);
