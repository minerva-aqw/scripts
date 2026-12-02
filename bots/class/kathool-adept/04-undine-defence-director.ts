/// name: Kathool Adept - Undine Defence Director
/// desc: Merge 77964 at 2288 in sunlightzone: 200 Sun Zone Chits and 10 Undine Base Scrips.

const SHOP = 2288;
const MAP = "sunlightzone";
const ITEM = 77964;
const GOLD = 4 * 25000;

const CHIT = 77988;
const CHIT_QUEST = 9252;
// The quest offers 1, 3, 5 or 7 chits; the seventh-tier row is the only one
// worth 200 of them.
const CHIT_CHOICE = 3;

const SCRIP = 77994;

if (heldQty(ITEM) > 0) {
  bot.notify("Kathool Adept: Undine Defence Director already held");
} else {
  needGold("kathool adept undine defence director", GOLD);

  bot.farm({ item: SCRIP, qty: 10, monster: "Marine Snow", map: MAP, noProgressTimeout: 0 });

  farmQuestMaterial(CHIT_QUEST, CHIT, 200, CHIT_CHOICE, [
    { monster: "Marine Snow", map: MAP, count: 1 },
    { monster: "Infernal Illusion", map: MAP, count: 10 },
    { monster: "Seraphic Illusion", map: MAP, count: 10 },
  ]);

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, ITEM, "Undine Defence Director", 1);
  if (heldQty(ITEM) < 1) stopRun("kathool adept: Undine Defence Director did not merge at shop 2288");
  bot.notify("Kathool Adept: Undine Defence Director merged");
}
