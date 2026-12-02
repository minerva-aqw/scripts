/// name: The Assistant
/// desc: Buy War-Torn Memorabilia from Yulgar and spin The Assistant until the whitelisted drops are held.

const MAP = "yulgar";
const SHOP = 41;
const QUEST = 2859;
const MEMORABILIA = 52824;
const SPIN_GOLD = 100000;
const STACK = 250;

type Drop = { name: string; qty: number };

// The drops worth spinning for, by the exact name the quest data gives. The
// wheel pays a random reward group, so this list is the whole drop scope of the
// run: every entry is bought and spun for until it is held, and nothing else is.
// Reagents first (Void Highlord, ArchFiend class, AFDL), then the Unidentified
// items other Nation quests ask for.
const DROP_WHITELIST: Drop[] = [
  // Void Highlord 5660 + ArchFiend's Abyssal Star merge, per chain as noted.
  { name: "Gem of Nulgath", qty: 220 }, // 20 VHL + 200 Abyssal Star
  { name: "Tainted Gem", qty: 400 }, // 100 VHL + 300 Abyssal Star
  { name: "Dark Crystal Shard", qty: 200 }, // 200 Abyssal Star
  { name: "Essence of Nulgath", qty: 50 }, // 50 VHL, +100 more for AFDL 5260
  { name: "Unidentified 13", qty: 13 }, // 1 VHL + 3 Void Promotion, full stack
  // Unidentified 22, 23, 24 and 25 come at 1% and nothing else drops them.
  { name: "Unidentified 25", qty: 1 },
  { name: "Unidentified 22", qty: 1 },
  { name: "Unidentified 23", qty: 1 },
  { name: "Unidentified 24", qty: 1 },
  { name: "Unidentified 28", qty: 1 },
  { name: "Unidentified 6", qty: 1 },
  { name: "Unidentified 9", qty: 1 },
  { name: "Unidentified 19", qty: 1 },
  { name: "Unidentified 1", qty: 1 },
  { name: "Unidentified 3", qty: 1 },
  { name: "Unidentified 4", qty: 1 },
  { name: "Unidentified 5", qty: 1 },
  { name: "Unidentified 7", qty: 1 },
  { name: "Unidentified 8", qty: 1 },
  { name: "Unidentified 14", qty: 1 },
  { name: "Unidentified 15", qty: 1 },
  { name: "Unidentified 16", qty: 1 },
  { name: "Unidentified 17", qty: 1 },
  { name: "Unidentified 18", qty: 1 },
  { name: "Unidentified 20", qty: 1 },
  { name: "Unidentified 21", qty: 1 },
  { name: "Unidentified 26", qty: 1 },
  { name: "Unidentified 29", qty: 1 },
  { name: "Unidentified 32", qty: 1 },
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
