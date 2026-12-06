/// name: Cape of Awe
/// desc: Farm one Cape Fragment off Binky in doomvault and buy the Cape Relic and Cape of Awe at shop 1129 in museum. Members take the Legendary tier (4178), others the Armor of Awe tier (4180); both need Blade of Awe rank 10.

const MUSEUM = "museum";
const PASS_SHOP = 1130;
const RELIC_SHOP = 1129;
const LEVEL = 55;
const FACTION = "Blade of Awe";
const RANK = 10;

// Rounds of five kills before one Cape Fragment is called stuck.
const STALL_ROUNDS = 40;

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
  // Registered rather than planned: the sweep re-reads the quest every tick,
  // turns it in as the shards land and repairs a flag that outlived its own
  // turn-in. A plan waits for the bag to agree with a turn-in it already sent,
  // and when that read never arrives the run sits on it with no kills and no
  // error. The single reward row is named on the registration, since a
  // registered quest with a row to pick waits for the script to choose.
  bot.quest.register([QUEST], { choice: 0, interval: 0 });
  let rounds = 0;
  try {
    while (!bot.ShouldExit && heldOf(FRAGMENT) < 1) {
      bot.kill({ monster: MONSTER, map: FARM_MAP, cell: CELL, count: 5, timeout: 900 });
      rounds += 1;
      if (rounds >= STALL_ROUNDS) {
        stopRun(
          "cape of awe: quest " + QUEST + " turned in nothing after " + STALL_ROUNDS + " rounds of " + MONSTER + " in " + FARM_MAP + " — the tier or the source is wrong for it"
        );
      }
    }
  } finally {
    bot.quest.unregister([QUEST]);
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
