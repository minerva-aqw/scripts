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
/// per-fight ceiling for a boss leg.
type MergeLeg = { monster: string; map: string; count: number; cell?: string; timeout?: number };

/// `farmQuestMaterial(quest, item, need, choice, legs)`: hold a repeatable
/// quest open and cycle its legs until `item` is held `need` times. The sweep
/// is what turns the quest in, so the reward — not the kill count — is what
/// the loop reads, and a turn-in that lands late just ends the round early.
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
    while (heldQty(item) < need) {
      for (const leg of legs) {
        if ((bot.me() as { map: string }).map !== leg.map) bot.travel(leg.map);
        bot.cell(leg.cell ?? findMonsterCell(leg.monster, leg.map));
        bot.kill({ monster: leg.monster, count: leg.count, cell: leg.cell, timeout: leg.timeout });
      }
    }
  } finally {
    bot.quest.unregister(quest);
  }
}
