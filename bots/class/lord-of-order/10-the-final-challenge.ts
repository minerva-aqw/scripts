/// name: Lord of Order - The Final Challenge
/// desc: Daily 10 of 10: quest 7165, Champion of Chaos in the raid room, and the class itself.

const QUEST = 7165;
const CLASS_ITEM = 50741;
const CLASS_CHOICE = 0;

if (heldQty(CLASS_ITEM) > 0) {
  bot.notify("Lord of Order already owned");
} else if (bot.quest(QUEST).done()) {
  bot.notify("Lord of Order: The Final Challenge is turned in but the class is not in the bag, check the reward choice");
} else {
  requireDaily("lord of order the final challenge", QUEST);

  // A raid room: the Champion outlives the default fight ceiling, and the
  // attempt needs a party in the instance.
  bot.questPlan(
    QUEST,
    {
      "50726": [
        {
          farm: {
            item: 50726,
            monster: "Champion of Chaos",
            map: "ultradrakath",
            timeout: 1800,
            noProgressTimeout: 0,
          },
        },
      ],
    },
    { choice: CLASS_CHOICE }
  );

  if (heldQty(CLASS_ITEM) < 1) stopRun("lord of order: 7165 turned in without a Lord of Order in the bag");
  bot.notify("Lord of Order unlocked");
}
