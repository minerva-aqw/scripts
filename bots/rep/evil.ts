/// name: Evil reputation
/// desc: Farm the Evil faction to rank 10: Slimes to rank 4, then the bone quests.

const BRIDGE = "swordhavenbridge";
const START = 364;
const RANK_4 = 4;
const TARGET = 10;

// Past rank 4 the reference splits by membership: a member turns in the
// furniture quest in `sleuthhound`, everyone else turns in the bones from
// `castleundead`. Both are repeatable and swept from the tick.
const member = bot.me().upgraded === true;
const MAP = member ? "sleuthhound" : "castleundead";
const QUESTS = member ? [366, 367] : [367];

// A quest gated on the Evil side cannot be accepted while the character is
// Good or Chaos, and there is no readable echo of the switch: the accept that
// follows is the check.
// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function evilRank(): number {
  const record = bot.rep("Evil") as { found: boolean; rank: number };
  return record.found ? record.rank : 0;
}

bot.align("evil");

if (evilRank() < RANK_4) {
  bot.travel(BRIDGE);
  bot.quest.register([START]);
  try {
    while (evilRank() < RANK_4) {
      bot.kill({ monster: "Slime", count: 10 });
    }
  } finally {
    bot.quest.unregister([START]);
  }
}

if (evilRank() < TARGET) {
  bot.travel(MAP);
  if (member) {
    // The furniture stands in one room of the house, which the reference finds
    // by hunting the piece; here the room is read from the live census.
    const seat = bot.locate("Chair") as { found: boolean; cell: string };
    if (!seat.found) stopRun("evil reputation: no Chair in " + MAP);
    bot.cell(seat.cell, "Left");
  } else {
    bot.cell("Enter", "Left");
  }
  bot.quest.register(QUESTS);
  try {
    while (evilRank() < TARGET) {
      bot.kill({ monster: "*", count: 10 });
    }
  } finally {
    bot.quest.unregister(QUESTS);
  }
}

bot.notify("Evil reputation: rank " + evilRank());
