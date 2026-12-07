/// name: Legion Revenant - Fealty 2
/// desc: Six Conquest Wreaths: quest 6898's ten cohort kills, four hundred of each, six times over.

const QUEST = 6898;
const WREATH = 48573;
const WANT = 6;

const LEGION_SLOT = 31;
const LEGION_JOINED = 5;

// Skua's `UpdateQuest(4614)`: /doomwar reads this slot on the entry frame.
const DOOMWAR_SLOT = 97;
const DOOMWAR_VALUE = 15;

// Ten cohorts, four hundred of each per turn-in — four thousand kills a wreath,
// twenty-four thousand for the six. Every requirement is a real item (bTemp 0),
// so the handlers count the bag; the cells and pads are the reference's own
// (CoreLR.ConquestWreath).
//
// The ids are NOT in the reference's map order: the quest lists Ancient first
// and Grim last, and the pairing was written from the listing instead of from
// the reference. That cost a run its 400k: farming mummies for 48559 granted
// Ancient (48560), so the requirement the plan was waiting on never moved.
const HANDLERS: QuestPlanHandlers = {
  "48560": [{ farm: { item: 48560, monster: "*", map: "mummies", cell: "Enter", pad: "Spawn" } }],
  "48559": [{ farm: { item: 48559, monster: "*", map: "doomvault", cell: "r1", pad: "Right" } }],
  "48561": [{ farm: { item: 48561, monster: "*", map: "wrath", cell: "r5", pad: "Left" } }],
  "48562": [{ farm: { item: 48562, monster: "*", map: "doomwar", cell: "r6", pad: "Left" } }],
  "48563": [{ farm: { item: 48563, monster: "*", map: "overworld", cell: "Enter", pad: "Spawn" } }],
  "48564": [{ farm: { item: 48564, monster: "*", map: "deathpits", cell: "r1", pad: "Left" } }],
  "48565": [{ farm: { item: 48565, monster: "*", map: "maxius", cell: "r2", pad: "Left" } }],
  "48566": [{ farm: { item: 48566, monster: "*", map: "curseshore", cell: "Enter", pad: "Spawn" } }],
  "48567": [{ farm: { item: 48567, monster: "*", map: "dragonbone", cell: "Enter", pad: "Spawn" } }],
  "48568": [{ farm: { item: 48568, monster: "*", map: "doomwood", cell: "r6", pad: "Right" } }],
};

function wreaths(): number {
  return (bot.itemState(WREATH) as { qty: number }).qty;
}

requireLevel("legion revenant fealty 2", 80);
if ((bot.questValue(LEGION_SLOT) as number) < LEGION_JOINED) {
  stopRun("legion revenant fealty 2: this character is not Legion; run bots/join-the-legion.ts first");
}

openQuestSlot("legion revenant fealty 2", DOOMWAR_SLOT, DOOMWAR_VALUE);

let held = wreaths();
while (held < WANT) {
  bot.questPlan(QUEST, HANDLERS, { choice: 0 });
  held = wreaths();
}

bot.notify("Legion Revenant fealty 2: " + held + "/" + WANT + " wreaths");
