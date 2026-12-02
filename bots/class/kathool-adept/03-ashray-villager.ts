/// name: Kathool Adept - Ashray Villager
/// desc: Merge 72843 at 2273 in ashray: 30 Treasure Chests and 50 Sur-gion Tokens.

const SHOP = 2273;
const MAP = "ashray";
const ITEM = 72843;
const GOLD = 4 * 25000;

const CHEST = 8940;
const TOKEN = 77882;
const TOKEN_QUEST = 9235;

if (heldQty(ITEM) > 0) {
  bot.notify("Kathool Adept: Ashray Villager already held");
} else {
  needGold("kathool adept ashray villager", GOLD);

  bot.farm({ item: CHEST, qty: 30, monster: "*", map: "finalbattle", noProgressTimeout: 0 });

  // Kalamari Kontamination pays one token per turn-in, off three monsters of its
  // own: seven fins, seven blood samples, one seafoam bubble.
  farmQuestMaterial(TOKEN_QUEST, TOKEN, 50, -1, [
    { monster: "Kitefin Shark Bait", map: MAP, count: 7 },
    { monster: "Ashray Fisherman", map: MAP, count: 7 },
    { monster: "Seafoam Elemental", map: MAP, count: 1 },
  ]);

  buyMerge(SHOP, MAP, MERGE_VOUCHER, "Gold Voucher 25k", 4);
  buyMerge(SHOP, MAP, ITEM, "Ashray Villager", 1);
  if (heldQty(ITEM) < 1) stopRun("kathool adept: Ashray Villager did not merge at shop 2273");
  bot.notify("Kathool Adept: Ashray Villager merged");
}
