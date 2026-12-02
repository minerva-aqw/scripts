/// name: Kathool Adept - Ashray Elf Warden
/// desc: Merge 67431 at 2304 in abyssalzone: 200 Water Elf Antlers and 10 Undine Base Scrips, twice when DeepWater Drow is still unmerged.

const SHOP = 2304;
const MAP = "abyssalzone";
const ITEM = 67431;
const DROW = 79050;

const SCRIP = 77994;
const SCRIP_MONSTER = "Kitefin Shark Bait";

const ANTLER = 78835;
const ANTLER_QUEST = 9316;

// DeepWater Drow's own recipe eats one Warden, so the set needs two until that
// merge is behind us. The order matters: Warden, Drow, Warden.
const copies = heldQty(DROW) > 0 ? 1 : 2;

if (heldQty(ITEM) >= copies) {
  bot.notify("Kathool Adept: Ashray Elf Warden already held x" + heldQty(ITEM));
} else {
  needGold("kathool adept ashray elf warden", copies * 4 * 25000);

  bot.farm({
    item: SCRIP,
    qty: 10 * copies,
    monster: SCRIP_MONSTER,
    map: MAP,
    noProgressTimeout: 0,
  });

  // Burial at Sea pays one antler a turn-in, so 200 is two hundred turns of the
  // boss and its room.
  farmQuestMaterial(ANTLER_QUEST, ANTLER, 200 * copies, -1, [
    { monster: "The Ashray", map: MAP, count: 1, timeout: 900 },
    { monster: "Necro Adipocere", map: MAP, count: 3 },
    { monster: "Foam Scavenger", map: MAP, count: 6 },
  ]);

  for (let i = heldQty(ITEM); i < copies; i++) {
    buyMerge(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
    buyMerge(SHOP, MAP, ITEM, "Ashray Elf Warden", 1);
  }
  if (heldQty(ITEM) < copies) {
    stopRun("kathool adept: Ashray Elf Warden merges needed " + copies + ", held " + heldQty(ITEM));
  }
  bot.notify("Kathool Adept: Ashray Elf Warden merged x" + heldQty(ITEM));
}
