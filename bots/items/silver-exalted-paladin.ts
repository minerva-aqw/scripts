/// name: Silver Exalted Paladin
/// desc: Walk the five scrolls 7580-7586 for the Silver Exalted Paladin armor.

const SLOT = 359;
const SEP = 55465;
const SEP_NAME = "Silver Exalted Paladin";

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

// Slot 359 walks values 1-7 through the saga, so a finished quest is a
// no-op and an interrupted run resumes where it was.
function runChainQuest(value: number, quest: number, handlers: QuestPlanHandlers, opts?: QuestPlanOpts): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers, opts);
}

if (owns(SEP_NAME)) {
  bot.notify("Silver Exalted Paladin: already in the bag");
} else {
  // Surely it Starts and Ends Here: one chest per dragonheart room.
  runChainQuest(1, 7580, {
    "55514": [{ farm: { item: 55514, monster: "*", map: "dragonheart", cell: "r3" } }],
    "55515": [{ farm: { item: 55515, monster: "*", map: "dragonheart", cell: "r5" } }],
    "55516": [{ farm: { item: 55516, monster: "*", map: "dragonheart", cell: "r7" } }],
    "55517": [{ farm: { item: 55517, monster: "*", map: "dragonheart", cell: "r9" } }],
    "55518": [{ farm: { item: 55518, monster: "Tempest Dracolich", map: "dragonheart", cell: "r10", timeout: 900 } }],
    "55526": [{ farm: { item: 55526, monster: "Granite Dracolich", map: "dragonheart", cell: "r11", timeout: 900 } }],
    "55527": [{ farm: { item: 55527, monster: "Avatar of Desolich", map: "dragonheart", cell: "r12", timeout: 900 } }],
  });

  // The five scrolls: each boss drops its helm, wings, polearm or blade row.
  runChainQuest(2, 7581, {
    "55519": [{ farm: { item: 55519, monster: "Ichor Dracolich", map: "ectocave", timeout: 900 } }],
  }, { choice: 0 });
  runChainQuest(3, 7582, {
    "55520": [{ farm: { item: 55520, monster: "Frostdeep Dweller", map: "frozenruins", timeout: 900 } }],
  }, { choice: 0 });
  runChainQuest(4, 7583, {
    "55521": [{ farm: { item: 55521, monster: "Great Solar Elemental", map: "thirdspell", timeout: 900 } }],
  }, { choice: 0 });
  runChainQuest(5, 7584, {
    "55522": [{ farm: { item: 55522, monster: "Roach", map: "table" } }],
  }, { choice: 0 });
  runChainQuest(6, 7585, {
    "55523": [{ farm: { item: 55523, monster: "Singer", map: "dracocon", timeout: 900 } }],
  }, { choice: 0 });

  // The Final Scroll pays the armor itself.
  runChainQuest(7, 7586, {
    "55524": [{ farm: { item: 55524, monster: "General Drox", map: "warhorc", timeout: 900 } }],
  }, { choice: 0 });

  if (!owns(SEP_NAME)) {
    stopRun("silver exalted paladin: quest 7586 turned in without " + SEP_NAME);
  }
  bot.notify("Silver Exalted Paladin: in the bag");
}
