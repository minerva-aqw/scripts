/// name: Yokai reputation
/// desc: Farm the repeatable Pockey Challenge quest until the faction reaches rank 10.

const MAP = "dragonkoiz";
const QUEST = 383;
const PIECE = 2023;
const TARGET = 10;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function yokaiRank(): number {
  const record = bot.rep("Yokai") as { found: boolean; rank: number };
  return record.found ? record.rank : 0;
}

let rank = yokaiRank();

while (rank < TARGET) {
  bot.questPlan(QUEST, {
    "2023": [{
      farm: {
        item: PIECE,
        monster: "Pockey Chew",
        map: MAP,
        source: "temp",
      },
    }],
  });
  rank = yokaiRank();
}

bot.notify("Yokai reputation reached rank " + rank);
