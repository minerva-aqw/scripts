/// name: Roentgenium of Nulgath
/// desc: Turn Void HighLord's Challenge (5660) in for Roentgenium of Nulgath: farms Essence of Nulgath, the daily Elders' Blood, the Black Knight Orb and the two shop items here, and stops naming the reagents that bots/farm/nation/reagents-no-pets.ts already fills.

const QUEST = 5660;
const ROENT = 35767;
const ROENT_NAME = "Roentgenium of Nulgath";
// One roent is one turn-in, and Elders' Blood is one per reset. Twenty covers
// both halves of the Ravenous path — ten for quest 9559 and ten for the maw —
// and the reagent fronts are topped up once partway: twenty turn-ins want
// Approval and Favor 6000 and Unidentified 13 by twenty, past what one
// reagents-no-pets run fills, so that run is done twice.
const WANT = 20;
// Reward rows of 5660, in the client's own order: 0 Unidentified 10,
// 1 Roentgenium of Nulgath, 2 Void Highlord Armor, 3 Helm of the Highlord,
// 4 Highlord's Void Wrap. A turn-in grants the row it names and nothing beside
// it, so the class pieces are their own pick and not this bot's business.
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
const GEM = "Gem of Nulgath";
const GEM_NEED = 20;
const TAINTED = "Tainted Gem";
const TAINTED_NEED = 100;
const EMBLEM = "Emblem of Nulgath";
const EMBLEM_NEED = 20;
const APPROVAL = "Nulgath's Approval";
const APPROVAL_NEED = 300;
const FAVOR = "Archfiend's Favor";
const FAVOR_NEED = 300;
const UNI13 = "Unidentified 13";
const UNI13_NEED = 1;

const REAGENT_ROUTE =
  "run bots/farm/nation/reagents-no-pets.ts (it fills Approval, Favor, Tainted Gem, Gem of Nulgath and Emblem of Nulgath) and bots/farm/nation/supplies-to-spin.ts for Unidentified 13 — this bot farms none of them, only the essence and the orb";

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function requireTurnIn(item: number | string, qty: number, name: string, route: string): void {
  const ready = bot.ensureItemState(item, qty) as { ok: boolean; item?: { qty: number } };
  if (ready.ok) return;
  stopRun(
    "roents: " +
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
// the day: the next roent is tomorrow's.
function eldersBlood(): void {
  if (heldOf(BLOOD) > 0) return;
  if (bot.quest(BLOOD_QUEST).dailyComplete()) {
    stopRun(
      "roents: Elders' Blood is one per reset and today's 802 is already claimed, so this run stops at " +
        heldOf(ROENT) +
        "/" +
        WANT +
        " — re-run after the daily"
    );
  }

  bot.questPlan(BLOOD_QUEST, {
    [String(SLAIN)]: [
      { farm: { item: SLAIN, monster: "*", map: ARCANGROVE, cell: BLOOD_CELL, source: "temp" } },
    ],
  });
  if (heldOf(BLOOD) < 1) {
    stopRun("roents: quest " + BLOOD_QUEST + " turned in without Elders' Blood");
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
  if (heldOf(ORB) < 1) stopRun("roents: quest " + ORB_QUEST + " turned in without a Black Knight Orb");
}

function buyOne(shop: number, map: string, item: number, name: string): void {
  if (heldOf(item) > 0) return;
  // A shop answers only in its own map.
  buyStock(shop, map, item, name, 1);
}

if (heldOf(ROENT) >= WANT) {
  bot.notify(ROENT_NAME + " x" + WANT + " already held");
} else {
  requireLevel("roents", LEVEL);

  while (!bot.ShouldExit && heldOf(ROENT) < WANT) {
    const before = heldOf(ROENT);

    eldersBlood();
    blackKnightOrb();
    bot.farm({
      item: ESSENCE,
      qty: ESSENCE_NEED,
      pickup: [ESSENCE],
      monster: ESSENCE_MONSTER,
      map: ESSENCE_MAP,
      cell: ESSENCE_CELL,
    });

    requireTurnIn(GEM, GEM_NEED, GEM, REAGENT_ROUTE);
    requireTurnIn(TAINTED, TAINTED_NEED, TAINTED, REAGENT_ROUTE);
    requireTurnIn(EMBLEM, EMBLEM_NEED, EMBLEM, REAGENT_ROUTE);
    requireTurnIn(APPROVAL, APPROVAL_NEED, APPROVAL, REAGENT_ROUTE);
    requireTurnIn(FAVOR, FAVOR_NEED, FAVOR, REAGENT_ROUTE);
    requireTurnIn(UNI13, UNI13_NEED, UNI13, REAGENT_ROUTE);

    buyOne(CHOCOLATE_SHOP, CHOCOLATE_MAP, CHOCOLATE, CHOCOLATE_NAME);
    buyOne(EMERALD_SHOP, EMERALD_MAP, EMERALD, EMERALD_NAME);

    bot.questPlan(QUEST, {}, { choice: ROENT_CHOICE });

    // The materials leave whether the reward lands or not, so a turn-in that
    // grows nothing is a wrong row and not a farm to keep running.
    if (heldOf(ROENT) <= before) {
      stopRun(
        "roents: " +
          QUEST +
          " turned in at " +
          heldOf(ROENT) +
          "/" +
          WANT +
          " without a " +
          ROENT_NAME +
          ", so reward row " +
          ROENT_CHOICE +
          " does not name it"
      );
    }
  }

  bot.notify(ROENT_NAME + ": " + heldOf(ROENT) + "/" + WANT + " held");
}
