/// name: Sepulchure's Original Helm
/// desc: The helm Verus DoomKnight's 9414 wants: free from the SDKA gift shop, or quest 6555 with its token chain.

const HELM = 45253;
const ARMOR = 14474;
const NECRO_SWORD = 30629;

const GIFT_SHOP = 1642;
const BLADE_SHOP = 1639;
const SEAL_SHOP = 993;
// Both the gift shop and the blade shop are Menu shops, so any town serves them.
const TOWN = "battleon";

const BLADE = 45281;
const BLADE_GOLD = 1000000;
const SEAL = 45251;

const TOKEN = 37033;
const TOKEN_QUEST = 5461;
const ESSENCE = 30668;
const ESSENCE_MAP = "shadowrealmpast";

const BLESSING = 37034;
const MEMORY = 37035;
const FLAME = 37036;
const TEAR = 37038;

const HELM_QUEST = 6555;

function heldHello(): boolean {
  return heldQty(HELM) > 0;
}

if (heldHello()) {
  bot.notify("Sepulchure's Original Helm already held");
} else if (heldQty(ARMOR) > 0) {
  // The SDKA gift shop sells the helm for nothing to anyone who owns the armor.
  buyStock(GIFT_SHOP, TOWN, HELM, "Sepulchure's Original Helm", 1);
  if (!heldHello()) stopRun("sepulchure's original helm: the SDKA gift shop did not hand it over");
  bot.notify("Sepulchure's Original Helm: claimed from the SDKA gift shop");
} else {
  requireLevel("sepulchure's original helm", 70);
  requireRank("sepulchure's original helm", "Evil", 10);
  bot.align("evil");

  // The three story chapters under the farms. None of them is a quest
  // requirement: they are what opens shadowrealmpast, swordhavenfalls and
  // necrodungeon, so they are read as markers rather than half-run here.
  if (!bot.quest(2128).done()) {
    stopRun("sepulchure's original helm: the Sepulchure line of Doomwood is not done (marker 2128)");
  }
  if (!bot.quest(5451).done()) {
    stopRun("sepulchure's original helm: the Mysterious Dungeon chain is not done (marker 5451)");
  }
  if (!bot.quest(3799).done() || !bot.quest(3881).done()) {
    stopRun("sepulchure's original helm: the 13 Lords of Chaos chain is not done (markers 3799 and 3881)");
  }

  if (heldQty(BLESSING) < 1) {
    if (heldQty(NECRO_SWORD) > 0) {
      // A Loyal Servant: Necrotic Sword of Doom has no requirements at all.
      bot.questPlan(5455, {}, { choice: 0 });
    } else {
      bot.questPlan(
        5457,
        {
          // Pinned by MonMapID: the reference names no monster for it.
          "37039": [
            { farm: { item: 37039, monster: "*", map: "necrodungeon", id: 9, source: "temp" } },
          ],
        },
        { choice: 0 }
      );
    }
  }

  if (heldQty(MEMORY) < 1) {
    bot.questPlan(
      5458,
      {
        "37040": [
          { farm: { item: 37040, monster: "*", map: "swordhavenfalls", cell: "r10", source: "temp" } },
        ],
      },
      { choice: 0 }
    );
  }

  if (heldQty(FLAME) < 1) {
    bot.questPlan(
      5459,
      {
        "37041": [
          { farm: { item: 37041, monster: "Sepulchuroth", map: "shadowstrike", source: "temp", timeout: 900 } },
        ],
      },
      { choice: 0 }
    );
  }

  if (heldQty(TEAR) < 1) {
    bot.questPlan(
      5460,
      {
        "37042": [
          {
            farm: {
              item: 37042,
              monster: "Shadow of the Past",
              map: "shadowfall",
              source: "temp",
              timeout: 900,
            },
          },
        ],
      },
      { choice: 0 }
    );
  }

  if (heldQty(TOKEN) < 1) {
    bot.farm({ item: ESSENCE, qty: 13, monster: "*", map: ESSENCE_MAP, noProgressTimeout: 0 });
    bot.questPlan(TOKEN_QUEST, {}, { choice: 0 });
    if (heldQty(TOKEN) < 1) stopRun("sepulchure's original helm: quest 5461 gave no DoomFire Token");
  }

  // The blade is taken by the accept, so everything else is held first and the
  // accept happens once.
  if (heldQty(BLADE) < 1) {
    needGold("sepulchure's original helm", BLADE_GOLD);
    buyStock(BLADE_SHOP, TOWN, BLADE, "Royal ShadowScythe Blade", 1);
  }
  buyStock(SEAL_SHOP, TOWN, SEAL, "Lore's Champion Seal", 1);

  bot.questPlan(HELM_QUEST, {}, { choice: 0 });

  if (!heldHello()) stopRun("sepulchure's original helm: 6555 turned in without the helm in the bag");
  bot.notify("Sepulchure's Original Helm obtained");
}
