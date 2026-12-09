/// name: Sandsea reputation
/// desc: Farm the five Sandsea repeatables until the faction reaches rank 10.

const MAP = "sandsea";
const QUESTS = [916, 917, 919, 921, 922];
const TARGET = 10;
const ROUND = 10;
const STALL_ROUNDS = 50;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
// `repToRank` is the rank's own threshold, not what is left of it: it only moves
// when the rank does, so a run between two rank-ups reads it standing still.
// The cumulative `rep` is what every turn-in moves.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep("Sandsea") as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

function progressed(now: { rank: number; rep: number }, before: { rank: number; rep: number }): boolean {
  return now.rank > before.rank || now.rep > before.rep;
}

let rank = readRep().rank;

if (rank < TARGET) {
  bot.travel(MAP);
  // The arrival cell of this map is a doorway, not a fighting room, and `kill`
  // fights where the avatar already stands: a wildcard there matches nothing and
  // burns its whole window ("kill * timed out", then two retries that fail in a
  // quarter of a second). The room is read once and the richest live cell is
  // what the rounds are fought in.
  function fightingCell(): string {
    const room = bot.locate("*") as {
      found: boolean;
      map?: string;
      cells?: { cell: string; count: number }[];
    };
    let best = "";
    let most = 0;
    for (const one of room.cells ?? []) {
      if (one.count > most) {
        most = one.count;
        best = one.cell;
      }
    }
    if (best === "" || !room.found) {
      const seen = (room.cells ?? []).map((one) => one.cell + "(" + one.count + ")").join(" ");
      stopRun(
        "sandsea reputation: no monsters anywhere in " +
          (room.map || MAP) +
          " (cells: " +
          (seen === "" ? "the room has no monsters" : seen) +
          ")"
      );
    }
    return best;
  }

  let cell = fightingCell();
  bot.quest.register(QUESTS);
  try {
    let before = readRep();
    let stalled = 0;
    while (rank < TARGET) {
      try {
        bot.kill({ monster: "*", map: MAP, cell: cell, count: ROUND });
      } catch (error) {
        // The room moved under the rounds (a death, a respawn, a screen that
        // emptied): re-read it and carry on rather than ending the run on a
        // window that found nothing.
        cell = fightingCell();
      }
      const now = readRep();
      stalled = progressed(now, before) ? 0 : stalled + 1;
      if (now.rank > before.rank) bot.notify("Sandsea reputation: rank " + now.rank);
      if (stalled >= STALL_ROUNDS) {
        throw new Error(
          "Sandsea reputation stuck at rank " + now.rank + ", " + now.rep + " rep, after " + STALL_ROUNDS + " rounds"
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
