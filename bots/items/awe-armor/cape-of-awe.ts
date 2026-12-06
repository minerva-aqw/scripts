/// name: Cape of Awe
/// desc: Farm one Cape Fragment off Binky in doomvault and buy the Cape Relic and Cape of Awe at shop 1129 in museum. Members take the Legendary tier (4178), others the Armor of Awe tier (4180); both need Blade of Awe rank 10.

const MUSEUM = "museum";
const PASS_SHOP = 1130;
const RELIC_SHOP = 1129;
const LEVEL = 55;
const FACTION = "Blade of Awe";
const RANK = 10;

const LEGEND_QUEST = 4178;
const ARMOR_QUEST = 4180;
const LEGEND_PASS = 29402;
const ARMOR_PASS = 29404;

const SHARD = 29387;
const FRAGMENT = 29394;
const MONSTER = "Binky";
const FARM_MAP = "doomvault";
const CELL = "r5";
const RELIC = "Cape Relic";
const CAPE = "Cape of Awe";

// The reference walks a Guardian tier behind its own account flag, which
// lib/bot.ts cannot read: this bot takes the Legendary tier for members and
// the Armor of Awe tier otherwise, which is the reference's own branch
// without that flag. It farms level 55 and Blade of Awe rank 10 on both.
const member = (bot.me() as { upgraded: boolean }).upgraded === true;
const QUEST = member ? LEGEND_QUEST : ARMOR_QUEST;
const PASS = member ? LEGEND_PASS : ARMOR_PASS;
const PASS_NAME = member ? "Legendary Awe Pass" : "Armor of Awe Pass";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function owns(name: string): boolean {
  const record = bot.itemState(name) as { qty: number; banked: string };
  return record.qty > 0 || record.banked === "present";
}

// A shop answers only in its own map, and the pass stays in the bag across
// the accept, so it is bought once.
function ensurePass(): void {
  if (heldOf(PASS) > 0) return;
  buyStock(PASS_SHOP, MUSEUM, PASS, PASS_NAME, 1);
  if (heldOf(PASS) < 1) {
    stopRun("cape of awe: shop " + PASS_SHOP + " in " + MUSEUM + " did not hand over the " + PASS_NAME);
  }
}

function takeFragment(): void {
  if (heldOf(FRAGMENT) > 0) return;
  if (!bot.quest(QUEST).available()) {
    stopRun(
      "cape of awe: quest " +
        QUEST +
        " is not open — it wants level " +
        LEVEL +
        ", " +
        FACTION +
        " rank " +
        RANK +
        " and the " +
        PASS_NAME +
        " this bot buys"
    );
  }
  bot.questPlan(QUEST, {
    [String(SHARD)]: [
      {
        farm: {
          item: SHARD,
          monster: MONSTER,
          map: FARM_MAP,
          cell: CELL,
          pickup: [SHARD],
        },
      },
    ],
  }, { choice: 0 });
  if (heldOf(FRAGMENT) < 1) {
    stopRun(
      "cape of awe: quest " + QUEST + " turned in but no Cape Fragment landed — " + MONSTER + " in " + FARM_MAP + " may be the wrong source for it"
    );
  }
}

function buyRelic(): void {
  if (heldOf(RELIC) > 0) return;
  buyStock(RELIC_SHOP, MUSEUM, RELIC, RELIC, 1);
  if (heldOf(RELIC) < 1) {
    stopRun("cape of awe: shop " + RELIC_SHOP + " in " + MUSEUM + " did not hand over the " + RELIC);
  }
}

function buyCape(): void {
  if (owns(CAPE)) return;
  buyStock(RELIC_SHOP, MUSEUM, CAPE, CAPE, 1);
  if (!owns(CAPE)) {
    stopRun("cape of awe: shop " + RELIC_SHOP + " in " + MUSEUM + " did not hand over the " + CAPE);
  }
}

if (owns(CAPE)) {
  bot.notify("Cape of Awe: already in the bag");
} else {
  requireLevel("cape of awe", LEVEL);
  requireRank("cape of awe", FACTION, RANK);
  ensurePass();
  takeFragment();
  buyRelic();
  buyCape();
  bot.notify("Cape of Awe: in the bag");
}
