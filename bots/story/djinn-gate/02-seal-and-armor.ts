/// name: Djinn Gate - Seal and Armor
/// desc: Djinn Gate saga: Potent Mana, Break the Seal and the Armor of Zular itself, quests 6158-6162.

const SLOT = 260;
const ARMOR = 42403;
const ARMOR_NAME = "Armor of Zular";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

// Slot 260 walks values 1-9 through the saga, so a finished quest is a
// no-op and an interrupted run resumes where it was.
function runChainQuest(value: number, quest: number, handlers: QuestPlanHandlers, opts?: QuestPlanOpts): void {
  if ((bot.questValue(SLOT) as number) >= value) return;
  bot.questPlan(quest, handlers, opts);
}

// Potent Mana: the kitten and trigoras manas land in the temp bag.
runChainQuest(6, 6158, {
  "42450": [{ farm: { item: 42450, monster: "*", map: "doomkitten", source: "temp" } }],
  "42451": [{ farm: { item: 42451, monster: "*", map: "bloodtitan", cell: "Ultra" } }],
  "42452": [{ farm: { item: 42452, monster: "Trigoras", map: "trigoras", cell: "r4", source: "temp" } }],
  "42453": [{ farm: { item: 42453, monster: "*", map: "phoenixrise", cell: "r8" } }],
  "42454": [{ farm: { item: 42454, monster: "*", map: "thevoid", cell: "r16" } }],
}, { choice: 0 });

// Break the Seal: five clicks on map object 5571. No rewards, so no choice.
runChainQuest(7, 6159, {
  "42455": [{ gather: { id: 5571, map: "djinngate" } }],
});

// Armor of Zular: one hundred essences off the Harpy, then Gedoz.
runChainQuest(8, 6160, {
  "42456": [{ farm: { item: 42456, monster: "Harpy", map: "djinngate" } }],
}, { choice: 0 });
if ((bot.questValue(SLOT) as number) >= 8 && heldOf(ARMOR) < 1) {
  stopRun("djinn gate: quest 6160 turned in without " + ARMOR_NAME);
}

// Gedoz, Geddout!
runChainQuest(9, 6161, {
  "42457": [{ farm: { item: 42457, monster: "Gedoz", map: "djinngate", timeout: 900 } }],
}, { choice: 0 });

// Quest for Resources: slot-less, so it always runs; nothing downstream needs
// it, it just keeps the saga state clean.
bot.questPlan(6162, {
  "42458": [{ farm: { item: 42458, monster: "Harpy", map: "djinngate" } }],
  "42459": [{ farm: { item: 42459, monster: "Lamia", map: "djinngate" } }],
}, { choice: 0 });

if (heldOf(ARMOR) > 0) {
  bot.notify("Armor of Zular: in the bag");
} else {
  stopRun("djinn gate: saga done but " + ARMOR_NAME + " is not held; pick it up and run again");
}
