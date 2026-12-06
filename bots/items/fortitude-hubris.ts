/// name: Fortitude and Hubris
/// desc: Walk the SpellBlade saga 6593-6606 for the Fortitude + Hubris daggers. Needs level 45.

const SLOT = 285;
const FANDH = 45829;
const FANDH_NAME = "Fortitude + Hubris";

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

// Slot 285 walks values 1-13 through the saga, so a finished quest is a
// no-op and an interrupted run resumes where it was.
function runChainQuest(value: number, quest: number, handlers: QuestPlanHandlers, opts?: QuestPlanOpts): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers, opts);
}

if (owns(FANDH_NAME)) {
  bot.notify("Fortitude + Hubris: already in the bag");
} else {
  // The reference levels to 45 before the shadowrealm leg.
  requireLevel("fortitude and hubris", 45);

  // Qualifying Quest: the rock is the boss drop.
  runChainQuest(1, 6593, {
    "45805": [{ farm: { item: 45805, monster: "Balboa", map: "stalagbite", timeout: 900 } }],
  }, { choice: 0 });

  // Rest for the Not Very Wicked: the necklace is map object 6114 in tavern.
  runChainQuest(2, 6594, {
    "45807": [{ farm: { item: 45807, monster: "Red Shell Turtle", map: "pines" } }],
    "45808": [{ farm: { item: 45808, monster: "Pine Grizzly", map: "pines" } }],
    "45809": [{ farm: { item: 45809, monster: "Pine Troll", map: "pines" } }],
    "45810": [{ gather: { id: 6114, map: "tavern" } }],
  }, { choice: 0 });

  // Pisces Pieces: twenty shield pieces off Kuro.
  runChainQuest(3, 6595, {
    "45811": [{ farm: { item: 45811, monster: "Kuro", map: "river", timeout: 900 } }],
  }, { choice: 0 });

  // Be Ebil: the disk is map object 6116 in maul.
  runChainQuest(4, 6596, {
    "45812": [{ gather: { id: 6116, map: "maul" } }],
    "45834": [{ farm: { item: 45834, monster: "Creature Creation", map: "maul" } }],
  }, { choice: 0 });

  // Eternal, Never-Ending Darkness and Death Lance.
  runChainQuest(5, 6598, {
    "45813": [{ farm: { item: 45813, monster: "Shadow Lord", map: "shadowrealm", timeout: 900 } }],
  }, { choice: 0 });

  // It Takes a Special Brand of Glory.
  runChainQuest(6, 6599, {
    "45814": [{ farm: { item: 45814, monster: "Chaos Fluffy", map: "dragontown", timeout: 900 } }],
  }, { choice: 0 });

  // 1st Trial: the relic is map object 6115 in david.
  runChainQuest(7, 6600, {
    "45816": [{ gather: { id: 6115, map: "david" } }],
    "45815": [{ farm: { item: 45815, monster: "Snow Golem", map: "mountfrost" } }],
  }, { choice: 0 });

  // 2nd Trial.
  runChainQuest(8, 6601, {
    "45817": [{ farm: { item: 45817, monster: "Wyvern", map: "northpointe", timeout: 900 } }],
  }, { choice: 0 });

  // 3rd Trial: the cost is bought, then handed in.
  if ((bot.questValue(SLOT) as number) < 9) {
    if (heldOf(45818) < 1) {
      buyStock(1653, "museum", 45818, "Sword's Cost", 1);
      if (heldOf(45818) < 1) {
        stopRun("fortitude and hubris: shop 1653 in museum did not hand over Sword's Cost");
      }
    }
    bot.questPlan(6602, {}, { choice: 0 });
  }

  // 4th Trial: thirty shards off the Enraged Razorclaw.
  runChainQuest(10, 6603, {
    "45819": [{ farm: { item: 45819, monster: "Enraged Razorclaw", map: "razorclaw", timeout: 900 } }],
  }, { choice: 0 });

  // Hubris: the handle drops in trigoras and lands in the temp bag.
  runChainQuest(11, 6604, {
    "45682": [{ farm: { item: 45682, monster: "Doomwood Ectomancer", map: "doomwood", cell: "r6a" } }],
    "45820": [{ farm: { item: 45820, monster: "Trigoras", map: "trigoras", cell: "r4", source: "temp" } }],
    "45821": [{ farm: { item: 45821, monster: "Styx Hydra", map: "styx" } }],
  }, { choice: 0 });
  bot.pickupNow("Hubris");
  if ((bot.questValue(SLOT) as number) >= 11 && heldOf(45828) < 1) {
    stopRun("fortitude and hubris: quest 6604 turned in without Hubris; pick it up off the floor and run again");
  }

  // Fortitude: quest 4616 must be open for the blade shards to drop.
  if ((bot.questValue(SLOT) as number) < 12) {
    if (!bot.quest(4616).done() && !bot.quest(4616).active()) bot.quest(4616).accept();
  }
  runChainQuest(12, 6605, {
    "45822": [{ farm: { item: 45822, monster: "Enfield", map: "iceplane", timeout: 900 } }],
    "45823": [{ farm: { item: 45823, monster: "Mummy", map: "mummies" } }],
    "45824": [{ farm: { item: 45824, monster: "Desterrat Moya", map: "banished", timeout: 900 } }],
  }, { choice: 0 });
  bot.pickupNow("Fortitude");
  if ((bot.questValue(SLOT) as number) >= 12 && heldOf(45827) < 1) {
    stopRun("fortitude and hubris: quest 6605 turned in without Fortitude; pick it up off the floor and run again");
  }

  // Dual Wielding: one aspect per boss, then both blades are spent.
  runChainQuest(13, 6606, {
    "45825": [{ farm: { item: 45825, monster: "Aspect of Good", map: "skytower", timeout: 900 } }],
    "45826": [{ farm: { item: 45826, monster: "Aspect of Evil", map: "skytower", timeout: 900 } }],
  }, { choice: 0 });
  bot.pickupNow(FANDH);
  if (!owns(FANDH_NAME)) {
    stopRun("fortitude and hubris: quest 6606 turned in without " + FANDH_NAME + "; pick it up off the floor and run again");
  }
  bot.notify("Fortitude + Hubris: in the bag");
}
