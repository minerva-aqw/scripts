/// name: The Assistant
/// desc: Buy War-Torn Memorabilia from Yulgar and spin The Assistant until the whitelisted drops are held.

const MAP = "yulgar";
const SHOP = 41;
const QUEST = 2859;
const MEMORABILIA = 52824;
const SPIN_GOLD = 100000;
const STACK = 250;

type Drop = { name: string; qty: number };

// What the run spins until, by the exact name the quest data gives. The wheel
// pays its rewards as quest grants (the data marks them AutoAdd), so nothing
// here is ever on the floor and there is no pickup list: this is a goal list,
// read back with itemState. Each target is the item's own max stack, except the
// Unidentified one-offs, which stack to 1. Add a line for anything else you
// need a stack of.
const DROP_WHITELIST: Drop[] = [
  { name: "Gem of Nulgath", qty: 1000 },
  { name: "Tainted Gem", qty: 1000 },
  { name: "Dark Crystal Shard", qty: 1000 },
  { name: "Essence of Nulgath", qty: 100 },
  { name: "Unidentified 13", qty: 13 },
  // Unidentified 22, 23, 24 and 25 come at 1% and nothing else drops them.
  { name: "Unidentified 25", qty: 1 },
  { name: "Unidentified 22", qty: 1 },
  { name: "Unidentified 23", qty: 1 },
  { name: "Unidentified 24", qty: 1 },
];

// Entries still short, each with the count it is at: the loop and the failure
// message read one projection instead of two.
function missing(): { drop: Drop; held: number }[] {
  const out: { drop: Drop; held: number }[] = [];
  for (const drop of DROP_WHITELIST) {
    const held = (bot.itemState(drop.name) as { qty: number }).qty;
    if (held < drop.qty) out.push({ drop, held });
  }
  return out;
}

// Have/want per entry, so a run that cannot go on names the counts.
function shortfall(short: { drop: Drop; held: number }[]): string {
  const parts: string[] = [];
  for (const entry of short) {
    parts.push(entry.drop.name + " " + entry.held + "/" + entry.drop.qty);
  }
  return parts.join(", ");
}

// The Assistant pays a fixed reward plus a random group: only a quest with a
// choose-one group (the client's `itemsC`) needs a choice index, and this one
// has none, so the turn-in takes -1.
const REWARDS = (bot.quest(QUEST).info() as { rewards?: number }).rewards ?? 0;
const CHOICE = REWARDS > 0 ? 0 : -1;

let short = missing();
if (short.length === 0) {
  bot.notify("The Assistant: whitelist already held");
} else {
  // The armor shop answers only in its own map.
  bot.travel(MAP);

  // Every pass spends at least one spin of gold, so this ends when the gold
  // runs out, and the throw below names what that gold did not buy.
  while (short.length > 0) {
    const gold = (bot.me() as { gold: number }).gold;
    const spins = Math.min(Math.floor(gold / SPIN_GOLD), STACK);
    if (spins < 1) {
      stopRun(
        "The Assistant: " + gold + " gold, one spin costs " + SPIN_GOLD + "; still want " + shortfall(short)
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
    short = missing();
  }

  bot.notify("The Assistant: whitelist held");
}
