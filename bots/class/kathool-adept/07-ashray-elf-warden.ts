/// name: Kathool Adept - Ashray Elf Warden
/// desc: Merge 67431 at 2304 in abyssalzone: 200 Water Elf Antlers and 10 Undine Base Scrips. DeepWater Drow's recipe eats one, so run this again after it.

const SHOP = 2304;
const MAP = "abyssalzone";
const ITEM = 67431;

const SCRIP = 77994;
const SCRIP_MONSTER = "Kitefin Shark Bait";

const ANTLER = 78835;
const ANTLER_QUEST = 9316;

// The Warden is an armor (stack 1), so only one can exist at a time. The set
// order is Warden, Drow, Warden: 08 eats this one and this bot is run again.
if (heldQty(ITEM) > 0) {
  bot.notify("Kathool Adept: Ashray Elf Warden already held");
} else {
  needGold("kathool adept ashray elf warden", 4 * 25000);

  bot.farm({
    item: SCRIP,
    qty: 10,
    monster: SCRIP_MONSTER,
    map: MAP,
    noProgressTimeout: 0,
  });

  // Burial at Sea pays one antler a turn-in, so 200 is two hundred turns of the
  // boss and its room.
  farmQuestMaterial(ANTLER_QUEST, ANTLER, 200, -1, [
    { monster: "The Ashray", map: MAP, count: 1, timeout: 900 },
    { monster: "Necro Adipocere", map: MAP, count: 3 },
    { monster: "Foam Scavenger", map: MAP, count: 6 },
  ]);

  buyStock(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyStock(SHOP, MAP, ITEM, "Ashray Elf Warden", 1);
  if (heldQty(ITEM) < 1) stopRun("kathool adept: Ashray Elf Warden did not merge at shop 2304");
  bot.notify("Kathool Adept: Ashray Elf Warden merged");
}
