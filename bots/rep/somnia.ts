/// name: Somnia reputation
/// desc: Farm the three repeatable Somnia quests until the faction reaches rank 10.

const MAP = "somnia";
const TARGET = 10;

// Dream Truffles, Simple Orphium Blade, Dreamsilk Hair. All three are slot-less
// repeatables, so the sweep can take and hand them in while the kills run.
const TRUFFLE_QUEST = 7665;
const ORPHIUM_QUEST = 7666;
const DREAMSILK_QUEST = 7669;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function somniaRank(): number {
  const record = bot.rep("Somnia") as { found: boolean; rank: number };
  return record.found ? record.rank : 0;
}

// One turn-in each: 8 truffles, 8 ore, 5 silk.
const ROUND: { monster: string; count: number }[] = [
  { monster: "Nightspore", count: 8 },
  { monster: "Orpheum Elemental", count: 8 },
  { monster: "Dream Larva", count: 5 },
];

let rank = somniaRank();

if (rank < TARGET) {
  bot.travel(MAP);
  bot.quest.register([TRUFFLE_QUEST, ORPHIUM_QUEST, DREAMSILK_QUEST]);
  try {
    while (rank < TARGET) {
      for (const leg of ROUND) {
        bot.cell(findMonsterCell(leg.monster, MAP));
        bot.kill({ monster: leg.monster, count: leg.count });
      }
      rank = somniaRank();
    }
  } finally {
    bot.quest.unregister([TRUFFLE_QUEST, ORPHIUM_QUEST, DREAMSILK_QUEST]);
  }
}

bot.notify("Somnia reputation: rank " + somniaRank());
