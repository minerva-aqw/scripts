/// name: Nation supplies (Swindle)
/// desc: Kill Escherion for Relic of Chaos and spin Supplies to the Wheel of Chance until the reagents are full.

const SUPPLIES = 2857;
const RELIC = 67266;
const ESCHERION = "escherion";
const BOSS_CELL = "Boss";

type Drop = { item: number; name: string; qty: number };

// Each target is the item's own max stack. This is the free source of Essence of
// Nulgath and Diamond of Nulgath — Proof of Recruitment pays neither.
// Rounds of fighting with nothing on the whitelist moving before the run stops.
const STALL_ROUNDS = 40;

// What a round claims: the relic it fights for, then every row this bot counts,
// because the wheel pays some of them to the floor rather than the bag.
const CLAIM: number[] = [
  RELIC,
  4762,
  6136,
  4769,
  4770,
  4771,
  5356,
  4861,
  4862,
];

const WANT: Drop[] = [
  { item: 4762, name: "Unidentified 13", qty: 13 },
  { item: 6136, name: "Gem of Nulgath", qty: 1000 },
  { item: 4769, name: "Tainted Gem", qty: 1000 },
  { item: 4770, name: "Dark Crystal Shard", qty: 1000 },
  { item: 4771, name: "Diamond of Nulgath", qty: 1000 },
  { item: 5356, name: "Essence of Nulgath", qty: 100 },
  { item: 4861, name: "Voucher of Nulgath", qty: 1 },
  { item: 4862, name: "Voucher of Nulgath (non-mem)", qty: 1 },
];

/// Stock of one item in the bag, a banked stack pulled in when the bag alone
/// reads short: a banked Diamond is still a Diamond, and the wheel pays into the
/// bag. Shared with the other Nation bots so they all read a target the same way.
function stock(item: number, want: number): number {
  const bag = (bot.itemState(item) as { qty: number }).qty;
  if (bag >= want) return bag;
  const pulled = bot.ensureItemState(item, want) as { item?: { qty: number } };
  return pulled.item && pulled.item.qty > bag ? pulled.item.qty : bag;
}

function short(): Drop[] {
  const out: Drop[] = [];
  for (const drop of WANT) {
    if (stock(drop.item, drop.qty) < drop.qty) out.push(drop);
  }
  return out;
}

/// Total units still missing, so a turn-in that moves a stack without emptying
/// it is still progress.
function shortfall(): number {
  let total = 0;
  for (const drop of WANT) {
    const have = stock(drop.item, drop.qty);
    if (have < drop.qty) total += drop.qty - have;
  }
  return total;
}

requireLevel("Nation supplies", 10);

// `available()` is the client's own replica of the accept conditions and it says
// "no" without a reason. On 2857 that replica reads closed for characters the
// server takes happily — the quest's own gates are level 10 and a faction record
// asking for zero rep, which is not a gate at all. Ask the server instead: an
// accept attempt answers in its own words, and those words are what a stop prints.
const supplies = bot.quest(SUPPLIES);
if (supplies.active() !== true) {
  try {
    supplies.accept();
  } catch (error) {
    stopRun(
      "Nation supplies: the game refused quest " +
        SUPPLIES +
        " — " +
        String(error) +
        " (level " +
        (bot.me() as { level: number }).level +
        ", " +
        ((bot.itemState(RELIC) as { qty?: number }).qty || 0) +
        " relics held)"
    );
  }
  if (supplies.active() !== true) {
    stopRun(
      "Nation supplies: quest " + SUPPLIES + " accepted without an error but the tracker does not list it"
    );
  }
}

// The wheel pays a guaranteed reward plus a random group, so the client reports
// no choose-one group (`itemsC`) and the turn-in takes -1.
const SUPPLIES_REWARDS = (bot.quest(SUPPLIES).info() as { rewards?: number }).rewards ?? 0;
const SUPPLIES_CHOICE = SUPPLIES_REWARDS > 0 ? 0 : -1;

let missing = short();
if (missing.length === 0) {
  bot.notify("Nation supplies: whitelist already held");
} else {
  // Escherion takes no damage while the Staff of Inversion stands, and the staff
  // respawns twelve seconds after it dies, so a blocker declaration hands the
  // fight to a spawn that always comes back. The room is the target instead.
  // The fight also runs past the default ceiling, so it names its own.
  //
  // Fought in rounds under a registered sweep, not a plan per turn-in: a plan
  // parks on its own turn-in until the next read, and when the client is slow to
  // clear the quest flag that park never ends — this worker was caught sitting
  // on `wait tick` right after a relic turn-in. The sweep re-reads every tick
  // and hands each relic in as it lands.
  bot.quest.register([SUPPLIES], { choice: SUPPLIES_CHOICE, interval: 0 });
  let before = shortfall();
  let stalled = 0;
  try {
    while (missing.length > 0) {
      bot.kill({
        monster: "*",
        map: ESCHERION,
        cell: BOSS_CELL,
        count: 5,
        timeout: 1800,
        // The relic is a floor drop and nothing claims it for you: without this
        // the fights pass, the bag stays empty and the sweep has no requirement
        // to hand in. A bare kill() kills, it does not loot. The wheel's own rows
        // are named too, because several of them land on the floor as well.
        pickup: CLAIM,
      });
      // A turn-in can pay its row onto the floor instead of into the bag, and this
      // loop counts the bag: claim before reading.
      bot.pickupNow("*");
      const now = shortfall();
      if (now < before) {
        stalled = 0;
        before = now;
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          // The turn-ins are landing and the whitelist is not moving: the wheel
          // is paying rows this run does not count, and spinning harder will not
          // help.
          const names: string[] = [];
          for (const drop of short()) names.push(drop.name);
          stopRun(
            "Nation supplies: " + STALL_ROUNDS + " rounds on Escherion and nothing moved, still short of " + names.join(", ")
          );
        }
      }
      missing = short();
    }
  } finally {
    bot.quest.unregister([SUPPLIES]);
  }
  bot.notify("Nation supplies: whitelist held");
}
