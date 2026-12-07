/// name: Blacksmithing reputation
/// desc: Rank 10 Blacksmithing: the lost-sock quest to rank 4, then Monster Machining's hydra scales, Dread Klunk trophies and a Creature Shard per turn-in.

const FACTION = "Blacksmithing";
const TARGET = 10;
// Below rank 4 the socks pay better for the walk than 75 hydra scales do; the
// reference switches quests at the same rung.
const LOW_RANK = 4;

const SOCKS = 2777;
const FURRY = 18424;
const SLIMY = 16490;
// Magic Sock it To You lists the Glowing Sock three times (x1, x2, x3); the sock
// is a reward nobody needs, so the first row is fine and the turn-in is legal.
const SOCK_ROW = 0;

const MACHINING = 8736;
const SCALE = 43797;
const TROPHY = 23690;
const SHARD = 7990;
const SCALE_NEED = 75;
const TROPHY_NEED = 15;
const SHARD_NEED = 1;

// Passes with nothing gained on the faction before the run calls it stuck.
const STALL = 4;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it. `repToRank` is
// the rank's own threshold and does not move between rank-ups, so progress is
// read off the cumulative `rep`.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep(FACTION) as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

function gained(now: { rank: number; rep: number }, before: { rank: number; rep: number }): boolean {
  return now.rank > before.rank || now.rep > before.rep;
}

let rank = readRep().rank;

if (rank >= TARGET) {
  bot.notify("Blacksmithing is already rank " + rank);
} else {
  bot.notify("Blacksmithing: rank " + rank + ", farming to " + TARGET);

  // The socks: two Furry off the greenguard Wolf, five Slimy off the
  // greenguardwest Slime, and a registered sweep hands each set in as it fills.
  if (rank < LOW_RANK) {
    bot.quest.register([SOCKS], { choice: SOCK_ROW, interval: 0 });
    let before = readRep();
    let stalled = 0;
    try {
      // A kill only fights what stands in the current cell, so each room is
      // located first: the sock monsters are not in either map's arrival cell,
      // and a bare kill there fails as "no Wolf in cell Enter".
      while (rank < LOW_RANK) {
        bot.travel("greenguardeast");
        const wolfRoom = findMonsterCell("Wolf", "greenguardeast");
        bot.kill({ monster: "Wolf", map: "greenguardeast", cell: wolfRoom, count: 5 });
        bot.travel("greenguardwest");
        const slimeRoom = findMonsterCell("Slime", "greenguardwest");
        bot.kill({ monster: "Slime", map: "greenguardwest", cell: slimeRoom, count: 5 });
        const now = readRep();
        if (gained(now, before)) {
          stalled = 0;
          if (now.rank > before.rank) bot.notify("Blacksmithing: rank " + now.rank + "/" + TARGET);
        } else {
          stalled += 1;
          if (stalled >= STALL) {
            stopRun("Blacksmithing stuck at rank " + now.rank + " on the sock quest, " + STALL + " rounds without rep");
          }
        }
        before = now;
        rank = now.rank;
      }
    } finally {
      bot.quest.unregister([SOCKS]);
    }
  }

  // Monster Machining: 75 Hydra Scale Pieces, 15 Monster Trophies and one
  // Creature Shard a turn-in, all of them permanent and consumed.
  //
  // Fought and farmed under a registered sweep, not a plan per turn-in: a plan
  // parks on its own hand-in until the next read, and the repeatable that reads
  // active again one tick after its turn-in is exactly what leaves a run doing
  // nothing after a single turn-in. The sweep has no such state.
  if (rank < TARGET) {
    bot.quest.register([MACHINING], { interval: 0 });
    let before = readRep();
    let stalled = 0;
    try {
      while (rank < TARGET) {
        bot.farm({
          item: SCALE,
          qty: SCALE_NEED,
          monster: "Hydra Head 25",
          map: "hydrachallenge",
          timeout: 900,
          noProgressTimeout: 0,
        });
        bot.farm({ item: SHARD, qty: SHARD_NEED, monster: "Creature Creation", map: "maul", timeout: 900, noProgressTimeout: 0 });
        bot.farm({ item: TROPHY, qty: TROPHY_NEED, monster: "Dread Klunk", map: "towerofdoom", timeout: 900, noProgressTimeout: 0 });
        const now = readRep();
        if (gained(now, before)) {
          stalled = 0;
          if (now.rank > before.rank) bot.notify("Blacksmithing: rank " + now.rank + "/" + TARGET);
        } else {
          stalled += 1;
          if (stalled >= STALL) {
            stopRun(
              "Blacksmithing stuck at rank " +
                now.rank +
                " after " +
                STALL +
                " full Monster Machining sets with no rep — the hand-in was refused, or the quest is not open"
            );
          }
        }
        before = now;
        rank = now.rank;
      }
    } finally {
      bot.quest.unregister([MACHINING]);
    }
  }

  bot.notify("Blacksmithing reached rank " + rank);
}
