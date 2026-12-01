/// name: Battle Ground E - Gold
/// desc: Sweep the Battle Ground E opponents while the two war quests turn in, until the gold floor is met.

const MAP = "battlegrounde";
const CELL = "r2";
const PAD = "Center";

// "Level 46-60" and "Level 61-75": ten opponents each, 7 000 and 10 000 gold.
// Both are registered and the client takes whichever its level range allows.
const QUESTS = [3991, 3992];
const GOLD = 100000000;

requireLevel("Battle Ground E gold", 61);

let me = bot.me() as { gold: number };
if (me.gold < GOLD) {
  bot.travel(MAP, CELL, PAD);
  bot.quest.register(QUESTS);
  try {
    while (me.gold < GOLD) {
      bot.kill({ monster: "*", count: 10 });
      me = bot.me() as { gold: number };
    }
  } finally {
    bot.quest.unregister(QUESTS);
  }
}

bot.notify("Battle Ground E: " + GOLD + " gold reached");
