/// name: Drakath's Armor
/// desc: Turn in Build Drakath's Armor (3882) and buy both Original Drakath Armor and Drakath Armor at shop 994 in confrontation. Consumes one Blade of Awe; needs Chaos rank 10, BLoD, 3 Unidentified 13, Le Chocolat, 100 Treasure Chests, the Face of Chaos and 13 Dage's Scroll Fragments (one a day off quest 3596).

const SHOP = 994;
const MAP = "confrontation";
const QUEST = 3882;
const TOKEN = 60796;
const DAILY = 3596;
const DAILY_MAP = "mountdoomskull";
const DAILY_CELL = "b1";

const BLOD = 14467;
const BLADE = 17585;
const UNI13 = 4762;
const CHOCOLAT = 9131;
const CHEST = 8940;
const FACE = 25322;
const SCROLL = 25275;

const ORIGINAL = 25282;
const ORIGINAL_NAME = "Original Drakath Armor";
const REGULAR_NAME = "Drakath Armor";

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function buyRow(name: string): void {
  // A shop answers only in its own map.
  bot.travel(MAP);
  const trade = bot.buyItemState(SHOP, name, 1) as { status: string; moved: number };
  if (trade.moved < 1) {
    stopRun("drakath's armor: shop " + SHOP + " answered " + trade.status + " for " + name);
  }
}

if (owns(ORIGINAL_NAME) && owns(REGULAR_NAME)) {
  bot.notify("Drakath's armors: already in the bag");
} else {
  requireRank("drakath's armor", "Chaos", 10);

  // The accept requirement: carried, never spent.
  if (heldOf(BLOD) < 1) {
    stopRun("drakath's armor: 3882 needs Blinding Light of Destiny held; run bots/items/blinding-light-of-destiny.ts first");
  }
  // The turn-in spends this, so it is checked, not farmed here.
  if (heldOf(BLADE) < 1) {
    stopRun("drakath's armor: 3882 consumes one Blade of Awe and none is held; run bots/items/blade-of-awe.ts first");
  }
  if (heldOf(UNI13) < 3) {
    stopRun("drakath's armor: 3882 needs 3 Unidentified 13; run bots/farm/nation/new-worlds-new-opportunities.ts or bots/farm/nation/supplies-to-spin.ts first");
  }
  if (heldOf(CHOCOLAT) < 1) {
    buyStock(194, "hyperspace", CHOCOLAT, "Le Chocolat", 1);
    if (heldOf(CHOCOLAT) < 1) {
      stopRun("drakath's armor: shop 194 in hyperspace did not hand over Le Chocolat");
    }
  }
  if (heldOf(CHEST) < 100) {
    bot.farm({ item: CHEST, qty: 100, monster: "*", map: "swordhavenundead" });
  }
  if (heldOf(FACE) < 1) {
    bot.farm({
      item: FACE,
      qty: 1,
      monster: "Champion of Chaos",
      map: "ultradrakath",
      timeout: 1800,
      noProgressTimeout: 0,
      notify: "face of chaos {held}/{qty}",
    });
  }

  // The daily pays one fragment a day, so a shortfall is a wait, not a farm.
  let have = heldOf(SCROLL);
  while (!bot.ShouldExit && have < 13) {
    if (!bot.quest(DAILY).available() || bot.quest(DAILY).dailyComplete()) {
      stopRun(
        "drakath's armor: Dage's Scroll Fragment at " + have + "/13 and quest " + DAILY + " is not open today; run again after the reset"
      );
    }
    bot.questPlan(
      DAILY,
      {
        "24243": [
          {
            farm: { item: 24243, monster: "*", map: DAILY_MAP, cell: DAILY_CELL, source: "temp" },
          },
        ],
      },
      { choice: 0 }
    );
    // The fragment can land on the floor instead of the bag.
    bot.pickupNow(SCROLL);
    const after = heldOf(SCROLL);
    if (after <= have) {
      stopRun("drakath's armor: quest " + DAILY + " turned in at " + after + "/13 fragments; pick the fragment up and run again");
    }
    have = after;
  }

  // Every requirement is held and unbanked, so the plan has nothing to fill.
  bot.questPlan(QUEST, {}, { choice: 0 });
  if (heldOf(TOKEN) < 1) {
    stopRun("drakath's armor: 3882 turned in without the reward token; pick it up off the floor and run again");
  }

  if (!owns(ORIGINAL_NAME)) {
    buyStock(SHOP, MAP, ORIGINAL, ORIGINAL_NAME, 1);
  }
  if (!owns(REGULAR_NAME)) {
    buyRow(REGULAR_NAME);
  }
  bot.notify("Drakath's armors: Original and regular in the bag");
}
