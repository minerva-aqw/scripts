/// name: Arcana Invoker - Card 7
/// desc: The Chariot's Triumph (85463): Racing Trophy 300, Sphinx Sentinel, Dread Deadmoor BattleAxe, SMU Brutalcorn's Horn 77, merged at 2434 in arcana.

const CARD = 85463;
const CARD_NAME = "7 - The Chariot's Triumph";

// Trophy Reward 10 has no requirements and pays ten trophies per turn-in.
const TROPHY_QUEST = 746;
const TROPHY = 5419;
const TROPHY_ROW = 0;

// Sphinx Sentinel is a merge at 2387 in crocriver.
const RIVER_SHOP = 2387;
const HIEROGLYPH_QUEST = 9538;
const SCALE_QUEST = 9539;
const HIEROGLYPH = 82983;
const SCALE = 82984;

function bag(name: string): number {
  return (bot.itemState(name) as { qty?: number }).qty || 0;
}

function drop(name: string, qty: number, monster: string, map: string): void {
  if (bag(name) >= qty) return;
  bot.farm({ itemName: name, qty: qty, monster: monster, map: map, noProgressTimeout: 0, notify: name + " {held}/{qty}" });
}

if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 7 already held");
} else {
  // Thirty turn-ins of the trophy quest, read back from the held count so a
  // late turn-in cannot overshoot the loop. The quest has no requirements but
  // is only offered on the table's own screen.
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
      { monster: "Sobekemsaph", map: "crocriver", count: 1 },
    ]);
    needGold("arcana invoker card 7", 4 * 25000);
    buyStock(RIVER_SHOP, "crocriver", "Gold Voucher 25k", "Gold Voucher 25k", 4);
    buyStock(RIVER_SHOP, "crocriver", "Sphinx Sentinel", "Sphinx Sentinel", 1);
    if (bag("Sphinx Sentinel") < 1) stopRun("arcana invoker: Sphinx Sentinel did not merge at " + RIVER_SHOP);
  }

  drop("Dread Deadmoor BattleAxe", 1, "Lucid Nightmare", "deadmoor");
  drop("SMU Brutalcorn's Horn", 77, "SMU BrutalCorn", "ultrabrutalcorn");

  buyStock(2434, "arcana", CARD, CARD_NAME, 1);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 7 did not merge at 2434");
  bot.notify("Arcana Invoker: card 7 merged");
}
