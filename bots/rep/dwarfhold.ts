/// name: Dwarfhold reputation
/// desc: Farm Warm and Furry and Shell Shock in the Pines until the Dwarfhold faction reaches rank 10.

const MAP = "pines";
const CELL = "Enter";
const PAD = "Right";

const FACTION = "Dwarfhold";
const TARGET = 10;

// Seven Sisters (319) is the one-time quest that opens the two repeatables, and
// it is a map-item hunt: seven Sister's Blessings off the Tavern floor.
const OPEN = 319;
const BLESSING = 1592;
const BLESSING_MAP_ITEM = 56;
const TAVERN = "tavern";

const QUESTS = [320, 321];

// Small chunks keep each op short: the sweep hands in whichever of the two
// counters filled first, so no round kills far past a full counter.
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
  // The two repeatables do not exist until Seven Sisters is done, and a map-item
  // quest cannot be skipped: the seven blessings are the quest.
  if (!bot.quest(OPEN).done()) {
    bot.questPlan(
      OPEN,
      {
        [String(BLESSING)]: [
          { gather: { id: BLESSING_MAP_ITEM, map: TAVERN, qty: 7 } },
        ],
      },
      { choice: 0 }
    );
  }

  bot.quest.register(QUESTS, { choice: 0, interval: 0 });
  try {
    let before = readRep();
    let stalled = 0;
    while (before.rank < TARGET) {
      // The travel re-establishes the room every round; a bare cell jump would
      // assume it. Both counters drop in this one cell -- Pine Grizzly's Bear
      // Skin and Red Shell Turtle's Red Turtle Shell -- so the kill is a wildcard
      // and the sweep sorts out which turn-in it filled.
      bot.travel(MAP, CELL, PAD);
      bot.kill({ monster: "*", count: ROUND });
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
              " rounds in the Pines"
          );
        }
      }
      before = now;
    }
  } finally {
    bot.quest.unregister(QUESTS);
  }

  const done = readRep();
  bot.notify(FACTION + ": rank " + done.rank + ", " + done.rep + " rep");
} else {
  bot.notify(FACTION + ": already rank " + readRep().rank);
}
