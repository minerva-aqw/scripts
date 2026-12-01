/// name: Legion Revenant - Fealty 4
/// desc: Hand in quest 6900 for the class itself: twenty spellscrolls, six wreaths and ten crowns, on reward two.

const QUEST = 6900;
const CLASS = 48571;
const SCROLL = 48572;
const WREATH = 48573;
const CROWN = 48558;

const LEGION_SLOT = 31;
const LEGION_JOINED = 5;

// Quest 6900 pays three items and the class is the second: index 0 is another
// Exalted Crown and index 2 is the armor variant. Turning in on 0 spends the
// whole stock for a crown, so the choice is the whole point of this file.
const CLASS_CHOICE = 1;

// The turn-in consumes all three stocks at once.
const STOCKS = [
  { id: SCROLL, need: 20, name: "Revenant's Spellscrolls", run: "bots/class/legion-revenant/01-fealty-1.ts" },
  { id: WREATH, need: 6, name: "Conquest Wreaths", run: "bots/class/legion-revenant/02-fealty-2.ts" },
  { id: CROWN, need: 10, name: "Exalted Crowns", run: "bots/class/legion-revenant/03-fealty-3.ts" },
];

function held(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

if (held(CLASS) > 0) {
  bot.notify("Legion Revenant: already in the bag, nothing turned in");
} else {
  requireLevel("legion revenant", 80);
  if ((bot.questValue(LEGION_SLOT) as number) < LEGION_JOINED) {
    stopRun("legion revenant: this character is not Legion; run bots/join-the-legion.ts first");
  }
  for (const stock of STOCKS) {
    const have = held(stock.id);
    if (have < stock.need) {
      stopRun("legion revenant: quest 6900 wants " + stock.need + " " + stock.name + " and this character holds " +
        have + "; run " + stock.run + " first");
    }
  }
  // Every requirement is held, so the plan accepts and turns in with no
  // handlers of its own.
  bot.questPlan(QUEST, {}, { choice: CLASS_CHOICE });
  bot.notify("Legion Revenant: quest 6900 turned in, " + held(CLASS) + " " + "in the bag");
}
