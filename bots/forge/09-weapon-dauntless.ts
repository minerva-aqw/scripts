/// name: Dauntless
/// desc: Unlock the Dauntless forge weapon enhancement: the Malgor set quest 9172 accepts only when owned, the ShadowFlame blade built off twenty elemental cores, and the thirty-five ultra insignias the set and the hand-in spend.

const QUEST = 9172;
const LEVEL = 100;
const RANK = 10;
const FACTION_RANK = 10;

// Accepted only when owned, never spent.
const SHADOWLORD_HELM = 76560;
const SHADOWLORD_ARMOR = 76559;
const SHADOWFLAME_BLADE = 77137;
const PYROMANCER = 60849;

// Spent: five + twenty for the blade row, ten + twenty for the pyromancer row,
// which is the reference's own "25 Malgor, 30 Tyndarius" total.
const MALGOR_INSIGNIA = 77089;
const TYNDARIUS_INSIGNIA = 62880;
const MALGOR_BUY = 20;
const TYNDARIUS_BUY = 20;
// What one tetra merge row asks for, in insignias.
const MALGOR_INSIGNIA_NEED = 5;
const TYNDARIUS_INSIGNIA_NEED = 10;

// The blade: twenty Elemental Cores first, then the sword the shadowgrove Titan
// drops. Quest 9126 pays one core a turn-in off three manacradle monsters.
const CORE = 76483;
const CORE_NEED = 20;
const CORE_QUEST = 9126;
const TEAR = 76479;
const TEAR_NEED = 20;
const SHARD = 76480;
const SCALE = 76481;
const MANACRADLE = "manacradle";

const TITAN = "Titan Shadow Dragonlord";
const GROVE = "shadowgrove";
const TITAN_CELL = "r11";
const BLADE_DROP = "ShadowFlame Dragon Blade";

const BLADE_SHOP = 2248;
const BLADE_MAP = "ultraspeaker";

// The pyromancer: seventy-five Fire Avatar's Favor, then the row at the fire
// avatar that takes the twenty Tyndarius insignias.
const FAVOR = 62876;
const FAVOR_NEED = 75;
const FAVOR_QUEST = 8244;
const ONSLAUGHT = 62877;
const ELEMENTAL = 62878;
const FIRE_AVATAR = "fireavatar";
const PYROMANCER_SHOP = 2038;

const SET_QUEST = 9127;
const TYNDARIUS_QUEST = 8243;

const SET_ROUTE =
  "bots/items/malgors-armor-set.ts builds both rows for quest " +
  SET_QUEST +
  " — five Shadow of War materials, forty elemental cores and eighty-five vouchers a set";
const CORE_ROUTE =
  "quest " + CORE_QUEST + " is not done, and its manacradle monsters are behind the Mana Cradle chain";
const TYNDARIUS_ROUTE =
  "quest " +
  TYNDARIUS_QUEST +
  " opens fireavatar, and bots/story/shadows-of-war/12-tyndarius.ts walks up to it";
const MERGE_ROUTE =
  "the sword is off the Titan now, so quest " +
  SET_QUEST +
  " is what turns it into Malgor's ShadowFlame Blade, and nothing in the library walks that merge";
const INSIGNIA_ROUTE = "the ultra boss drops it, and no bot here kills that boss yet";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

/// `buyNamed(shop, map, name)`: one shop row bought by name — the client
/// resolves the row, and the row is read back, so a shut shop says so at the
/// buy instead of after the farm that fed it.
function buyNamed(shop: number, map: string, name: string, qty = 1): void {
  bot.travel(map);
  const bought = bot.buyItemState(shop, name, qty) as { ok: boolean; status: string };
  if (!bought.ok) {
    stopRun("dauntless: buy " + name + " at shop " + shop + " in " + map + ": " + bought.status);
  }
}

// The cores are the loop's own stop, because the quest pays one a turn-in and
// the blade row wants twenty: a partly filled bag costs no extra round.
function cores(): void {
  if (heldOf(CORE) >= CORE_NEED) return;

  if (!bot.quest(CORE_QUEST).done()) {
    stopRun("dauntless: " + CORE_ROUTE);
  }

  farmQuestMaterial(CORE_QUEST, CORE, CORE_NEED, 0, [
    {
      monster: "Dark Tainted Mana",
      map: MANACRADLE,
      count: TEAR_NEED,
      item: TEAR,
      source: "temp",
      timeout: 900,
    },
    { monster: "Malgor", map: MANACRADLE, count: 1, item: SHARD, source: "temp", timeout: 900 },
    { monster: "The Mainyu", map: MANACRADLE, count: 1, item: SCALE, source: "temp", timeout: 900 },
  ]);

  if (heldOf(CORE) < CORE_NEED) {
    stopRun(
      "dauntless: elemental cores " +
        heldOf(CORE) +
        "/" +
        CORE_NEED +
        " after quest " +
        CORE_QUEST +
        " read full"
    );
  }
}

function blade(): void {
  if (heldOf(SHADOWFLAME_BLADE) > 0) return;

  // The blade row takes twenty Malgor insignias, so a run without them is told
  // before twenty cores are farmed for a row it cannot pay.
  if (heldOf(MALGOR_INSIGNIA) < MALGOR_BUY) {
    stopRun(
      "dauntless: the blade row wants Malgor Insignia x" +
        MALGOR_BUY +
        ", held " +
        heldOf(MALGOR_INSIGNIA) +
        " — " +
        INSIGNIA_ROUTE
    );
  }

  cores();

  // One fixed spawn in the grove, and the drop is a backpack item, so the farm
  // is named rather than counted by an id this tree does not carry.
  bot.farm({
    itemName: BLADE_DROP,
    qty: 1,
    monster: TITAN,
    map: GROVE,
    cell: TITAN_CELL,
    timeout: 1800,
  });

  buyNamed(BLADE_SHOP, BLADE_MAP, "Malgor's ShadowFlame Blade");
  if (heldOf(SHADOWFLAME_BLADE) < 1) {
    stopRun("dauntless: shop " + BLADE_SHOP + " in " + BLADE_MAP + " gave no shadowflame blade — " + MERGE_ROUTE);
  }
}

function pyromancer(): void {
  if (heldOf(PYROMANCER) > 0) return;

  if (heldOf(TYNDARIUS_INSIGNIA) < TYNDARIUS_BUY) {
    stopRun(
      "dauntless: the pyromancer row wants Avatar Tyndarius Insignia x" +
        TYNDARIUS_BUY +
        ", held " +
        heldOf(TYNDARIUS_INSIGNIA) +
        " — " +
        INSIGNIA_ROUTE
    );
  }

  if (heldOf(FAVOR) < FAVOR_NEED) {
    if (!bot.quest(TYNDARIUS_QUEST).done()) {
      stopRun("dauntless: " + TYNDARIUS_ROUTE);
    }

    farmQuestMaterial(FAVOR_QUEST, FAVOR, FAVOR_NEED, 0, [
      { monster: "*", map: FIRE_AVATAR, cell: "r4", count: 6, item: ONSLAUGHT, source: "temp" },
      { monster: "*", map: FIRE_AVATAR, cell: "r6", count: 6, item: ELEMENTAL, source: "temp" },
    ]);
  }

  buyNamed(PYROMANCER_SHOP, FIRE_AVATAR, "Infernal Flame Pyromancer");
  if (heldOf(PYROMANCER) < 1) {
    stopRun(
      "dauntless: shop " +
        PYROMANCER_SHOP +
        " in " +
        FIRE_AVATAR +
        " did not hand over the Infernal Flame Pyromancer"
    );
  }
}

if (bot.quest(QUEST).done()) {
  bot.notify("Dauntless is already unlocked");
} else {
  requireLevel("dauntless", LEVEL);
  requireRank("dauntless", "Evil", FACTION_RANK);
  requireRank("dauntless", "Blacksmithing", RANK);

  // The set is the one piece this bot cannot build, so it is read before the
  // farms that feed the rest.
  for (const piece of [
    { item: SHADOWLORD_HELM, name: "ShadowLord's Helm" },
    { item: SHADOWLORD_ARMOR, name: "Malgor the ShadowLord" },
  ]) {
    const ready = bot.ensureItemState(piece.item, 1) as { ok: boolean; item?: { qty: number } };
    if (ready.ok) continue;
    stopRun(
      "dauntless: " +
        piece.name +
        " is not in the bag (held " +
        (ready.item?.qty ?? 0) +
        ") — " +
        SET_ROUTE
    );
  }

  blade();
  pyromancer();

  // The hand-in's own two requirements, on top of the two rows the buys above
  // already paid.
  for (const insignia of [
    { item: MALGOR_INSIGNIA, name: "Malgor Insignia", need: MALGOR_INSIGNIA_NEED },
    { item: TYNDARIUS_INSIGNIA, name: "Avatar Tyndarius Insignia", need: TYNDARIUS_INSIGNIA_NEED },
  ]) {
    const ready = bot.ensureItemState(insignia.item, insignia.need) as {
      ok: boolean;
      item?: { qty: number };
    };
    if (ready.ok) continue;
    stopRun(
      "dauntless: need " +
        insignia.name +
        " x" +
        insignia.need +
        " for the hand-in, held " +
        (ready.item?.qty ?? 0) +
        " — " +
        INSIGNIA_ROUTE
    );
  }

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Dauntless: forge weapon enhancement unlocked");
}
