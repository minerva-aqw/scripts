/// name: Mythsong reputation
/// desc: Farm the repeatable Sugar, Sugar quest until Mythsong reputation reaches rank 10.

const MAP = "beehive";
const QUEST = 4829;
const HONEY = 33572;
const TARGET = 10;

let rank = bot.rep("Mythsong").rank;

while (rank < TARGET) {
  bot.questPlan(
    QUEST,
    {
      "33572": [{
        farm: {
          item: HONEY,
          monster: "Stinger",
          map: MAP,
          source: "temp",
        },
      }],
    },
    { choice: 0 }
  );
  rank = bot.rep("Mythsong").rank;
}

bot.notify("Mythsong reputation reached rank " + rank);
