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

// The turn-in takes the three stocks out of the bag, so a stock sitting in the
// bank is not missing: `ensureItemState` withdraws the banked stack first, and
// reading `held()` alone would stop a character that has all of them stored.
function ready(item: number, qty: number): boolean {
  return (bot.ensureItemState(item, qty) as { ok: boolean }).ok;
}

// A quest reward lands either in the bag or as a floor drop beside the avatar —
// the reference waits for both (`ForDrop` and then `ForPickup`), so the class
// has to be claimed if it fell. Each read is one round trip, so this loop is its
// own clock: no wait primitive exists in the corpus.
const CLASS_TRIES = 30;

function claimClass(): number {
  let claimed = false;
  for (let tries = 0; tries < CLASS_TRIES; tries++) {
    const inBag = held(CLASS);
    if (inBag > 0) return inBag;
    if (!claimed) {
      const drop = bot.dropState(CLASS) as { source: string; presence: string };
      if (drop.source === "floor" || drop.presence === "present") {
        bot.pickupNow(CLASS);
        claimed = true;
      }
    }
  }
  return held(CLASS);
}

if (held(CLASS) > 0) {
  bot.notify("Legion Revenant: already in the bag, nothing turned in");
} else {
  requireLevel("legion revenant", 80);
  if ((bot.questValue(LEGION_SLOT) as number) < LEGION_JOINED) {
    stopRun("legion revenant: this character is not Legion; run bots/join-the-legion.ts first");
  }
  for (const stock of STOCKS) {
    if (ready(stock.id, stock.need)) continue;
    stopRun("legion revenant: quest 6900 wants " + stock.need + " " + stock.name + " and this character holds " +
      held(stock.id) + " in the bag (bank included); run " + stock.run + " first");
  }
  // Every requirement is held, so the plan accepts and turns in with no
  // handlers of its own.
  bot.questPlan(QUEST, {}, { choice: CLASS_CHOICE });
  const got = claimClass();
  if (got === 0) {
    stopRun("legion revenant: quest 6900 turned in but item " + CLASS + " is in neither the bag nor the floor");
  }
  bot.notify("Legion Revenant: " + got + " in the bag, reward " + CLASS_CHOICE + " taken");
}
