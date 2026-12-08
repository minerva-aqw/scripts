/// name: Embersea reputation
/// desc: Farm the Embersea faction to rank 10 — Spreading Like Wildfire in Pyrewatch when the story reaches it, Slay the Blazebinders in Fireforge before that.

const FACTION = "Embersea";
const TARGET = 10;

// The two repeatables the reference picks between. The easy one pays 250 a
// turn-in and wants four Mirror Rebuilt off one map object; the fallback pays
// 500 and wants five Blazebinders killed.
const EASY = 4080;
const EASY_MAP = "pyrewatch";
const MIRROR_ITEM = 3162;
const MIRROR_COUNT = 4;

const HARD = 4228;
const HARD_MAP = "fireforge";
const BLAZE = "Blazebinder";
const BLAZE_ITEM = 29666;

// Slot 190 rung 13 is Spreading Like Wildfire's own rung, which is what the
// reference tests: below it the Pyrewatch route is not open yet.
const SLOT = 190;
const EASY_RUNG = 13;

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

function progressed(now: { rank: number; rep: number }, before: { rank: number; rep: number }): boolean {
  return now.rank > before.rank || now.rep > before.rep;
}

function watch(before: { rank: number; rep: number }, stalled: number, where: string): { before: { rank: number; rep: number }; stalled: number } {
  const now = readRep();
  if (progressed(now, before)) {
    if (now.rank > before.rank) bot.notify(FACTION + ": rank " + now.rank);
    return { before: now, stalled: 0 };
  }
  const next = stalled + 1;
  if (next >= STALL_ROUNDS) {
    throw new Error(
      FACTION +
        " reputation: stuck at rank " +
        now.rank +
        ", " +
        now.rep +
        " rep, after " +
        STALL_ROUNDS +
        " rounds of " +
        where
    );
  }
  return { before: now, stalled: next };
}

if (readRep().rank >= TARGET) {
  bot.notify(FACTION + ": already rank " + readRep().rank);
} else if ((bot.questValue(SLOT) as number) >= EASY_RUNG) {
  // Pyrewatch: one map object rebuilds the mirror, four rebuilds pay the turn-in,
  // and the registered sweep hands it in the moment the fourth lands.
  bot.quest.register(EASY, { interval: 0 });
  try {
    let state = { before: readRep(), stalled: 0 };
    while (state.before.rank < TARGET) {
      bot.travel(EASY_MAP);
      // One map object, four grants. `gatherState` clicks it and waits for the
      // grant, and the quest id lets it watch the turn-in counters as well, since
      // the granted temp id need not be the map object's own id.
      bot.gatherState(MIRROR_ITEM, EASY_MAP, MIRROR_COUNT, EASY);
      state = watch(state.before, state.stalled, "the Pyrewatch mirror");
    }
  } finally {
    bot.quest.unregister(EASY);
  }
  const done = readRep();
  bot.notify(FACTION + ": rank " + done.rank + ", " + done.rep + " rep");
} else {
  // Fireforge: five Blazebinders a turn-in. The reference pins this one by its
  // map instance id; the room names them, so the name is the selector here.
  bot.quest.register(HARD, { interval: 0 });
  try {
    let state = { before: readRep(), stalled: 0 };
    while (state.before.rank < TARGET) {
      bot.travel(HARD_MAP);
      bot.kill({ monster: BLAZE, count: ROUND });
      state = watch(state.before, state.stalled, BLAZE);
    }
  } finally {
    bot.quest.unregister(HARD);
  }
  const done = readRep();
  bot.notify(FACTION + ": rank " + done.rank + ", " + done.rep + " rep");
}
