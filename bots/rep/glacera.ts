/// name: Glacera reputation
/// desc: Farm the four Icewind War medal quests in the war room until the Glacera faction reaches rank 10, the rank the Ice Dungeon gate and the Frost SpiritReaver quests ask for.

const MAP = "icewindwar";
const CELL = "r5";
const PAD = "Left";
const QUESTS = [5597, 5598, 5599, 5600];
const TARGET = 10;

// Small chunks keep each op short; the sweep turns the medals in mid-round, so
// no round kills into a full counter.
const ROUND = 5;
const STALL_ROUNDS = 30;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function readRep(): { rank: number; toRank: number } {
  const record = bot.rep("Glacera") as { found: boolean; rank: number; repToRank: number };
  return record.found ? { rank: record.rank, toRank: record.repToRank } : { rank: 0, toRank: 0 };
}

function progressed(now: { rank: number; toRank: number }, before: { rank: number; toRank: number }): boolean {
  return now.rank > before.rank || (now.rank === before.rank && now.toRank < before.toRank);
}

// The war is slot 225 rung 9 — the rung the four medal quests themselves sit
// on. "What is THAT?" (5601) is rung 10, the rung *after* the war, so asking it
// to be done refused a character standing in the war room with the medals open:
// done() is `value >= 10`, one rung past the state this bot needs.
const WAR_RUNG = 9;

const rung = bot.questValue(225) as number;
if (!(rung >= WAR_RUNG)) {
  stopRun(
    "Glacera reputation: the Icewind War is not open yet (slot 225 is rung " +
      rung +
      ", the war is rung " +
      WAR_RUNG +
      ") — run bots/story/glacera/05-icewind-pass.ts"
  );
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
      bot.travel(MAP, CELL, PAD);
      bot.kill({ monster: "*", count: ROUND });
      const now = readRep();
      if (progressed(now, before)) {
        stalled = 0;
        if (now.rank > before.rank) bot.notify("Glacera reputation: rank " + now.rank);
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          throw new Error(
            "Glacera reputation stuck at rank " +
              now.rank +
              ", " +
              now.toRank +
              " rep to rank, after " +
              STALL_ROUNDS +
              " rounds"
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

bot.notify("Glacera reputation reached rank " + rank);
