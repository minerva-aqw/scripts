/// name: Acheron
/// desc: Unlock the Acheron Forge weapon enhancement: twenty Dark Potions off the Dark Box quest and The Mortal Coil off Nulgath, into quest 8820.

const QUEST = 8820;
const LEVEL = 80;
const RANK = 8;
const FACTION_RANK = 10;

// The one row this bot cannot farm: shop 1380 sells it only with the Dark Box
// and Dark Key mini-saga done, and both of those are chains of their own.
const POWER = 38834;
const POWER_NAME = "The Power of Darkness";
const POWER_SHOP = 1380;
const DARK_BOX = 38566;
const DARK_KEY = 38567;
const POWER_ROUTE =
  "shop " +
  POWER_SHOP +
  " wants Dark Box " +
  DARK_BOX +
  " and Dark Key " +
  DARK_KEY +
  ", which wants the Dark Box " +
  DARK_BOX +
  " and the Dark Key " +
  DARK_KEY +
  " in the bag; the pair comes out of the monthly treasure chest and the Ebony Chest chain, and the shop row also stays shut until Void Lodestone is bought at the doomwood shop 1381 and Tyndarius' InnerShadows chain is done";

// The Dark Box 5710 is repeatable and its reward list is seventeen rows wide.
// Counting the client's own order: 0 Heavy Bag of Gold through 13 Sinister
// Black Knight Shroud, 14 "???", 15 Class Boost, 16 Dark Potion.
const POTION = 38575;
const POTION_NEED = 20;
const POTION_QUEST = 5710;
const POTION_CHOICE = 16;
const GEM = 38571;
const DARK_ELEMENTAL = "Dark Elemental";
const PAY_MAP = "darkfortress";
const PAY_MAP_MEMBER = "ruins";

const COIL = 72101;
const NULGATH = "Nulgath";
const TERCESS = "tercessuinotlim";

// The reference fights Nulgath on a Dodge class and names the type, not a
// class, so there is no name to port: set one here or fight on what is worn.
const DODGE_CLASS = "";

const member = (bot.me() as { upgraded: boolean }).upgraded === true;

function heldOf(item: number | string): number {
  return (bot.itemState(item) as { qty?: number }).qty || 0;
}

function ownClass(name: string): boolean {
  const record = bot.itemState(name) as { presence: string; banked: string };
  return record.presence === "present" || record.banked === "present";
}

// Eighteen rows, one of them the potion: a turn-in that grows nothing is a
// wrong row and not a farm to keep running, because the Dark Gem is spent
// either way.
function darkPotions(): void {
  if (heldOf(POTION) >= POTION_NEED) return;

  const map = member ? PAY_MAP_MEMBER : PAY_MAP;
  let have = heldOf(POTION);
  while (!bot.ShouldExit && have < POTION_NEED) {
    bot.questPlan(
      POTION_QUEST,
      {
        [String(GEM)]: [
          {
            farm: {
              item: GEM,
              monster: DARK_ELEMENTAL,
              map: map,
              source: "temp",
            },
          },
        ],
      },
      { choice: POTION_CHOICE }
    );

    const after = heldOf(POTION);
    if (after <= have) {
      stopRun(
        "acheron: quest " +
          POTION_QUEST +
          " turned in at " +
          after +
          "/" +
          POTION_NEED +
          " potions — reward row " +
          POTION_CHOICE +
          " may not be the Dark Potion, so the eighteen rows want re-reading"
      );
    }
    have = after;
  }
}

if (bot.quest(QUEST).done()) {
  bot.notify("Acheron is already unlocked");
} else {
  requireLevel("acheron", LEVEL);
  requireRank("acheron", "Evil", FACTION_RANK);
  requireRank("acheron", "Blacksmithing", RANK);

  // Read before anything is farmed: a missing box stales the run at its first
  // tick instead of after twenty potions and a Nulgath kill.
  if (heldOf(POWER) < 1) {
    const ready = bot.ensureItemState(POWER, 1) as { ok: boolean };
    if (!ready.ok) {
      if (heldOf(DARK_BOX) < 1 || heldOf(DARK_KEY) < 1) {
        stopRun(
          "acheron: " +
            POWER_NAME +
            " is not in the bag and neither Dark Box nor Dark Key is held (box " +
            heldOf(DARK_BOX) +
            ", key " +
            heldOf(DARK_KEY) +
            ") — " +
            POWER_ROUTE
        );
      }
      bot.travel(TERCESS);
      buyStock(POWER_SHOP, TERCESS, POWER, POWER_NAME, 1);
      if (heldOf(POWER) < 1) stopRun("acheron: shop " + POWER_SHOP + " did not hand over " + POWER_NAME);
    }
  }

  darkPotions();

  if (DODGE_CLASS !== "" && ownClass(DODGE_CLASS)) {
    const put = bot.equip(DODGE_CLASS) as { ok: boolean; status: string };
    if (!put.ok && put.status !== "already") {
      bot.notify("acheron: " + DODGE_CLASS + " did not go on (" + put.status + "), fighting on what is worn");
    }
  }

  if (heldOf(COIL) < 1) {
    bot.farm({
      item: COIL,
      qty: 1,
      pickup: [COIL],
      monster: NULGATH,
      map: TERCESS,
      timeout: 1800,
    });
  }

  // The quest's reward list is empty, so there is no row to choose.
  bot.questPlan(QUEST, {});
  bot.notify("Acheron: forge weapon enhancement unlocked");
}
