/// name: Legion Revenant - Fealty 1
/// desc: Twenty Revenant's Spellscrolls: quest 6897's four Legion kills, twenty times over.

const QUEST = 6897;
const SCROLL = 48572;
const WANT = 20;

// Legion membership is chain slot 31 at 5; `bots/join-the-legion.ts` is that run.
const LEGION_SLOT = 31;
const LEGION_JOINED = 5;

// Skua's `UpdateQuest(2060)`: /judgement reads this slot on the entry frame, so
// it is raised before the first travel, not after it.
const JUDGEMENT_SLOT = 77;
const JUDGEMENT_VALUE = 17;

// The four requirements are real items (bTemp 0), so their handlers count the
// bag and take the default source. `Ultra Aeacus` is an ultra: if it is absent
// from the room, the private-room switch in the AUTOMATION tab has to be off
// before the run, because the reference joins the public instance for it. It
// also gets its own fight ceiling — a 180s default cut the fight off mid-swing
// and the run spent nineteen minutes retrying a kill it never finished — and it
// is the one leg the reference equips a *solo* class for, so run this with a
// solo class rather than a farm lane.
const HANDLERS: QuestPlanHandlers = {
  "48554": [
    {
      farm: {
        item: 48554,
        monster: "Ultra Aeacus",
        map: "judgement",
        cell: "r10a",
        pad: "Left",
        timeout: 1800,
      },
    },
  ],
  "48555": [{ farm: { item: 48555, monster: "*", map: "revenant", cell: "r2", pad: "Left" } }],
  "48556": [{ farm: { item: 48556, monster: "*", map: "shadowrealmpast", cell: "Enter", pad: "Spawn" } }],
  "48557": [{ farm: { item: 48557, monster: "*", map: "necrodungeon", cell: "r22", pad: "Down" } }],
};

function scrolls(): number {
  return (bot.itemState(SCROLL) as { qty: number }).qty;
}

// Quest 6897 is gated on Evil rank 10 (faction 4, 302,500 rep).
const evil = bot.rep("Evil") as { found: boolean; rank: number };
if (!evil.found || evil.rank < 10) {
  stopRun("legion revenant fealty 1: quest 6897 needs Evil rank 10, this character is rank " + evil.rank + "; run bots/rep/evil.ts first");
}
if ((bot.questValue(LEGION_SLOT) as number) < LEGION_JOINED) {
  stopRun("legion revenant fealty 1: this character is not Legion; run bots/join-the-legion.ts first");
}

openQuestSlot("legion revenant fealty 1", JUDGEMENT_SLOT, JUDGEMENT_VALUE);

let held = scrolls();
while (held < WANT) {
  bot.questPlan(QUEST, HANDLERS, { choice: 0 });
  held = scrolls();
}

bot.notify("Legion Revenant fealty 1: " + held + "/" + WANT + " spellscrolls");
