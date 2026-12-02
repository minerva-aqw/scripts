/// name: Arcana Invoker - Card 7
/// desc: Chariot's Triumph (85463): Racing Trophy 300, Sphinx Sentinel, Dread Deadmoor BattleAxe, SMU Brutalcorn's Horn 77, merged at 2434 in arcana.

const CARD = 85463;
const CARD_NAME = "7 - The Chariot's Triumph";

// Trophy Reward 10 has no requirements and pays ten trophies a turn-in; it is
// only offered on the table's own screen.
const TROPHY_QUEST = 746;
const TROPHY = 5419;
const TROPHY_ROW = 0;

// Sphinx Sentinel is a merge at 2387 in crocriver.
const RIVER = "crocriver";
const RIVER_SHOP = 2387;
const HIEROGLYPH_QUEST = 9538;
const SCALE_QUEST = 9539;
const HIEROGLYPH = 82983;
const SCALE = 82984;

/// Backpack count of a card, a material or a reward.
function bag(id: number | string): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

/// One monster drop, skipped once the bag already holds the floor.
function drop(name: string, qty: number, map: string, monster: string, cell?: string): void {
  if (bag(name) >= qty) return;
  const spec: {
    itemName: string;
    qty: number;
    monster: string;
    map: string;
    cell?: string;
    noProgressTimeout: number;
    notify: string;
  } = {
    itemName: name,
    qty: qty,
    monster: monster,
    map: map,
    noProgressTimeout: 0,
    notify: name + " {held}/{qty}",
  };
  if (cell) spec.cell = cell;
  bot.farm(spec);
}

/// One merge row. A shop is only served in its own map, and the materials have
/// to be in the bag before the row is bought.
function merge(shop: number, map: string, item: string | number, qty?: number): void {
  buyStock(shop, map, item, String(item), qty === undefined ? 1 : qty);
}


if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 7 already held");
} else {
  if (heldQty(TROPHY) < 300) {
    bot.travel("table");
    bot.quest.register([TROPHY_QUEST], { choice: TROPHY_ROW, interval: 0 });
    let rounds = 0;
    while (heldQty(TROPHY) < 300) {
      bot.pickupNow(TROPHY);
      if (heldQty(TROPHY) >= 300) break;
      bot.quest(TROPHY_QUEST).accept();
      bot.quest(TROPHY_QUEST).turnIn(TROPHY_ROW);
      rounds += 1;
      if (rounds > 60) {
        bot.quest.unregister([TROPHY_QUEST]);
        stopRun("arcana invoker: Racing Trophy stuck at " + heldQty(TROPHY) + "/300");
      }
    }
    bot.quest.unregister([TROPHY_QUEST]);
  }

  if (bag("Sphinx Sentinel") < 1) {
    farmQuestMaterial(HIEROGLYPH_QUEST, HIEROGLYPH, 20, 0, [
      { monster: "Golmoth", map: "dreampalace", count: 1 },
      { monster: "Flaming Harpy", map: "dreampalace", count: 6 },
    ]);
    farmQuestMaterial(SCALE_QUEST, SCALE, 20, 0, [
      { monster: "Sobekemsaph", map: RIVER, count: 1 },
    ]);
    needGold("arcana invoker card 7", 4 * 25000);
    merge(RIVER_SHOP, RIVER, "Gold Voucher 25k", 4);
    merge(RIVER_SHOP, RIVER, "Sphinx Sentinel");
    if (bag("Sphinx Sentinel") < 1) stopRun("arcana invoker: Sphinx Sentinel did not merge at " + RIVER_SHOP);
  }

  drop("Dread Deadmoor BattleAxe", 1, "deadmoor", "Lucid Nightmare", "r31");
  // An ultra-tuned room: one fight can outlast the default fight ceiling.
  if (bag("SMU Brutalcorn's Horn") < 77) {
    bot.farm({
      itemName: "SMU Brutalcorn's Horn",
      qty: 77,
      monster: "SMU BrutalCorn",
      map: "ultrabrutalcorn",
      cell: "r2",
      timeout: 1800,
      noProgressTimeout: 0,
      notify: "SMU Brutalcorn's Horn {held}/{qty}",
    });
  }
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 7 did not merge at 2434");
  bot.notify("Arcana Invoker: card 7 merged");
}
