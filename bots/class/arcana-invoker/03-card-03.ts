/// name: Arcana Invoker - Card 3
/// desc: Empress' Initiative (85455): Queen's Sage Scythe, ShadowFlame Empress, Fragment of the Queen 10, Empress' Finger's Ring 3, merged at 2434 in arcana.

const CARD = 85455;
const CARD_NAME = "3 - The Empress' Initiative";

// ShadowFlame Empress wants a Shadowed Empress, which is the same recipe again:
// 100 scraps and 8 vouchers each, so 200 scraps and 16 vouchers in total.
const BRIGHT = "brightforest";
const BRIGHT_SHOP = 1911;
const SCRAP_QUEST = 7768;
const SCRAP = 57237;
// The saga's own progression slot and the value 7768 needs there.
const SCRAP_SLOT = 368;
const SCRAP_READY = 31;
// Queen's Sage Scythe is the goose merge shop's 200-cookie row, and only
// Queen's Sage drops the cookies, so one visit pays the material and the merge.
const GOOSE = "goose";
const GOOSE_SHOP = 58;
const SCYTHE = "Queen's Sage Scythe";
const COOKIE = "Cysero's Cookie";
const COOKIE_COST = 200;

/// Backpack count of a card, a material or a reward.
function bag(id: number | string): number {
  return (bot.itemState(id) as { qty?: number }).qty || 0;
}

/// One monster drop, skipped once the character owns the floor. A banked stack
/// counts as owned, so a full bag does not send the bot back to the floor for
/// a material it already has.
function drop(name: string, qty: number, map: string, monster: string, cell?: string, timeout?: number): void {
  if (bag(name) >= qty) return;
  if ((bot.itemState(name) as { banked?: string }).banked === "present") {
    bot.ensureItemState(name, qty);
    if (bag(name) >= qty) return;
  }
  const spec: {
    itemName: string;
    qty: number;
    monster: string;
    map: string;
    cell?: string;
    timeout?: number;
    noProgressTimeout: number;
  } = {
    itemName: name,
    qty: qty,
    monster: monster,
    map: map,
    // No banner: 200 cookies at one notification a drop buries the screen, and
    // the farm's own trace line already shows the count every fight.
    noProgressTimeout: 0,
  };
  if (cell) spec.cell = cell;
  if (timeout) spec.timeout = timeout;
  bot.farm(spec);
}

/// One shop row bought up to a floor. A stack already in the bag is not paid
/// for twice, so a re-run after a failed merge does not burn gold.
function stock(shop: number, map: string, item: string | number, qty: number): void {
  const short = qty - bag(item);
  if (short <= 0) return;
  merge(shop, map, item, short);
}

/// One merge row. A shop is only served in its own map, and the materials have
/// to be in the bag before the row is bought.
function merge(shop: number, map: string, item: string | number, qty?: number): void {
  buyStock(shop, map, item, String(item), qty === undefined ? 1 : qty);
}


if (bag(CARD) > 0) {
  bot.notify("Arcana Invoker: card 3 already held");
} else {
  // 200 Cysero's Cookies, and only Queen's Sage drops them — the room's other
  // monsters (the goose, the archsage, the rest) pay nothing. They are the
  // scythe's price, not a material of their own: the merge spends the stack.
  if (bag(SCYTHE) < 1) {
    drop(COOKIE, COOKIE_COST, GOOSE, "Queen's Sage");
    merge(GOOSE_SHOP, GOOSE, SCYTHE);
    if (bag(SCYTHE) < 1) {
      stopRun("arcana invoker: " + SCYTHE + " did not merge at " + GOOSE_SHOP);
    }
  }

  if (bag("ShadowFlame Empress") < 1) {
    // 7768 sits at the tail of the Shadows of Chaos line (slot 368), and the
    // client only offers a slotted quest once the slot reads its own value
    // minus one — `QFrameMC.isQuestAvailable` — so 32 asks for 31, which
    // "Return to Iadoa" (7766) writes. A short chain refuses the accept and
    // the kills pay nothing, so it is named here instead of farming zero.
    const line = bot.questValue(SCRAP_SLOT) as number;
    if (line < SCRAP_READY) {
      stopRun(
        "arcana invoker card 3: quest 7768 needs the Shadows of Chaos line at " +
          SCRAP_READY +
          " on slot " +
          SCRAP_SLOT +
          " (finish 7766 Return to Iadoa, in shadowoff and brightforest); this character is at " +
          line
      );
    }
    farmQuestMaterial(SCRAP_QUEST, SCRAP, 200, 0, [
      // The two counters this quest keeps: 57235 is one per Shadowflame Scout
      // (30 a turn-in), 57236 one for the dragon. Named so a leg already held
      // — a run stopped after the scouts, or a counter the last turn-in left
      // behind — kills nothing instead of another 30.
      { monster: "Shadowflame Scout", map: BRIGHT, count: 30, item: 57235 },
      { monster: "ShadowFlame Dragon", map: BRIGHT, count: 1, item: 57236 },
    ]);
    needGold("arcana invoker card 3", 16 * 25000);
    stock(BRIGHT_SHOP, BRIGHT, "Gold Voucher 25k", 16);
    merge(BRIGHT_SHOP, BRIGHT, "Shadowed Empress");
    merge(BRIGHT_SHOP, BRIGHT, "ShadowFlame Empress");
    if (bag("ShadowFlame Empress") < 1) {
      stopRun("arcana invoker: ShadowFlame Empress did not merge at " + BRIGHT_SHOP);
    }
  }

  // Quest 8094 is what the transformation room reads before it drops this.
  openQuestSlot("arcana invoker card 3", 405, 12);
  drop("Fragment of the Queen", 10, "transformation", "Queen of Monsters");
  // Empress' Finger is a single fixed spawn on the first observatory's screen.
  if (bag("Empress' Finger's Ring") < 3) {
    bot.farm({
      itemName: "Empress' Finger's Ring",
      qty: 3,
      monster: "Empress' Finger",
      map: "firstobservatory",
      noProgressTimeout: 0,
    });
  }
  merge(2434, "arcana", CARD);
  if (bag(CARD) < 1) stopRun("arcana invoker: card 3 did not merge at 2434");
  bot.notify("Arcana Invoker: card 3 merged");
}
