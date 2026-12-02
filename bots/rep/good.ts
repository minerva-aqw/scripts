/// name: Good reputation
/// desc: Farm the Good faction to rank 10: slimes to rank 4, then the sewer or tomb quests, or the PoisonForest loyalty quest once that story is done.

const BRIDGE = "swordhavenbridge";
const SEWER = "sewer";
const TOMB = "castleundead";
const POISON = "poisonforest";

const SLIME_QUEST = 369;
const GRUMBLE_QUEST = 371;
const TOMB_QUEST = 372;
const LOYALTY_QUEST = 1952;
const STORY_END = 1955;

const RANK_4 = 4;
const TARGET = 10;

const member = (bot.me() as { upgraded: boolean }).upgraded === true;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function goodRank(): number {
  const record = bot.rep("Good") as { found: boolean; rank: number };
  return record.found ? record.rank : 0;
}

// A quest gated on the Good side cannot be taken while the character is Evil or
// Chaos, and the switch has no readable echo: the accept that follows is it.
bot.align("good");

// Quest 1955 is the top of the PoisonForest chain, so its own slot answers
// whether the loyalty quest is open. That one is worth the whole climb: it pays
// reputation on a repeatable turn-in instead of the bridge and tomb quests.
if (bot.quest(STORY_END).done()) {
  if (goodRank() < TARGET) {
    bot.travel(POISON);
    const cell = findMonsterCell("Burning Loyalist", POISON);
    bot.cell(cell);
    bot.quest.register(LOYALTY_QUEST, { choice: 0 });
    try {
      while (goodRank() < TARGET) {
        bot.kill({ monster: "Burning Loyalist", count: 10 });
      }
    } finally {
      bot.quest.unregister(LOYALTY_QUEST);
    }
  }
} else {
  if (goodRank() < RANK_4) {
    bot.travel(BRIDGE);
    bot.cell("Bridge", "Left");
    bot.quest.register(SLIME_QUEST);
    try {
      while (goodRank() < RANK_4) {
        bot.kill({ monster: "*", count: 10 });
      }
    } finally {
      bot.quest.unregister(SLIME_QUEST);
    }
  }

  // Past rank 4 the reference splits by membership: a member kills Grumble in
  // the sewer, everyone else turns in the tomb bones from Castle Undead.
  if (goodRank() < TARGET) {
    const map = member ? SEWER : TOMB;
    const quest = member ? GRUMBLE_QUEST : TOMB_QUEST;
    const monster = member ? "Grumble" : "*";
    // Cells and pads are the reference's own (CoreFarms.GoodREP): the tomb is
    // one room off `Enter`, the sewer one off `End`.
    bot.travel(map);
    bot.cell(member ? "End" : "Enter", member ? "Left" : "Spawn");
    bot.quest.register(quest);
    try {
      while (goodRank() < TARGET) {
        bot.kill({ monster, count: 10 });
      }
    } finally {
      bot.quest.unregister(quest);
    }
  }
}

bot.notify("Good reputation: rank " + goodRank());
