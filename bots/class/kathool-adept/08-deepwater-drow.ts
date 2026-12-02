/// name: Kathool Adept - DeepWater Drow
/// desc: Merge 79050 at 2316 in trenchobserve: 30 Dark Elf Pearls, 10 Undine Base Scrips and one Ashray Elf Warden.

const SHOP = 2316;
const MAP = "trenchobserve";
const ITEM = 79050;
const GOLD = 4 * 25000;

const WARDEN = 67431;

const SCRIP = 77994;
const SCRIP_MONSTER = "Infernal Illusion";
const SCRIP_MAP = "sunlightzone";

const DARK = 79048;
const DARK_QUEST = 9339;

if (heldQty(ITEM) > 0) {
  bot.notify("Kathool Adept: DeepWater Drow already held");
} else if (heldQty(WARDEN) < 1) {
  stopRun("kathool adept: the DeepWater Drow merge eats an Ashray Elf Warden, run 07-ashray-elf-warden first");
} else {
  needGold("kathool adept deepwater drow", GOLD);

  bot.farm({
    item: SCRIP,
    qty: 10,
    monster: SCRIP_MONSTER,
    map: SCRIP_MAP,
    noProgressTimeout: 0,
  });

  // Undine's Dredge pays one pearl a turn-in, off the boss and its room.
  farmQuestMaterial(DARK_QUEST, DARK, 30, -1, [
    { monster: "Lady Noelle", map: MAP, count: 1, timeout: 900 },
    { monster: "Sea Spirit", map: MAP, count: 2 },
    { monster: "Necro Adipocere", map: MAP, count: 1 },
  ]);

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, ITEM, "DeepWater Drow", 1);
  if (heldQty(ITEM) < 1) stopRun("kathool adept: DeepWater Drow did not merge at shop 2316");
  bot.notify("Kathool Adept: DeepWater Drow merged");
}
