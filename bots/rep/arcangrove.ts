/// name: Arcangrove reputation
/// desc: Farm the Arcangrove repeatable quests until the faction reaches rank 10.

const MAP = "arcangrove";
const QUESTS = [794, 795, 796, 797, 798, 799, 800, 801];
const TARGET = 10;

let rank = bot.rep("Arcangrove").rank;

if (rank < TARGET) {
  bot.travel(MAP);
  bot.quest.register(QUESTS);
  try {
    while (rank < TARGET) {
      bot.cell("LeftBack", "Left");
      bot.kill({ monster: "*", count: 10 });
      bot.cell("RightBack", "Left");
      bot.kill({ monster: "*", count: 10 });
      rank = bot.rep("Arcangrove").rank;
    }
  } finally {
    bot.quest.unregister(QUESTS);
  }
}

bot.notify("Arcangrove reputation reached rank " + rank);
