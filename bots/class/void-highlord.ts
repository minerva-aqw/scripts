/// name: Void Highlord
/// desc: Unlock the Void Highlord class: fifteen Void HighLord's Challenge (5660) turn-ins for Roentgenium of Nulgath, the Void Crystal A/B merges at shop 1355 in tercessuinotlim, and the class itself. Elders' Blood is one per reset so this is a seventeen-reset run; the reagent fronts are preconditions and each stop names the bot that fills them.

const QUEST = 5660;
const ROENT = 35767;
const ROENT_NAME = "Roentgenium of Nulgath";
// One roent is one turn-in, and Elders' Blood is one per reset. Fifteen for
// the class, plus two more held to open the Void Crystal B merge.
const ROENT_WANT = 15;
// Reward rows of 5660, in the client's own order: 0 Unidentified 10,
// 1 Roentgenium of Nulgath, then the three armor pieces. A turn-in grants the
// row it names and nothing beside it, so the class pieces are never this bot.
const ROENT_CHOICE = 1;

const LEVEL = 80;

const ESSENCE = 5356;
const ESSENCE_NEED = 50;
const ESSENCE_MAP = "tercessuinotlim";
const ESSENCE_MONSTER = "Dark Makai";
const ESSENCE_CELL = "m2";

const BLOOD = 5586;
const BLOOD_QUEST = 802;
const SLAIN = 5574;
const ARCANGROVE = "arcangrove";
const BLOOD_CELL = "LeftBack";

const ORB = 1576;
const ORB_QUEST = 318;
const ORB_LEGS: Array<{ item: number; monster: string; map: string }> = [
  { item: 1577, monster: "Gell Oh No", map: "well" },
  { item: 1578, monster: "Greenguard Dragon", map: "greendragon" },
  { item: 1579, monster: "Deathgazer", map: "deathgazer" },
  { item: 1580, monster: "GreenGuard Basilisk", map: "trunk" },
];

const CHOCOLATE = 38316;
const CHOCOLATE_NAME = "Nulgath Shaped Chocolate";
const CHOCOLATE_SHOP = 44;
const CHOCOLATE_MAP = "citadel";
const EMERALD = 40660;
const EMERALD_NAME = "Aelita's Emerald";
const EMERALD_SHOP = 16;
const EMERALD_MAP = "yulgar";

// The rest of a turn-in is reagent work this tree already has bots for, so it
// is read as a precondition and the stop names the front that fills it.
const GEM = 6136;
const GEM_NEED = 20;
const TAINTED = 4769;
const TAINTED_NEED = 100;
const EMBLEM = 33267;
const EMBLEM_NEED = 20;
const APPROVAL = 13205;
const APPROVAL_NEED = 300;
const FAVOR = 13032;
const FAVOR_NEED = 300;
const UNI13 = 4762;
const UNI13_NEED = 1;

const REAGENT_ROUTE = "run bots/farm/nation/reagents-no-pets.ts (it fills Approval, Favor, Tainted Gem, Gem of Nulgath, Emblem of Nulgath, Dark Crystal Shard and Unidentified 13)";

// No front farms Unidentified 10, so the 7818 chain lives here: the pick and
// the spade open the quest, then each turn-in is one Slugbutter advice, two
// Tunneler techniques and three Construct secrets. Tower floor 10 sits behind
// story slot 159, so the slot is opened before the chain can travel there.
const UNI10 = 4723;
const UNI10_NEED = 200;
const UNI10_QUEST = 7818;
// Reward rows of 7818, in the quest-data order: 0 Blood Gem, 1 Receipt,
// 2 Unidentified 10. The per-turn-in check below stops loudly on a wrong row.
const UNI10_CHOICE = 2;
const PICK = 16048;
const SPADE = 29575;
const ESCHERION = "escherion";
const BOSS_CELL = "Boss";
const TOWER_SLOT = 159;

const CRYSTAL_A = "Void Crystal A";
const CRYSTAL_B = "Void Crystal B";
const CLASS_NAME = "Void Highlord";
const CLASS_SHOP = 1355;
const CLASS_MAP = "tercessuinotlim";

const DCS = "Dark Crystal Shard";
const TOTEM = "Totem of Nulgath";
const DIAMOND = "Diamond of Nulgath";
const BLOODGEM = 22332;

const SUPPLIES_ROUTE = "run bots/farm/nation/supplies-to-spin.ts (it fills Diamond of Nulgath, Gem of Nulgath, Tainted Gem and Dark Crystal Shard)";
const TOTEM_ROUTE = "run bots/farm/nation/totems.ts until 15 Totems of Nulgath are held";
const BLOODGEM_ROUTE = "run bots/farm/nation/bloody-chaos.ts until 30 Blood Gems of the Archfiend are held";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function ownedClass(): boolean {
  if ((bot.me() as { class: string }).class === CLASS_NAME) return true;
  return (bot.itemState(CLASS_NAME) as { presence: string }).presence === "present";
}

function requireTurnIn(item: number | string, qty: number, name: string, route: string): void {
  const ready = bot.ensureItemState(item, qty) as { ok: boolean; item?: { qty: number } };
  if (ready.ok) return;
  stopRun(
    "void highlord: " +
      name +
      " x" +
      qty +
      " is not in the bag (held " +
      (ready.item?.qty ?? 0) +
      ") — " +
      route
  );
}

// One Elders' Blood a reset, so the loop ends the run rather than waiting out
// the day: the next blood is tomorrow's.
function eldersBlood(want: number): void {
  if (heldOf(BLOOD) >= want) return;
  if (bot.quest(BLOOD_QUEST).dailyComplete()) {
    stopRun(
      "void highlord: Elders' Blood is one per reset and today's 802 is already claimed, holding " +
        heldOf(BLOOD) +
        "/" +
        want +
        " — re-run after the daily"
    );
  }

  bot.questPlan(BLOOD_QUEST, {
    [String(SLAIN)]: [
      { farm: { item: SLAIN, monster: "*", map: ARCANGROVE, cell: BLOOD_CELL, source: "temp" } },
    ],
  });
  if (heldOf(BLOOD) < 1) {
    stopRun("void highlord: quest " + BLOOD_QUEST + " turned in without Elders' Blood");
  }
}

function blackKnightOrb(): void {
  if (heldOf(ORB) > 0) return;

  const piece: Record<string, Array<{ farm: Record<string, unknown> }>> = {};
  for (const leg of ORB_LEGS) {
    piece[String(leg.item)] = [
      { farm: { item: leg.item, monster: leg.monster, map: leg.map, source: "temp" } },
    ];
  }

  bot.questPlan(ORB_QUEST, piece);
  if (heldOf(ORB) < 1) stopRun("void highlord: quest " + ORB_QUEST + " turned in without a Black Knight Orb");
}

function buyOne(shop: number, map: string, item: number, name: string): void {
  if (heldOf(item) > 0) return;
  // A shop answers only in its own map.
  buyStock(shop, map, item, name, 1);
}

/// One merge row by name: the crystals have no quest-data id, so the row is
/// bought the way the client names it and read back from the bag.
function mergeRow(shop: number, map: string, name: string): void {
  if (heldOf(name) > 0) return;
  bot.travel(map);
  const bought = bot.buyItemState(shop, name, 1) as { ok: boolean; status: string };
  if (!bought.ok) {
    throw new Error("buy " + name + " at shop " + shop + " in " + map + ": " + bought.status);
  }
  if (heldOf(name) < 1) {
    throw new Error("void highlord: shop " + shop + " took the " + name + " materials without granting it");
  }
}

function uni10(): void {
  if (heldOf(UNI10) >= UNI10_NEED) return;

  if (heldOf(PICK) < 1) {
    bot.farm({
      item: PICK,
      // The room is not the target: a wildcard locks onto Escherion, who is
      // immune while the Staff of Inversion stands. A blocker is aimed at first
      // and never counts, which is the staff-then-Escherion pair the fight wants.
      monster: "Escherion",
      blockers: "Staff of Inversion",
      map: ESCHERION,
      cell: BOSS_CELL,
      pickup: [PICK],
    });
  }
  if (heldOf(SPADE) < 1) {
    bot.farm({
      item: SPADE,
      monster: "Gravedigger",
      map: "legioncrypt",
      cell: "r1",
      pad: "Top",
      pickup: [SPADE],
    });
  }
  openQuestSlot("void highlord", TOWER_SLOT, 10);

  while (!bot.ShouldExit && heldOf(UNI10) < UNI10_NEED) {
    const before = heldOf(UNI10);
    // Skua hunts these three with its temp default; a grant that lands in the
    // bag instead fails naming the wrong source.
    bot.questPlan(
      UNI10_QUEST,
      {
        "57877": [{ farm: { item: 57877, monster: "Slugbutter", map: "towerofdoom10", source: "temp" } }],
        "57878": [{ farm: { item: 57878, monster: "Chaos Tunneler", map: "crownsreach", source: "temp" } }],
        "57879": [
          { farm: { item: 57879, monster: "Crystal Mana Construct", map: "downward", source: "temp" } },
        ],
      },
      { choice: UNI10_CHOICE }
    );
    if (heldOf(UNI10) <= before) {
      stopRun(
        "void highlord: quest " +
          UNI10_QUEST +
          " turned in at " +
          heldOf(UNI10) +
          "/" +
          UNI10_NEED +
          " Unidentified 10, so reward row " +
          UNI10_CHOICE +
          " does not name it"
      );
    }
  }
}

if (ownedClass()) {
  bot.notify("Void Highlord already owned");
} else {
  requireLevel("void highlord", LEVEL);

  while (!bot.ShouldExit && heldOf(ROENT) < ROENT_WANT) {
    const before = heldOf(ROENT);

    eldersBlood(1);
    blackKnightOrb();
    bot.farm({
      item: ESSENCE,
      qty: ESSENCE_NEED,
      pickup: [ESSENCE],
      monster: ESSENCE_MONSTER,
      map: ESSENCE_MAP,
      cell: ESSENCE_CELL,
    });

    requireTurnIn(GEM, GEM_NEED, "Gem of Nulgath", REAGENT_ROUTE);
    requireTurnIn(TAINTED, TAINTED_NEED, "Tainted Gem", REAGENT_ROUTE);
    requireTurnIn(EMBLEM, EMBLEM_NEED, "Emblem of Nulgath", REAGENT_ROUTE);
    requireTurnIn(APPROVAL, APPROVAL_NEED, "Nulgath's Approval", REAGENT_ROUTE);
    requireTurnIn(FAVOR, FAVOR_NEED, "Archfiend's Favor", REAGENT_ROUTE);
    requireTurnIn(UNI13, UNI13_NEED, "Unidentified 13", REAGENT_ROUTE);

    buyOne(CHOCOLATE_SHOP, CHOCOLATE_MAP, CHOCOLATE, CHOCOLATE_NAME);
    buyOne(EMERALD_SHOP, EMERALD_MAP, EMERALD, EMERALD_NAME);

    bot.questPlan(QUEST, {}, { choice: ROENT_CHOICE });

    // The materials leave whether the reward lands or not, so a turn-in that
    // grows nothing is a wrong row and not a farm to keep running.
    if (heldOf(ROENT) <= before) {
      stopRun(
        "void highlord: " +
          QUEST +
          " turned in at " +
          heldOf(ROENT) +
          "/" +
          ROENT_WANT +
          " without a " +
          ROENT_NAME +
          ", so reward row " +
          ROENT_CHOICE +
          " does not name it"
      );
    }
  }

  bot.notify("Void Highlord: " + heldOf(ROENT) + "/" + ROENT_WANT + " " + ROENT_NAME);

  uni10();
  requireTurnIn(TAINTED, 200, "Tainted Gem", REAGENT_ROUTE);
  requireTurnIn(DCS, 200, "Dark Crystal Shard", REAGENT_ROUTE);
  requireTurnIn(GEM, 150, "Gem of Nulgath", SUPPLIES_ROUTE);
  mergeRow(CLASS_SHOP, CLASS_MAP, CRYSTAL_A);
  bot.notify("Void Highlord: Void Crystal A held");

  requireTurnIn(TOTEM, 15, "Totem of Nulgath", TOTEM_ROUTE);
  requireTurnIn(DIAMOND, 200, "Diamond of Nulgath", SUPPLIES_ROUTE);
  requireTurnIn(BLOODGEM, 30, "Blood Gem of the Archfiend", BLOODGEM_ROUTE);
  while (!bot.ShouldExit && heldOf(BLOOD) < 2) eldersBlood(2);
  mergeRow(CLASS_SHOP, CLASS_MAP, CRYSTAL_B);
  bot.notify("Void Highlord: Void Crystal B held");

  mergeRow(CLASS_SHOP, CLASS_MAP, CLASS_NAME);
  bot.notify("Void Highlord unlocked");
}
