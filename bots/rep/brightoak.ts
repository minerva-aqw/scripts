/// name: Brightoak reputation
/// desc: Farm quest 4667 Unlocking the Guardian's Mouth in elfhame until Brightoak reputation reaches rank 10.
///
/// The reference refuses to farm this quest until it is open, because 4667 is the
/// Elfame puzzle and the saga is what puts it there: it arrives as rung 17 of the
/// Brightoak arc, so a character that has not walked to Elfame has no repeatable to
/// farm at all. That gate is checked by asking the server, not by the client's
/// availability replica — a refusal comes back in the server's own words.

const MAP = "elfhame";
const QUEST = 4667;
// "Puzzle Completed": the Elfame puzzle object, one click a turn-in.
const PUZZLE = 3984;
const REQUIREMENT = "32211";
const TARGET = 10;
// Rounds with no rep movement before the run calls it stuck. The first rank
// through the ninth pay more than the tenth, so this is generous on purpose.
const STALL_ROUNDS = 40;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0. The cumulative `rep` is what moves every
// turn-in; `repToRank` only moves when the rank does.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep("Brightoak") as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

const start = readRep();

if (start.rank >= TARGET) {
  bot.notify("Brightoak reputation already rank " + start.rank);
} else {
  // `questPlan` accepts a repeatable on its own, so this first accept is the gate
  // check: it is the one place the server's refusal has a useful message attached.
  const quest = bot.quest(QUEST);
  if (quest.active() !== true) {
    try {
      quest.accept();
    } catch (error) {
      stopRun(
        "brightoak reputation: the game refused quest " +
          QUEST +
          " — " +
          String(error) +
          ". It is the Elfame puzzle, so run bots/story/brightoak.ts to Elfame first"
      );
    }
    if (bot.quest(QUEST).active() !== true) {
      stopRun(
        "brightoak reputation: quest " +
          QUEST +
          " accepted without an error but the tracker does not list it"
      );
    }
  }

  let before = start;
  let stalled = 0;
  let rank = start.rank;
  while (rank < TARGET) {
    // One turn-in a pass: the puzzle object is clicked by `gather`, which waits
    // for the grant, and the plan hands the quest in itself.
    bot.questPlan(QUEST, {
      [REQUIREMENT]: [{ gather: { id: PUZZLE, map: MAP, qty: 1 } }],
    });

    const now = readRep();
    if (now.rep > before.rep || now.rank > before.rank) {
      stalled = 0;
      if (now.rank > before.rank) bot.notify("Brightoak reputation: rank " + now.rank);
    } else {
      stalled += 1;
      if (stalled >= STALL_ROUNDS) {
        stopRun(
          "brightoak reputation: stuck at rank " +
            now.rank +
            ", " +
            now.rep +
            " rep, after " +
            STALL_ROUNDS +
            " turn-ins of " +
            QUEST
        );
      }
    }
    before = now;
    rank = now.rank;
  }

  bot.notify("Brightoak reputation reached rank " + rank);
}
