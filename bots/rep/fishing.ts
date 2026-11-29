/// name: Fishing reputation
/// desc: Turn in Favor for Faith for dynamite, then cast at the fishing map until the Fishing faction reaches rank 10.

const TARGET = 10;
const MAP = "fishing";
const BAIT = "Fishing Dynamite";
const BAIT_ID = 9909;
// The cast names the tool, not the item: `Dynamite` is what spends a Fishing
// Dynamite, and the item's own name is a tool the server does not know.
const TOOL = "Dynamite";
// The reward is the bait: quest 1682 hands back 7 Fishing Bait and 2 Fishing
// Dynamite per turn-in, so a cast stock is ten turn-ins, not a drop farm.
const BAIT_QUEST = 1682;
const TICKET_ID = 9036; // Faith's Fi'shtick, the temp drop the quest wants
const SOURCE_MAP = "greenguardwest";
const TICKET_CELL = "West4";
const TICKET_MONSTER = "Slime";
// Bait to stock up to. A cast spends one, so this is also the longest stretch
// spent in the fishing map before the loop checks the rank again.
const TRIP = 20;
// Only top up below this. A trip that tops up at 19 spends a whole turn-in
// cycle to gain nothing.
const STOCK_BELOW = 5;
// Turn-ins per stock. A turn-in hands back two dynamite, so a full trip is ten
// of them; a couple spare cover the requirement that does not drop.
const TURN_INS = 12;
// Turn-ins in a row that pay nothing, before the trip is called a failure.
const DRY_TURN_INS = 3;
// Casts in a row that come back without a catch, before the run is called
// failed: the window or the bait is wrong, not the server.
const LOST_CASTS = 12;
// A rank this long in coming means the casts are landing but not counting.
const DRY_LIMIT = 400;

function fail(message: string): never {
  throw new Error(message);
}

function rankNow(): number {
  const faction = bot.rep("Fishing") as { found: boolean; rank: number };
  if (!faction.found) fail("no Fishing faction on this character");
  return faction.rank;
}

function baitHeld(): number {
  const stack = bot.itemState(BAIT_ID) as { qty?: number };
  return stack.qty || 0;
}

// One turn-in: accept, take the fi'shtick off the slimes, hand it back for the
// dynamite. `questPlan` fills the requirement by its own item id and turns the
// repeatable quest in, so a stock is a loop over this, not a farm of the bait.
function stockBait(): void {
  bot.travel(SOURCE_MAP);
  let dry = 0;
  for (let turn = 0; turn < TURN_INS && baitHeld() < TRIP; turn++) {
    const before = baitHeld();
    bot.questPlan(BAIT_QUEST, {
      [String(TICKET_ID)]: [
        {
          farm: {
            item: TICKET_ID,
            monster: TICKET_MONSTER,
            map: SOURCE_MAP,
            cell: TICKET_CELL,
            source: "temp",
          },
        },
      ],
    });
    // The reward is the only thing this trip is for. A full bag turns a quest
    // reward into a floor drop, so a turn-in that did not grow the stack gets
    // one claim before it counts as unpaid.
    if (baitHeld() <= before) {
      bot.pickupNow(BAIT_ID);
    }
    if (baitHeld() <= before) {
      dry += 1;
      if (dry >= DRY_TURN_INS) {
        fail(
          "fishing: " + dry + " turn-ins of quest " + BAIT_QUEST + " granted no " + BAIT +
            " (held " + baitHeld() + "), so the reward is not landing in the bag",
        );
      }
    } else {
      dry = 0;
    }
  }
}

let rank = rankNow();
while (rank < TARGET) {
  // Cast what is already held before turning in anything: nineteen dynamite is
  // nineteen casts, and restocking them costs ten fight cycles.
  if (baitHeld() < STOCK_BELOW) {
    stockBait();
  }
  if (baitHeld() < 1) {
    fail("fishing: no " + BAIT + " after " + TURN_INS + " turn-ins at " + SOURCE_MAP);
  }

  bot.travel(MAP);
  let dry = 0;
  let lost = 0;
  while (rank < TARGET) {
    // A cast spends an item, so the stock is read every time: a trip that
    // believes it has twenty casts and has ten spends the rest on nothing, and
    // the server answers those with no window at all.
    if (baitHeld() < 1) {
      break;
    }
    const before = rank;
    const cast = bot.fish({ bait: TOOL }) as { caught?: boolean; server?: boolean };
    rank = rankNow();

    if (cast && cast.caught === false) {
      // No `castWait` means the server did not take the cast at all — the tool
      // is gone — so that is a restock, not a lost catch.
      if (cast.server === false) {
        break;
      }
      lost += 1;
      if (lost >= LOST_CASTS) {
        fail(
          "fishing: " + lost + " casts back with no catch at " + MAP + ", rank " + rank +
            ", " + BAIT + " held " + baitHeld(),
        );
      }
    } else {
      lost = 0;
    }

    dry = rank > before ? 0 : dry + 1;
    if (dry > DRY_LIMIT) {
      fail("fishing: " + dry + " casts without a rank at " + MAP + ", rank " + rank);
    }
  }
}

bot.notify("Fishing reputation reached rank " + rank);
