// Merge-shop purchases and the repeatable material quests behind them.
//
// Every Age of Ruin / Sea Voice merge takes the same currency, a Gold Voucher
// 25k bought from the same shop for 25k gold, plus one or two quest-reward
// materials. The quests that pay those materials are repeatable and ride the
// saga's own slot, so their `done()` reads the story rather than the quest:
// only a registration can run them, and the count that grows is the reward's,
// not a kill tally.

const MERGE_VOUCHER = 57304;

/// `heldQty(id)`: the backpack count of one item, zero when absent.
function heldQty(id: number): number {
  const stack = bot.itemState(id) as { qty?: number };
  return stack.qty || 0;
}

/// `needGold(who, amount)`: ends the run when the wallet cannot pay for the
/// merge vouchers, because a half-paid merge set is worse than a stopped run.
function needGold(who: string, amount: number): void {
  const gold = (bot.me() as { gold: number }).gold;
  if (gold < amount) {
    stopRun(who + ": needs " + amount + " gold for merge vouchers, this character has " + gold);
  }
}

/// `buyStock(shop, map, item, name, qty)`: buy one stock row. The map is joined
/// first — a shop answers only in its own map — and a merge row takes its
/// `turnin` materials, so those must already be in the bag.
function buyStock(shop: number, map: string, item: number, name: string, qty: number): void {
  bot.travel(map);
  const bought = bot.buyItemState(shop, item, qty) as { ok: boolean; status: string };
  if (!bought.ok) {
    throw new Error("buy " + name + " at shop " + shop + " in " + map + ": " + bought.status);
  }
}

/// `MergeLeg`: one monster a material quest needs, and how many of it per
/// turn-in. `cell` pins a room the drop only comes from; `timeout` is the
/// per-fight ceiling for a boss leg; `item` is the requirement this leg fills,
/// so the leg can stop at that requirement's own count instead of a fixed one.
type MergeLeg = {
  monster: string;
  map: string;
  count: number;
  cell?: string;
  timeout?: number;
  item?: number;
};

/// Rounds the loop may pass with nothing left to farm before it stops: a
/// requirement list that reads full and a hand-in that never lands is a
/// refused or blocked turn-in, not a farm to keep running.
const FARM_QUEST_IDLE_ROUNDS = 60;

/// Whether any turn-in requirement is still short. Nothing to fill means a
/// kill pays nothing — the requirement counter is capped — so the only work
/// left is the hand-in the sweep makes.
function questWantsMore(info: { turnin?: Array<{ need?: number; have?: number }> }): boolean {
  const needs = info.turnin || [];
  for (const requirement of needs) {
    const held = requirement.have === undefined ? 0 : requirement.have;
    if (held < (requirement.need || 1)) return true;
  }
  // No requirement list at all: nothing to read, so farm the legs as written.
  return needs.length === 0;
}

/// What one leg still has to kill: the requirement it names minus what the
/// projection reads held. A leg with no `item` keeps its fixed count, and a
/// leg whose requirement is already held — a counter this run did not fill, or
/// one a turn-in left behind — kills nothing at all.
function legLeft(
  info: { turnin?: Array<{ id?: number; need?: number; have?: number }> },
  leg: MergeLeg
): number {
  if (leg.item === undefined) return leg.count;
  const wants = (info.turnin || []).filter(function (requirement) {
    return requirement.id === leg.item;
  })[0];
  if (!wants) return leg.count;
  const need = wants.need || leg.count;
  const held = wants.have === undefined || wants.have < 0 ? 0 : wants.have;
  return need - held;
}

/// The requirement counts as `held/need, ...`, for a failure that names them.
function questHeld(info: { turnin?: Array<{ id?: number; need?: number; have?: number }> }): string {
  return (info.turnin || [])
    .map(function (requirement) {
      return (requirement.have === undefined ? 0 : requirement.have) + "/" + (requirement.need || 1);
    })
    .join(", ");
}

/// `farmQuestMaterial(quest, item, need, choice, legs)`: hold a repeatable
/// quest open and cycle its legs until `item` is held `need` times. The sweep
/// is what turns the quest in, so the reward — not the kill count — is what
/// the loop reads, and a turn-in that lands late just ends the round early.
/// A leg that names its requirement (`item`) is capped by that requirement's
/// own count, so a counter already filled costs no kill.
function farmQuestMaterial(
  quest: number,
  item: number,
  need: number,
  choice: number,
  legs: MergeLeg[]
): void {
  if (heldQty(item) >= need) return;
  bot.quest.register(quest, { choice });
  try {
    let idle = 0;
    // A quest can read full on the client while the server refuses the hand-in
    // — "Quest Complete Failed: Missing Quest Progress" is the temp counters
    // being stale, not progress — and then every pass sends the same turn-in
    // and the reward never lands. Spend the rounds on that too, so the run stops
    // with the server's words instead of handing in once a second forever.
    let dry = 0;
    let have = heldQty(item);
    let why = "";
    while (heldQty(item) < need) {
      // A leg farms a fixed count, so it cannot see that the quest already
      // holds what it wants. Read the requirements first: an inactive quest
      // (not accepted yet, or just handed in) pays nothing for a kill, and a
      // quest that reads full wants only the hand-in. Both are the sweep's
      // job, not a round of kills at a capped counter.
      const info = bot.quest(quest).info() as {
        active?: boolean;
        turnin?: Array<{ id?: number; need?: number; have?: number }>;
      };
      if (info.active !== true || !questWantsMore(info)) {
        // `{ swept: [{ id, did }] }`, an empty array when nothing is registered.
        const pass = bot.quest.sweep() as
          | { swept?: Array<{ id?: number; did?: string; why?: string }> }
          | Array<{ id?: number; did?: string; why?: string }>;
        const swept = Array.isArray(pass) ? pass : pass && pass.swept ? pass.swept : [];
        let did = "";
        for (const entry of swept) {
          if (entry.id === quest) {
            did = entry.did || "";
            if (entry.why) why = entry.why;
          }
        }
        // The reward is the only proof the hand-in landed, so a pass that does
        // not move it is a pass spent waiting.
        const now = heldQty(item);
        if (now > have) {
          have = now;
          dry = 0;
        } else {
          dry += 1;
          if (dry > FARM_QUEST_IDLE_ROUNDS) {
            stopRun(
              "quest " +
                quest +
                ": the client reads " +
                questHeld(info) +
                " but the reward did not land in " +
                dry +
                " passes" +
                (why ? " (" + why + ")" : "") +
                " — abandon it in the quest log and run this again"
            );
          }
        }
        // A turn-in can pay the reward as a floor drop instead of adding it
        // to the bag, and the loop only counts the bag: claim it before the
        // next accept or the drop sits on the floor while the quest refills.
        if (did === "turnin") bot.pickupNow(item);
        // A pass that took the quest or handed it in is the progress the kill
        // would have made; anything else is a refused or unreadable hand-in.
        idle = did === "accept" || did === "turnin" ? 0 : idle + 1;
        if (idle > FARM_QUEST_IDLE_ROUNDS) {
          stopRun(
            "quest " +
              quest +
              " reads " +
              questHeld(info) +
              " but did not turn in, so there is nothing left to farm for it"
          );
        }
        continue;
      }
      idle = 0;
      for (const leg of legs) {
        // A leg reads its own requirement here, not the quest as a whole: a
        // counter this run did not fill is not a reason to kill the leg count
        // again, and a partly filled one is only worth the gap.
        const left = legLeft(info, leg);
        if (left <= 0) continue;
        if ((bot.me() as { map: string }).map !== leg.map) bot.travel(leg.map);
        bot.cell(leg.cell ?? findMonsterCell(leg.monster, leg.map));
        bot.kill({
          monster: leg.monster,
          count: Math.min(leg.count, left),
          cell: leg.cell,
          timeout: leg.timeout,
        });
      }
    }
  } finally {
    bot.quest.unregister(quest);
  }
}
