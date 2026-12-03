/// name: Mysterious Dungeon reputation
/// desc: Farm the repeatable Cursed Artifact Shop quest until the faction reaches rank 10.

const MAP = "cursedshop";
const ENTRY_QUEST = 5428;
const SHOP_ENTRY = 4803;
const FARM_QUEST = 5429;
const TARGET = 10;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function dungeonRank(): number {
  const record = bot.rep("Mysterious Dungeon") as { found: boolean; rank: number };
  return record.found ? record.rank : 0;
}

let rank = dungeonRank();

if (rank < TARGET) {
  // The farm quest sits behind a once-only map object, so the shop entry is
  // clicked before the registration starts sweeping.
  if (!bot.quest(ENTRY_QUEST).done()) {
    bot.questPlan(ENTRY_QUEST, {
      "36921": [{ gather: { id: SHOP_ENTRY, map: MAP } }],
    });
  }

  bot.travel(MAP);
  bot.cell(findMonsterCell("Antique Chair", MAP));
  bot.quest.register(FARM_QUEST);
  try {
    while (rank < TARGET) {
      bot.kill({ monster: "Antique Chair", count: 10 });
      rank = dungeonRank();
    }
  } finally {
    bot.quest.unregister(FARM_QUEST);
  }
}

bot.notify("Mysterious Dungeon reputation: rank " + dungeonRank());
