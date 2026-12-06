/// name: Arcangrove reputation
/// desc: Farm the Arcangrove repeatable quests until the faction reaches rank 10.

const MAP = "arcangrove";
const PAD = "Left";
const CELLS = ["LeftBack", "RightBack"];
const QUESTS = [794, 795, 796, 797, 798, 799, 800, 801];
const TARGET = 10;

// Small chunks keep each op short; the sweep turns in mid-requirement so no
// round kills into a full counter.
const ROUND = 5;
const STALL_ROUNDS = 30;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function readRep(): { rank: number; toRank: number } {
  const record = bot.rep("Arcangrove") as { found: boolean; rank: number; repToRank: number };
  return record.found ? { rank: record.rank, toRank: record.repToRank } : { rank: 0, toRank: 0 };
}

function progressed(now: { rank: number; toRank: number }, before: { rank: number; toRank: number }): boolean {
  return now.rank > before.rank || (now.rank === before.rank && now.toRank < before.toRank);
}

let rank = readRep().rank;

if (rank < TARGET) {
  // The travel pins the cell every round: a bare cell jump assumes the room,
  // the travel re-establishes it first.
  bot.quest.register(QUESTS, { interval: 0 });
  try {
    let before = readRep();
    let stalled = 0;
    while (rank < TARGET) {
      for (const cell of CELLS) {
        bot.travel(MAP, cell, PAD);
        bot.kill({ monster: "*", count: ROUND });
      }
      const now = readRep();
      if (progressed(now, before)) {
        stalled = 0;
        if (now.rank > before.rank) bot.notify("Arcangrove reputation: rank " + now.rank);
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          throw new Error(
            "Arcangrove reputation stuck at rank " + now.rank + ", " + now.toRank + " rep to rank, after " + STALL_ROUNDS + " rounds"
          );
        }
      }
      before = now;
      rank = now.rank;
    }
  } finally {
    bot.quest.unregister(QUESTS);
  }
}

bot.notify("Arcangrove reputation reached rank " + rank);
