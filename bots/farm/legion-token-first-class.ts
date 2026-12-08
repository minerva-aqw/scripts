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
// cosmetic second. `choice` is the reward's own item id, not its row: 6521 is
// the Legion Token, and naming it is what picks those 120 over the cosmetic.
const TOKEN_ROW = TOKEN;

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

  // One pass per round, run by hand rather than through the registered sweep:
  // the sweep answers "filling" or "refused" into a trace nobody reads, and the
  // question this bot has to answer when nothing lands is which of those it is.
  // An explicit accept and an explicit turn-in both come back with the server's
  // own words on a refusal.
  const quest = bot.quest(QUEST);
  let before = tokens();
  let stalled = 0;
  let why = "";

  while (tokens() < WANT) {
    // Accept first: the brooch the boss grants is a counter only a running quest
    // can bank, and this arm is the reason the first runs kept killing a boss
    // whose drop went nowhere.
    if (quest.active() !== true) quest.accept();

    // The boss is solo-scale: one instance, so one kill a round, and the fight
    // names its own ceiling.
    bot.kill({
      monster: BOSS,
      map: MAP,
      cell: CELL,
      pad: PAD,
      count: 1,
      timeout: 1800,
      // The brooch is a temp grant and needs no floor claim, but naming it costs
      // nothing and covers a client that puts it on the floor instead.
      pickup: BROOCH,
    });

    const info = quest.info() as { active?: boolean; ready?: boolean };
    why =
      "active=" + String(info.active) + " ready=" + String(info.ready) + " brooch=" + ((bot.itemState(BROOCH) as { qty: number }).qty || 0);
    if (info.ready === true) {
      quest.turnIn(TOKEN_ROW);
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
            "); the brooch has to be banked while the quest is running"
        );
      }
    }
  }
  bot.notify("Legion Token: " + tokens() + "/" + WANT + " from " + BOSS);
}
