/// name: Crag & Bamboozle
/// desc: Run the Crag & Bamboozle pet's own quests: Relic of Chaos off Tainted Cores, Diamonds off Crag's free turn-in, Uni 13 off fifteen Diamonds and a Dark Makai Sigil, and Crag's Thirst off Unidentified 10.

const PET = 4845;
const CORE = 4869;
const RELIC = 67266;
const DIAMOND = 4771;
const UNI13 = 4762;
const U10 = 4723;
const RUNE = 15395;
const SIGIL = 15397;

// 592 needs nothing at all and pays one row: 30 Diamonds or 3 Blood Gems.
const GRUMBLE = 592;
// 600 needs Unidentified 10 x100 and a Dark Makai Rune for one row of 50 Diamonds.
const THIRST = 600;
// 609 needs one Tainted Core and pays one row: a Relic of Chaos.
const DRUDGEN = 609;
// 869 needs 15 Diamonds and a Dark Makai Sigil for one Unidentified 13.
const EXCHANGE = 869;

const EVILMARSH = "evilmarsh";
const CORE_CELL = "End";
const TERCESS = "tercessuinotlim";
const MAKAI_CELL = "m1";

// What the run aims for. The Diamond target has to carry the exchanges too:
// thirteen Uni 13s spend 195 of them.
const RELIC_TARGET = 100;
const DIAMOND_TARGET = 1000;
const UNI13_TARGET = 13;
const EXCHANGE_COST = 15;

function held(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

/// Stock of one item, a banked stack pulled in when the bag alone reads short: a
/// banked Diamond is still a Diamond, and a stop condition that misses it farms
/// past the point the run was asked for. Shared with the other Nation bots so
/// they all read a target the same way.
function stock(item: number, want: number): number {
  const bag = held(item);
  if (bag >= want) return bag;
  const pulled = bot.ensureItemState(item, want) as { item?: { qty: number } };
  return pulled.item && pulled.item.qty > bag ? pulled.item.qty : bag;
}

/// One requirement, one handler: the pattern is a single key too often to spell
/// out every time.
function one(req: number, steps: PlanStep[]): QuestPlanHandlers {
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = steps;
  return handlers;
}

// The pet is the whole gate. Without it none of these four quests can be
// accepted, and the client does not say why: the accept simply never lands.
const pet = bot.itemState(PET) as { presence: string; banked: string };
if (pet.presence !== "present" && pet.banked !== "present") {
  stopRun(
    "Crag & Bamboozle: the pet is not owned — it is 5,000 AC in Nulgath's shop in tercessuinotlim (or the Enchanted Nation House)"
  );
}

// Relic of Chaos, which is the reason the pet matters elsewhere: with it owned,
// the Supplies wheel takes this turn-in for the relic instead of killing
// Escherion for it. Tainted Cores drop in the same marsh field as the Tainted
// Elementals that carry them.
while (stock(RELIC, RELIC_TARGET) < RELIC_TARGET) {
  bot.questPlan(
    DRUDGEN,
    one(CORE, [{ farm: { item: CORE, monster: "Tainted Elemental", map: EVILMARSH, cell: CORE_CELL } }]),
    { choice: RELIC }
  );
  bot.notify("Crag & Bamboozle: " + stock(RELIC, RELIC_TARGET) + "/" + RELIC_TARGET + " Relic of Chaos");
}

// Crag's free turn-in, which is the floor the rest stands on: no requirements,
// 30 Diamonds a time. The count is re-read after every turn-in and a flat line
// ends the run — the quest repeats for the pet's owner, and a character that
// gets nothing from it is not this bot's problem to guess at.
let lastDiamonds = stock(DIAMOND, DIAMOND_TARGET);
while (stock(DIAMOND, DIAMOND_TARGET) < DIAMOND_TARGET) {
  bot.questPlan(GRUMBLE, {}, { choice: DIAMOND });
  const now = stock(DIAMOND, DIAMOND_TARGET);
  if (now <= lastDiamonds) {
    stopRun(
      "Crag & Bamboozle: quest " +
        GRUMBLE +
        " turned in and the Diamonds stayed at " +
        now +
        ", so the free turn-in is not repeating for this character"
    );
  }
  lastDiamonds = now;
  bot.notify("Crag & Bamboozle: " + now + " Diamonds of Nulgath");
}

// Diamond Exchange: fifteen Diamonds and a sigil off the Dark Makai. The sigil
// is a temp item, so the farm is counted in the temp inventory.
while (stock(UNI13, UNI13_TARGET) < UNI13_TARGET) {
  if (stock(DIAMOND, EXCHANGE_COST) < EXCHANGE_COST) {
    bot.notify("Crag & Bamboozle: Uni 13 stopped at " + stock(UNI13, UNI13_TARGET) + ", not enough Diamonds left to exchange");
    break;
  }
  bot.questPlan(
    EXCHANGE,
    one(SIGIL, [
      { farm: { item: SIGIL, monster: "Dark Makai", map: TERCESS, cell: MAKAI_CELL, source: "temp" } },
    ]),
    { choice: UNI13 }
  );
  bot.notify("Crag & Bamboozle: " + stock(UNI13, UNI13_TARGET) + "/" + UNI13_TARGET + " Unidentified 13");
}

// Crag's Thirst, only when the Unidentified 10 is already in the bag: that is
// another bot's front, not this one's.
if (held(U10) >= 100) {
  while (held(U10) >= 100) {
    bot.questPlan(
      THIRST,
      one(RUNE, [
        { farm: { item: RUNE, monster: "Dark Makai", map: TERCESS, cell: MAKAI_CELL, source: "temp" } },
      ]),
      { choice: DIAMOND }
    );
  }
  bot.notify("Crag & Bamboozle: Thirst turned in for " + stock(DIAMOND, DIAMOND_TARGET) + " Diamonds");
} else {
  bot.notify(
    "Crag & Bamboozle: Crag's Thirst skipped at " +
      held(U10) +
      "/100 Unidentified 10 — run bots/farm/nation/assisting-crag-and-bamboozle.ts"
  );
}

bot.notify(
  "Crag & Bamboozle done: " +
    stock(RELIC, RELIC_TARGET) +
    " Relic of Chaos, " +
    stock(DIAMOND, DIAMOND_TARGET) +
    " Diamonds, " +
    stock(UNI13, UNI13_TARGET) +
    " Uni 13"
);
