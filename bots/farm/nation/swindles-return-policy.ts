/// name: Swindle's Return Policy
/// desc: Spin the wheel for Unidentified stones, then turn them into Swindle's Return Policy: the Nation reagent rows and Receipts of Swindle, one row a turn-in.

const WHEEL = 2857; // Supplies to Spin The Wheel of Chance
const SWINDLE = 7551; // Swindle's Return Policy
const RUNE = 15395;

// One of each goes into a turn-in. The wheel pays them at random, so the run
// stocks a batch of each and then spends it.
const UNIS = [4700, 4715, 4718, 4749, 4767]; // Unidentified 1, 6, 9, 16, 20
const BATCH = 5;

// What a spin round claims: the relic it fights for, then every stone the wheel
// can hand back. Without this the kills pass and the bag stays empty.
const RELIC = 67266;
const CLAIM: number[] = [RELIC, 4700, 4715, 4718, 4749, 4767];

const ESCHERION = "escherion";
const BOSS_CELL = "Boss";
const TERCESS = "tercessuinotlim";
const MAKAI_CELL = "m1";

// What the run aims for, the Receipts first because they gate the class merges
// (Archfiend wants sixteen; Void Highlord and Lord of Order take them too), the
// rest in the order the big farms eat them.
const TARGETS: Array<{ item: number; name: string; qty: number }> = [
  { item: 57446, name: "Receipt of Swindle", qty: 100 },
  { item: 4771, name: "Diamond of Nulgath", qty: 1000 },
  { item: 4769, name: "Tainted Gem", qty: 1000 },
  { item: 4770, name: "Dark Crystal Shard", qty: 1000 },
  { item: 6136, name: "Gem of Nulgath", qty: 1000 },
  { item: 22332, name: "Blood Gem of the Archfiend", qty: 30 },
];

// Spin rounds are five kills: the sweep turns the wheel in mid-round as the
// relic lands, so the round is a pace, not a count of spins.
const ROUND = 5;
const STALL_ROUNDS = 40;

/// One requirement, one handler.
function one(req: number, steps: PlanStep[]): QuestPlanHandlers {
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = steps;
  return handlers;
}

/// Stock of one item in the bag, a banked stack pulled in when the bag alone
/// reads short: a banked Diamond is still a Diamond, and both the wheel and the
/// turn-in pay into the bag.
function stock(item: number, want: number): number {
  const bag = (bot.itemState(item) as { qty: number }).qty;
  if (bag >= want) return bag;
  const pulled = bot.ensureItemState(item, want) as { item?: { qty: number } };
  return pulled.item && pulled.item.qty > bag ? pulled.item.qty : bag;
}

/// How many Unidentified are still missing across all five kinds.
function shortfall(): number {
  let short = 0;
  for (const uni of UNIS) {
    const have = stock(uni, BATCH);
    if (have < BATCH) short += BATCH - have;
  }
  return short;
}

/// The row the next turn-in asks for: the first target still short, so the run
/// follows what the client actually granted rather than what the table hoped.
function nextRow(): { item: number; name: string; qty: number } | null {
  for (const target of TARGETS) {
    if (stock(target.item, target.qty) < target.qty) return target;
  }
  return null;
}

/// Everything this bot counts, for the payment guard.
function paid(): number {
  let total = 0;
  for (const target of TARGETS) total += stock(target.item, target.qty);
  return total;
}

// The wheel pays one row from a pool of forty, and which Unidentified you get is
// the wheel's choice, not the player's: the client reports no choose-one group,
// so the turn-in takes -1. It is registered rather than planned so the sweep
// fires the moment a relic lands, which is the wheel's own pace.
const WHEEL_REWARDS = (bot.quest(WHEEL).info() as { rewards?: number }).rewards ?? 0;
const WHEEL_CHOICE = WHEEL_REWARDS > 0 ? 0 : -1;

function spin(): void {
  bot.quest.register([WHEEL], { choice: WHEEL_CHOICE });
  try {
    let short = shortfall();
    let stalled = 0;
    while (short > 0) {
      // Escherion takes no damage while the Staff of Inversion stands, and that
      // staff respawns twelve seconds after it dies — so a blocker declaration
      // hands the fight to a spawn that always comes back and Escherion is never
      // hit. The room is the target instead: the staff dies as the weakest thing
      // in it, Escherion takes the window, repeat.
      bot.kill({
        monster: "*",
        map: ESCHERION,
        cell: BOSS_CELL,
        count: ROUND,
        timeout: 1800,
        // A bare kill loots nothing. The relic that pays for the spin is a floor
        // drop, and so are several of the rows the wheel can pay back.
        pickup: CLAIM,
      });
      // A turn-in can pay its row onto the floor instead of into the bag, and this
      // loop counts the bag: claim before reading, or it spins while the stones it
      // wants sit under the avatar.
      bot.pickupNow("*");
      const now = shortfall();
      if (now < short) {
        stalled = 0;
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          const missing: string[] = [];
          for (const uni of UNIS) {
            if (stock(uni, BATCH) < BATCH) missing.push(String(uni));
          }
          throw new Error(
            "Swindle's Return Policy: the wheel gave nothing new in " +
              STALL_ROUNDS * ROUND +
              " spins; still short of Unidentified " +
              missing.join(", ")
          );
        }
      }
      short = now;
    }
  } finally {
    bot.quest.unregister([WHEEL]);
  }
}

requireLevel("Swindle's Return Policy", 10);
// Both quests are asked of the server rather than the client's availability
// replica: the replica answers "no" with no reason, and on the wheel quest it
// says no for characters the server accepts. An accept attempt replies in words.
for (const id of [WHEEL, SWINDLE]) {
  const handle = bot.quest(id);
  if (handle.active() === true) continue;
  try {
    handle.accept();
  } catch (error) {
    stopRun("Swindle's Return Policy: the game refused quest " + id + " — " + String(error));
  }
  if (bot.quest(id).active() !== true) {
    stopRun("Swindle's Return Policy: quest " + id + " accepted without an error but is not in the tracker");
  }
}

let turns = 0;
let row = nextRow();

// Wheel phase, then turn-in phase, until every row is at target. Each turn-in
// eats one of each Unidentified, so the stock drains and the wheel comes round
// again — nothing here can spin without a target left to spend it on.
while (row) {
  spin();

  const before = paid();
  let inPhase = 0;
  while (shortfall() === 0) {
    const target = nextRow();
    if (!target) break;
    // The rune is a temp item, so the handler counts the temp inventory.
    bot.questPlan(
      SWINDLE,
      one(RUNE, [
        {
          farm: {
            item: RUNE,
            monster: "Dark Makai",
            map: TERCESS,
            // No cell pin: the census finds the room Dark Makai is actually in.
            source: "temp",
            // The window is off: a rune that takes twenty kills is not a dead run.
            noProgressTimeout: 0,
            timeout: 900,
          },
        },
      ]),
      { choice: target.item }
    );
    turns += 1;
    inPhase += 1;
    row = target;
    bot.notify("Swindle's Return Policy: " + turns + " turn-ins, chasing " + target.name);
  }

  if (inPhase === 0 || paid() <= before) {
    stopRun(
      "Swindle's Return Policy: turn-in " +
        turns +
        " asked for " +
        row.name +
        " and nothing this bot counts moved, so the reward row is not being honoured"
    );
  }
  row = nextRow();
}

bot.notify("Swindle's Return Policy: every row at target after " + turns + " turn-ins");
