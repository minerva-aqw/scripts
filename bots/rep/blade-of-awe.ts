/// name: Blade of Awe reputation
/// desc: Farm the Blade of Awe faction to rank 10 by re-turning in Find the Hilt! on the Skeletal Vikings in the Castle Undead, after opening the quest chain.

const MAP = "castleundead";
const CELL = "Enter";
const PAD = "Left";
const FACTION = "Blade of Awe";
const TARGET = 10;

// The chain that opens the faction, slot 123 rungs 1 to 5. Rungs 1 to 4 are the
// four pieces; rung 5 is the Runes.
const STONEWRIT = 2933;
const HANDLE = 2934;
const HILT = 2935;
const BLADE_QUEST = 2936;
const RUNES = 2937;

// Small chunks keep each op short: the sweep turns a hilt in the moment the drop
// lands, so no round kills far past a full counter.
const ROUND = 5;
const STALL_ROUNDS = 30;

// Each piece is non-stackable and sits in the backpack (bTemp 0), so the
// requirement item and the drop are the same id.
const STONEWRIT_FILL: QuestPlanHandlers = {
  "17483": [{ farm: { item: 17483, monster: "Sketchy Dragon", map: "j6" } }],
};
const HANDLE_FILL: QuestPlanHandlers = {
  "17484": [{ farm: { item: 17484, monster: "Fire Elemental", map: "gilead" } }],
};
const BLADE_FILL: QuestPlanHandlers = {
  "17486": [{ farm: { item: 17486, monster: "Hydra Head", map: "hydra" } }],
};
// Escherion takes no damage while the Staff of Inversion stands, and the staff
// respawns twelve seconds after it dies. Declaring it a blocker therefore hands
// the fight to a spawn that always comes back: the mission keeps preempting to
// the staff and never lands a hit on Escherion. Targeting the room instead is
// what the reference does (`AggroMonsters` on) — the staff is killed as the
// weakest thing in the cell, Escherion is open for the window, repeat.
const RUNES_FILL: QuestPlanHandlers = {
  "17487": [
    {
      farm: {
        item: 17487,
        monster: "Escherion", blockers: "Staff of Inversion",
        cell: "Boss",
        map: "escherion",
        timeout: 600,
      },
    },
  ],
};

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it. `repToRank` is
// the rank's own threshold and only moves when the rank does; the cumulative
// `rep` is what every turn-in moves, so that is the progress read.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep(FACTION) as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

function takePiece(quest: number, fills: QuestPlanHandlers): void {
  if (bot.quest(quest).done()) return;
  bot.questPlan(quest, fills, { choice: 0 });
}

function farmHilts(): void {
  bot.quest.register(HILT, { interval: 0 });
  try {
    let before = readRep();
    let stalled = 0;
    while (before.rank < TARGET) {
      // The travel re-establishes the room every round; a bare cell jump would
      // assume it.
      bot.travel(MAP, CELL, PAD);
      bot.kill({ monster: "Skeletal Viking", count: ROUND });
      const now = readRep();
      if (now.rank > before.rank || now.rep > before.rep) {
        stalled = 0;
        if (now.rank > before.rank) bot.notify(FACTION + ": rank " + now.rank);
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          throw new Error(
            FACTION +
              ": stuck at rank " +
              now.rank +
              ", " +
              now.rep +
              " rep, after " +
              STALL_ROUNDS +
              " rounds of Skeletal Vikings"
          );
        }
      }
      before = now;
    }
  } finally {
    bot.quest.unregister(HILT);
  }
}

if (readRep().rank >= TARGET) {
  bot.notify(FACTION + ": already rank " + readRep().rank);
} else {
  // Find the Hilt! is the chain's repeatable quest and the faction's only
  // repeat turn-in, but it does not exist until the chain has opened it. The
  // Blade and Runes quests are walked after the rep grind because a hilt
  // turn-in writes slot 123 back to rung 3, and the museum shop reads that slot.
  takePiece(STONEWRIT, STONEWRIT_FILL);
  takePiece(HANDLE, HANDLE_FILL);

  farmHilts();

  takePiece(BLADE_QUEST, BLADE_FILL);
  takePiece(RUNES, RUNES_FILL);

  const done = readRep();
  bot.notify(FACTION + ": rank " + done.rank + ", " + done.rep + " rep");
}
