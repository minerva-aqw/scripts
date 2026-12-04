/// name: Kathool Adept - Call of Kathool
/// desc: Quest 10920: one Mad Morsel for the class itself.

const QUEST = 10920;
const MAP = "callofkathool";
const MORSEL = 104534;
const CLASS_ITEM = 104429;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Kathool Adept already owned");
} else {
  if (!bot.quest(10918).done() && !bot.quest(10919).done()) {
    stopRun("kathool adept: 10920 stays locked until 10918 or 10919 is done, run 10-bottom-feeder");
  }

  // The morsel is a temp drop, and the class is the quest's own reward.
  bot.questPlan(
    QUEST,
    {
      "104534": [
        { farm: { item: MORSEL, monster: "Mad Morsel", map: MAP, source: "temp", timeout: 900 } },
      ],
    },
    { choice: 0 }
  );

  // The class is a turn-in reward and can land as a floor drop.
  if (heldQty(CLASS_ITEM) < 1) bot.pickupNow(CLASS_ITEM);
  if (heldQty(CLASS_ITEM) < 1) stopRun("kathool adept: 10920 finished without the class in the bag");
  bot.notify("Kathool Adept unlocked");
}
