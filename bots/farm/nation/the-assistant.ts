/// name: The Assistant
/// desc: Buy War-Torn Memorabilia from Yulgar and spin The Assistant until the whitelisted drops are held.

const MAP = "yulgar";
const SHOP = 41;
const QUEST = 2859;
const MEMORABILIA = 52824;
const SPIN_GOLD = 100000;
const STACK = 250;

// The drops worth spinning for, by the exact name the quest data gives. The
// wheel pays a random reward group, so this list is the only drop scope the run
// has: every entry is bought and spun for until it is held, and nothing else.
const DROP_WHITELIST: { name: string; qty: number }[] = [
  { name: "Unidentified 13", qty: 13 },
];

function short(): { name: string; qty: number }[] {
  const out: { name: string; qty: number }[] = [];
  for (const drop of DROP_WHITELIST) {
    if ((bot.itemState(drop.name) as { qty: number }).qty < drop.qty) out.push(drop);
  }
  return out;
}

// Have/want per entry, so a run that cannot go on names the counts.
function shortfall(): string {
  const parts: string[] = [];
  for (const drop of DROP_WHITELIST) {
    const held = (bot.itemState(drop.name) as { qty: number }).qty;
    if (held < drop.qty) parts.push(drop.name + " " + held + "/" + drop.qty);
  }
  return parts.join(", ");
}

// The Assistant pays a fixed reward plus a random group: only a quest with a
// choose-one group (the client's `itemsC`) needs a choice index, and this one
// has none, so the turn-in takes -1.
const REWARDS = (bot.quest(QUEST).info() as { rewards?: number }).rewards ?? 0;
const CHOICE = REWARDS > 0 ? 0 : -1;

let missing = short().length;
if (missing === 0) {
  bot.notify("The Assistant: whitelist already held");
} else {
  // The armor shop answers only in its own map.
  bot.travel(MAP);

  // Every pass spends at least one spin of gold, so this ends when the gold
  // runs out, and the throw below names what that gold did not buy.
  while (short().length > 0) {
    const gold = (bot.me() as { gold: number }).gold;
    const spins = Math.min(Math.floor(gold / SPIN_GOLD), STACK);
    if (spins < 1) {
      stopRun(
        "The Assistant: " + gold + " gold, one spin costs " + SPIN_GOLD + "; still want " + shortfall()
      );
    }

    const bought = bot.buyItemState(SHOP, MEMORABILIA, spins) as {
      status: string;
      moved: number;
    };
    if (bought.moved < 1) {
      stopRun(
        "The Assistant: shop " + SHOP + " in " + MAP + " moved 0 memorabilia (" + bought.status + ")"
      );
    }

    bot.questPlan(QUEST, {}, { choice: CHOICE, qty: bought.moved });
  }

  bot.notify("The Assistant: whitelist held");
}
