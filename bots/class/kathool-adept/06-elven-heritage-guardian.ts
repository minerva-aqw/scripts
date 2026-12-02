/// name: Kathool Adept - Elven Heritage Guardian
/// desc: Merge 77487 at 2302 in midnightzone: 40 Water Elf Pearls and 14 Undine Base Scrips.

const SHOP = 2302;
const MAP = "midnightzone";
const ITEM = 77487;
const GOLD = 4 * 25000;

const SCRIP = 77994;
const SCRIP_MONSTER = "Infernal Illusion";
const SCRIP_MAP = "sunlightzone";

const PEARL = 78651;
const PEARL_QUEST = 9302;

if (heldQty(ITEM) > 0) {
  bot.notify("Kathool Adept: Elven Heritage Guardian already held");
} else {
  needGold("kathool adept elven heritage guardian", GOLD);

  // The scrip is the same item whichever map pays it; this merge's own recipe
  // names the sunlightzone illusion.
  bot.farm({
    item: SCRIP,
    qty: 14,
    monster: SCRIP_MONSTER,
    map: SCRIP_MAP,
    noProgressTimeout: 0,
  });

  // Sparagmos Andromeda pays one pearl a turn-in, off the boss and two of its
  // room's monsters.
  farmQuestMaterial(PEARL_QUEST, PEARL, 40, -1, [
    { monster: "Sparagmos", map: MAP, count: 1, timeout: 900 },
    { monster: "Shadow Viscera", map: MAP, count: 8 },
    { monster: "Venerated Wraith", map: MAP, count: 8 },
  ]);

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, ITEM, "Elven Heritage Guardian", 1);
  if (heldQty(ITEM) < 1) stopRun("kathool adept: Elven Heritage Guardian did not merge at shop 2302");
  bot.notify("Kathool Adept: Elven Heritage Guardian merged");
}
