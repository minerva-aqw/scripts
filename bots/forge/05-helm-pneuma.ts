/// name: Pneuma
/// desc: Unlock the Pneuma Forge helm enhancement: the Mage class from Classhalla and 650 Ethereal Essence from the Tower of Doom's floor 8.

const QUEST = 8827;
const SLOT = 159;
const TOP = 10;
const LEVEL = 70;
const RANK = 7;
const FACTION_RANK = 10;
const ESSENCE = 71878;
const NEED = 650;

// The helm line is walked in tier order and this link reads the one before it.
const PREV = 8826;
// 8827's own accept list is the class, so a run without it cannot take the quest.
const CLASS = 15653;
const CLASS_NAME = "Mage";
const CLASS_SHOP = 174;
const CLASSHALLA = "classhalla";

const CLASS_ROUTE =
  "Classhalla rent sells it for gold, and it has to be ranked before the quest takes it";

function owned(item: number | string): boolean {
  const record = bot.itemState(item) as { presence: string; banked: string };
  return record.presence === "present" || record.banked === "present";
}

function unlock(): void {
  openQuestSlot("pneuma", SLOT, TOP);

  if (!owned(CLASS)) {
    buyStock(CLASS_SHOP, CLASSHALLA, CLASS, CLASS_NAME, 1);
    if (!owned(CLASS)) {
      stopRun("pneuma: shop " + CLASS_SHOP + " in " + CLASSHALLA + " did not hand over " + CLASS_NAME + " — " + CLASS_ROUTE);
    }
  }
  if (!bot.quest(QUEST).available()) {
    // The class is the accept row this file reads, but the real gate can also be a
    // Blacksmithing rank past the 7 checked here, so both are named.
    stopRun(
      "pneuma: quest " + QUEST + " still refuses with " + CLASS_NAME + " in the bag — it may want a "
        + "higher Blacksmithing rank than this bot checks, or the class ranked up; " + CLASS_ROUTE
    );
  }

  bot.notify("Pneuma: " + NEED + " Ethereal Essence from floor 8");
  bot.questPlan(QUEST, {
    "71878": [
      {
        farm: {
          item: ESSENCE,
          monster: "*",
          cell: "r8",
          pad: "Left",
          map: "towerofdoom10",
          // One fight is the whole room: the mission counts every monster the
          // cell lists and holds them to a single kill ceiling. Floor 8 is a
          // many-monster wave, so the default 180s trips mid-wave and reports
          // "farm * timed out" with the essence still short.
          timeout: 900,
        },
      },
    ],
  });
  bot.notify("Pneuma unlocked");
}

if (bot.quest(QUEST).done()) {
  bot.notify("Pneuma is already unlocked");
} else {
  requireLevel("pneuma", LEVEL);
  requireRank("pneuma", "Evil", FACTION_RANK);
  requireRank("pneuma", "Blacksmithing", RANK);
  if (!bot.quest(PREV).done()) {
    stopRun("pneuma: run bots/forge/04-helm-anima.ts first, quest " + PREV + " is not done");
  }
  unlock();
}
