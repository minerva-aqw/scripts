/// name: Legion Token (First Class Entertainment)
/// desc: Legion Tokens off the legionarena boss: one Axeros' Brooch a kill and 120 tokens a turn-in, against Dreadrock's six kills for ten.

const TOKEN = 6521;
const WANT = 40000;

// First Class Entertainment, 6743: one Axeros' Brooch (a temp counter the boss
// grants on the kill) for 120 Legion Tokens. A repeatable, so nothing here
// needs a slot ladder.
const QUEST = 6743;
const BROOCH = 47477;
// The reward list is 120 Legion Tokens first and the Underworld Dragon Guard
// cosmetic second, so the token is row 0.
const TOKEN_ROW = 0;

const MAP = "legionarena";
const CELL = "Boss";
const PAD = "Left";
const BOSS = "Legion Fiend Rider";

// Rounds of the boss with no token landing before the run calls it stuck.
const STALL_ROUNDS = 20;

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

  // A registered sweep, not a turn-in per kill: the brooch is a temp counter, so
  // the quest arms and hands itself in while the boss loop keeps killing, and
  // there is no plan pacing a turn-in to be stuck behind. The token is row 0 of
  // the reward list.
  bot.quest.register([QUEST], { choice: TOKEN_ROW, interval: 0 });
  let before = tokens();
  let stalled = 0;
  try {
    while (tokens() < WANT) {
      // The boss is solo-scale: one instance, so one kill a round, and the
      // fight names its own ceiling.
      bot.kill({
        monster: BOSS,
        map: MAP,
        cell: CELL,
        pad: PAD,
        count: 1,
        timeout: 1800,
        // The brooch is a temp grant and needs no floor claim, but naming it
        // costs nothing and covers a client that puts it on the floor instead.
        pickup: BROOCH,
      });
      const now = tokens();
      if (now > before) {
        stalled = 0;
        before = now;
        if (now % 1200 < 120) bot.notify("Legion Token: " + now + "/" + WANT);
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          stopRun(
            "legion token (first class entertainment): " +
              STALL_ROUNDS +
              " rounds of " +
              BOSS +
              " with no token — the quest is not turning in (is " +
              QUEST +
              " open on this character?)"
          );
        }
      }
    }
  } finally {
    bot.quest.unregister([QUEST]);
  }
  bot.notify("Legion Token: " + tokens() + "/" + WANT + " from " + BOSS);
}
