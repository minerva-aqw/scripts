/// name: Battle Ground E - Gold
/// desc: Sweep the Battle Ground E opponents while the two war quests turn in, until the gold floor is met.

const MAP = "battlegrounde";
const CELL = "r2";
const PAD = "Center";

// "Level 46-60" and "Level 61-75": ten opponents each, 7 000 and 10 000 gold.
// Both are registered and the client takes whichever its level range allows.
const QUESTS = [3991, 3992];
const GOLD = 100000000;

// Small chunks keep each op inside the fight ceiling; the sweep turns in
// mid-requirement so no round kills into a full counter.
const ROUND = 5;
const STALL_ROUNDS = 30;

requireLevel("Battle Ground E gold", 61);

let me = bot.me() as { gold: number };
if (me.gold < GOLD) {
  bot.travel(MAP, CELL, PAD);
  bot.quest.register(QUESTS, { interval: 0 });
  try {
    let stalled = 0;
    while (!bot.ShouldExit && me.gold < GOLD) {
      const before = me.gold;
      bot.kill({ monster: "*", count: ROUND });
      me = bot.me() as { gold: number };
      if (me.gold > before) {
        stalled = 0;
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          throw new Error("Battle Ground E stuck in " + MAP + " " + CELL + " with " + me.gold + "/" + GOLD + " gold after " + STALL_ROUNDS + " rounds");
        }
      }
    }
  } finally {
    bot.quest.unregister(QUESTS);
  }
}

bot.notify("Battle Ground E: " + GOLD + " gold reached");
