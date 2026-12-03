/// name: Burning Blade Of Abezeth
/// desc: Merge 41453 at the Celestial Champion shop (1474) in /celestialarena from 20 Champion Sash off Aranx and 3 Gold Voucher 500k.

const ITEM = 41453;
const SHOP = 1474;
const MAP = "celestialarena";

// The shop opens on the arena's own last quest, and that quest's fight is Aranx.
const GATE = 6042;
const ARENA = "celestialarenad";
const ARENA_CELL = "r10";
const ARANX = "Aranx";

// Champion Sash and the vouchers sit in no quest's requirement or reward list,
// so the offline data carries no ids for them: both are named, and the engine
// resolves each through the client's own lookup.
const SASH = "Champion Sash";
const SASHES = 20;
const VOUCHER = "Gold Voucher 500k";
const VOUCHERS = 3;
const GOLD = 1500000;

if (heldQty(ITEM) > 0) {
  bot.notify("Burning Blade Of Abezeth already held");
} else {
  if (!bot.quest(GATE).done()) {
    stopRun(
      "burning blade of abezeth: needs quest " +
        GATE +
        " (FINAL FIGHT!, /" +
        ARENA +
        ") done — bots/story/queen-of-monsters/03-celestial-arena.ts walks it"
    );
  }

  needGold("burning blade of abezeth", GOLD);

  bot.farm({
    item: SASH,
    qty: SASHES,
    pickup: [SASH],
    monster: ARANX,
    map: ARENA,
    cell: ARENA_CELL,
    timeout: 1800,
  });

  // A merge row only takes what is already in the bag, so the vouchers go first.
  buyStock(SHOP, MAP, VOUCHER, VOUCHER, VOUCHERS);
  buyStock(SHOP, MAP, ITEM, "Burning Blade Of Abezeth", 1);
  if (heldQty(ITEM) < 1) stopRun("burning blade of abezeth: the merge at 1474 did not land");
  bot.notify("Burning Blade Of Abezeth obtained");
}
