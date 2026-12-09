/// name: Legion Token (First Class Entertainment)
/// desc: Legion Tokens off the legionarena boss: Axeros' Brooch is a 4% drop off Legion Fiend Rider and pays 120 tokens a turn-in, so about twenty-five kills per 120.

const TOKEN = 6521;
const WANT = 40000;

// First Class Entertainment, 6743: one Axeros' Brooch (a temp counter the boss
// grants on the kill) for 120 Legion Tokens. A repeatable, so nothing here
// needs a slot ladder.
const QUEST = 6743;
const BROOCH = 47477;
// The reward list is 120 Legion Tokens first and the Underworld Dragon Guard
// cosmetic second. `choice` is the reward's own item id, not its row: 6521 is
// the Legion Token, and naming it is what picks those 120 over the cosmetic.
const TOKEN_ROW = TOKEN;

const MAP = "legionarena";
const CELL = "Boss";
const PAD = "Left";
const BOSS = "Legion Fiend Rider";

// The brooch is a 4% drop (wiki: Legion Fiend Rider, Legion Arena), so about one
// kill in twenty-five pays and most streaks of twenty kills pay nothing at all —
// 0.96^20 is 44%. The stall therefore cannot be a round count worth watching; it
// is set where a dropped connection is likelier than the streak: 300 dry kills is
// 0.96^300, about five in a million.
const STALL_ROUNDS = 300;

// Legion progression is slot 31. Rungs 1 to 5 are the Undead Champion Initiation
// (789-793), which is the joining itself; rung 6 is where every Legion repeatable
// sits, this one included. So joined is rung 5 — asking for rung 6 asked for a
// turn-in this bot has not made yet, and sent a character who had just joined
// away to finish a chain it had already finished.
const LEGION_SLOT = 31;
const LEGION_JOINED = 5;

function tokens(): number {
  return (bot.itemState(TOKEN) as { qty: number }).qty || 0;
}

/// The cell the rider is actually standing in, read from the room after the
/// travel. `kill` fights the cell it is in and never hunts, so the reference's
/// route is entered first and the census then says where he is: the arena's
/// screens are the client's, and a mission that starts in a cell he is not in
/// reports it as "no Legion Fiend Rider in cell <whatever cell I was in>", which
/// is what the run in the report did from r4.
function riderCell(): string {
  const spot = bot.locate(BOSS) as { found: boolean; cell?: string; cells?: string[] };
  if (spot.found && spot.cell) {
    if (spot.cell !== CELL) bot.notify("Legion Token: " + BOSS + " stands in " + spot.cell);
    return spot.cell;
  }
  const seen = spot.cells?.length ? " (cells: " + spot.cells.join(", ") + ")" : "";
  stopRun(
    "legion token (first class entertainment): no " +
      BOSS +
      " anywhere in " +
      MAP +
      seen +
      " — the " +
      CELL +
      " screen is the arena's own, so the room did not carry it"
  );
  return CELL;
}

if (tokens() >= WANT) {
  bot.notify("Legion Token: already " + tokens());
} else {
  const rung = bot.questValue(LEGION_SLOT) as number;
  if (!(rung >= LEGION_JOINED)) {
    stopRun(
      "legion token (first class entertainment): this character is not Legion — slot " +
        LEGION_SLOT +
        " is at rung " +
        rung +
        " and joining leaves it at " +
        LEGION_JOINED +
        " — run bots/join-the-legion.ts (its Undead Champion Initiation is 789-793)"
    );
  }

  // One pass per round, run by hand rather than through the registered sweep:
  // the sweep answers "filling" or "refused" into a trace nobody reads, and the
  // question this bot has to answer when nothing lands is which of those it is.
  // An explicit accept and an explicit turn-in both come back with the server's
  // own words on a refusal.
  // One line of arithmetic before the first kill, because the number is not what
  // the name suggests: a 4% brooch makes this the slowest token method in the
  // game, and 40000 is around eight thousand kills. Knowing that on the first
  // screen is better than finding it out two hours in.
  bot.notify(
    "Legion Token: " +
      BOSS +
      " pays about one brooch in twenty-five for 120 tokens — " +
      WANT +
      " is around " +
      Math.round((WANT / 120) * 25) +
      " kills"
  );

  const quest = bot.quest(QUEST);
  let before = tokens();
  let stalled = 0;
  let why = "";
  // A turn-in the server refuses is the one thing this bot has to report in the
  // game's own words: `ready` is the client's arm flag, and a flag that never
  // arms is exactly the "it kills and kills but never hands the quest in" the
  // first arena runs showed.
  let refusals = 0;
  let refusal = "";

  // The room is entered and read once, then kept: a round that fails re-reads it
  // on the next pass, because a death or a respawn moves the avatar and the cell
  // it was standing in says nothing about the one it is in now.
  let room = "";
  let walkFailures = 0;

  while (tokens() < WANT) {
    // Accept first: the brooch the boss grants is a counter only a running quest
    // can bank, and this arm is the reason the first runs kept killing a boss
    // whose drop went nowhere.
    if (quest.active() !== true) quest.accept();

    if (room === "") {
      // The reference's own route first (Boss from the left pad); if this client
      // names the screens differently the join alone is enough, because the
      // census below is what says where the rider is.
      try {
        bot.travel(MAP, CELL, PAD);
      } catch (error) {
        bot.travel(MAP);
      }
      room = riderCell();
    }

    // The boss is solo-scale: one instance, so one kill a round, and the fight
    // names its own ceiling.
    try {
      bot.kill({
        monster: BOSS,
        map: MAP,
        cell: room,
        pad: PAD,
        count: 1,
        timeout: 1800,
        // The brooch is a temp grant and needs no floor claim, but naming it
        // costs nothing and covers a client that puts it on the floor instead.
        pickup: BROOCH,
      });
    } catch (error) {
      // One dead round is not the run: the arena moves, and the next pass enters
      // and reads it again. Five in a row is the room saying it is not there.
      walkFailures += 1;
      room = "";
      if (walkFailures >= 5) throw error;
      bot.notify("Legion Token: round lost — " + String(error) + " (re-reading the room)");
      continue;
    }
    walkFailures = 0;

    const info = quest.info() as { active?: boolean; ready?: boolean };
    const brooch = (bot.itemState(BROOCH) as { qty: number }).qty || 0;
    why =
      "active=" + String(info.active) + " ready=" + String(info.ready) + " brooch=" + brooch;
    // Hand it in on the brooch, not only on the client's arm flag: the counter the
    // kill paid is the game's own answer, and the arm flag is the client's copy of
    // it — the copy is the part that goes stale.
    if (info.ready === true || brooch >= 1) {
      try {
        quest.turnIn(TOKEN_ROW);
        refusals = 0;
      } catch (error) {
        refusals += 1;
        refusal = String(error);
        if (refusals >= 3) {
          stopRun(
            "legion token (first class entertainment): the game refused quest " +
              QUEST +
              " three times with " +
              brooch +
              " Axeros' Brooch held — " +
              refusal
          );
        }
      }
    } else if (quest.active() !== true) {
      // Accept it again on the next pass; a refusal here is the server's answer
      // and the stall below will name it.
      quest.accept();
    }

    const now = tokens();
    if (now > before) {
      stalled = 0;
      before = now;
      if (now % 1200 < 120) bot.notify("Legion Token: " + now + "/" + WANT);
    } else {
      stalled += 1;
      // A dry streak is normal here, not news, but silence for minutes on end
      // reads as a hang on the phone. One line every twenty-five kills is the
      // honest cadence for a 4% drop.
      if (stalled % 25 === 0) {
        bot.notify(
          "Legion Token: " + stalled + " dry kills on " + BOSS + " (4% brooch), " + now + "/" + WANT + " tokens"
        );
      }
      if (stalled >= STALL_ROUNDS) {
        stopRun(
          "legion token (first class entertainment): " +
            STALL_ROUNDS +
            " rounds of " +
            BOSS +
            " with no token — quest " +
            QUEST +
            " reports " +
            why +
            " (choice " +
            TOKEN_ROW +
            (refusal === "" ? "" : ", last refusal: " + refusal) +
            "); the brooch drops from about one kill in twenty-five, so " +
            STALL_ROUNDS +
            " dry kills is a dead link, not bad luck"
        );
      }
    }
  }
  bot.notify("Legion Token: " + tokens() + "/" + WANT + " from " + BOSS);
}
