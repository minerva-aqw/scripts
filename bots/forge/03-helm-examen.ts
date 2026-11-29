/// name: Examen
/// desc: Unlock the Examen Forge helm enhancement.

const QUEST = 8825;
const SLOT = 159;
const TOP = 10;
const LEVEL = 70;
const RANK = 7;
const ESSENCE = 71878;
const NEED = 250;

function unlock(): void {

  openQuestSlot("examen", SLOT, TOP);

  bot.notify("Examen: " + NEED + " Ethereal Essence from floor 8");
  bot.questPlan(QUEST, {
    "71878": [
      {
        farm: {
          item: ESSENCE,
          monster: "*",
          cell: "r8",
          map: "towerofdoom10",
        },
      },
    ],
  });
  bot.notify("Examen unlocked");
}

if (bot.quest(QUEST).done()) {
  bot.notify("Examen is already unlocked");
} else {
  requireLevel("examen", LEVEL);
  requireRank("examen", "Blacksmithing", RANK);
  unlock();
}
