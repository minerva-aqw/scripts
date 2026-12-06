/// name: Assisting Crag and Bamboozle
/// desc: Turn the member quest 5817 in for the Nulgath reagent row of your choice: one Sparrow's Blood a day from daily 803, and the reagent front the stop names.

const QUEST = 5817;
const BLOOD = 5584;
const BLOOD_QUEST = 803;
const ARCANGROVE = "arcangrove";

// One turn-in takes one of each. None of them is this bot's job: every front is
// another bot's whole run, so that front is read and the stop names it.
const FRONTS: Array<{ item: number; name: string; need: number; route: string }> = [
  { item: 13032, name: "Archfiend's Favor", need: 100, route: "bots/farm/nation/reagents-no-pets.ts" },
  { item: 13205, name: "Nulgath's Approval", need: 100, route: "bots/farm/nation/reagents-no-pets.ts" },
  { item: 33265, name: "Fiend Seal", need: 10, route: "bots/farm/nation/reagents-no-pets.ts" },
  { item: 5356, name: "Essence of Nulgath", need: 20, route: "bots/farm/nation/the-assistant.ts" },
];

// The reward is a choice row, and the client sends the row's own item id. One
// turn-in pays one row, so the first row still short is what the next turn-in
// picks: this order is the priority, and these counts are where the run stops.
// Every turn-in also pays Unidentified 10 x5, which is fixed and never chosen.
const TARGETS: Array<{ item: number; name: string; qty: number }> = [
  { item: 4769, name: "Tainted Gem", qty: 1000 },
  { item: 4771, name: "Diamond of Nulgath", qty: 1000 },
  { item: 6136, name: "Gem of Nulgath", qty: 1000 },
  { item: 4770, name: "Dark Crystal Shard", qty: 1000 },
  { item: 22332, name: "Blood Gem of the Archfiend", qty: 30 },
];

function held(item: number): number {
  return (bot.itemState(item) as { qty: number }).qty;
}

/// Stock of one target, a banked stack pulled in when the bag alone reads short:
/// a banked Diamond is still a Diamond, and a stop condition that misses it
/// farms past the point the run was asked for. Shared with the other Nation
/// bots so all of them read a target the same way.
function stock(item: number, want: number): number {
  const bag = held(item);
  if (bag >= want) return bag;
  const pulled = bot.ensureItemState(item, want) as { item?: { qty: number } };
  return pulled.item && pulled.item.qty > bag ? pulled.item.qty : bag;
}

// One turn-in takes one of each; none of them is this bot's job, and a false
// answer is a real front, so the stop names the bot that fills it. `ok` means
// the quantity is in the bag, a banked stack withdrawn.
function requireFronts(): void {
  for (const front of FRONTS) {
    const ready = bot.ensureItemState(front.item, front.need) as {
      ok: boolean;
      item?: { qty: number };
    };
    if (ready.ok) continue;
    stopRun(
      "Assisting Crag and Bamboozle: one turn-in of " +
        QUEST +
        " needs " +
        front.need +
        " " +
        front.name +
        " and " +
        (ready.item?.qty ?? 0) +
        " are held — run " +
        front.route
    );
  }
}

// The next row this run wants, `null` once every row is at its target.
function nextTarget(): { item: number; name: string; qty: number } | null {
  for (const target of TARGETS) {
    if (stock(target.item, target.qty) < target.qty) return target;
  }
  return null;
}

// Daily 803 is the only source of Sparrow's Blood, and it pays one per reset.
// `false` means there is none in the bag and none left to earn today.
function sparrowsBlood(): boolean {
  if ((bot.ensureItemState(BLOOD, 1) as { ok: boolean }).ok) return true;
  if (bot.quest(BLOOD_QUEST).dailyComplete()) return false;
  bot.notify("Sparrow's Blood <- daily " + BLOOD_QUEST);
  bot.questPlan(BLOOD_QUEST, {
    "5592": [{ farm: { item: 5592, monster: "*", map: ARCANGROVE, cell: "Back", source: "temp" } }],
    "5593": [{ farm: { item: 5593, monster: "*", map: ARCANGROVE, cell: "RightBack", source: "temp" } }],
    "5594": [{ farm: { item: 5594, monster: "*", map: ARCANGROVE, cell: "LeftBack", source: "temp" } }],
  });
  return (bot.ensureItemState(BLOOD, 1) as { ok: boolean }).ok;
}

let turnIns = 0;

for (;;) {
  const target = nextTarget();
  if (target === null) {
    bot.notify("Assisting Crag and Bamboozle: every row at target after " + turnIns + " turn-ins");
    break;
  }

  requireFronts();

  if (!sparrowsBlood()) {
    bot.notify(
      "Assisting Crag and Bamboozle: " +
        turnIns +
        " turn-ins this run; no Sparrow's Blood left and daily " +
        BLOOD_QUEST +
        " is spent today, so the next turn-in is after the reset"
    );
    break;
  }

  const before = stock(target.item, target.qty);
  bot.questPlan(QUEST, {}, { choice: target.item });
  if (stock(target.item, target.qty) <= before) {
    stopRun(
      "Assisting Crag and Bamboozle: the turn-in paid no " +
        target.name +
        " (asked for row " +
        target.item +
        ")"
    );
  }
  turnIns += 1;
  bot.notify(target.name + " " + stock(target.item, target.qty) + "/" + target.qty + " <- " + QUEST);
}
