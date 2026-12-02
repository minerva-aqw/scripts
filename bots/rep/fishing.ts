/// name: Fishing reputation
/// desc: Turn in Favor for Faith for dynamite, then cast at the fishing map until the Fishing faction reaches rank 10.

const TARGET_RANK = 10;
const FISHING_MAP = "fishing";
const CAST_TOOL = "Dynamite";
const BAIT_ITEM_ID = 9909;
const BAIT_QUEST_ID = 1682;
const TICKET_ITEM_ID = 9036;
const TICKET_MAP = "greenguardwest";
const TICKET_CELL = "West4";
const TICKET_MONSTER = "Slime";
const BAIT_PER_TRIP = 20;
const RESTOCK_BELOW = 5;
const TURN_INS_PER_STOCK = 12;
const DRY_TURN_IN_LIMIT = 3;
const LOST_CAST_LIMIT = 12;
const DRY_CAST_LIMIT = 400;

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function readFishingRank(): number {
  const faction = bot.rep("Fishing") as { found: boolean; rank: number };
  return faction.found ? faction.rank : 0;
}

function readHeldBait(): number {
  const stack = bot.itemState(BAIT_ITEM_ID) as { qty?: number };
  return stack.qty || 0;
}

function castBait(): { caught?: boolean; server?: boolean } {
  // The frame names the tool, not the item: `Dynamite` spends a Fishing
  // Dynamite, and the item's own name is a tool the server does not answer.
  return bot.fish({ bait: CAST_TOOL }) as { caught?: boolean; server?: boolean };
}

// A turn-in pays two dynamite, so a stock is a loop of plans over the temp
// requirement, not a farm of the bait.
function stockBait(): void {
  bot.travel(TICKET_MAP);
  let dryTurnIns = 0;
  for (let turn = 0; turn < TURN_INS_PER_STOCK && readHeldBait() < BAIT_PER_TRIP; turn++) {
    const heldBefore = readHeldBait();
    bot.questPlan(BAIT_QUEST_ID, {
      [String(TICKET_ITEM_ID)]: [
        {
          farm: {
            item: TICKET_ITEM_ID,
            monster: TICKET_MONSTER,
            map: TICKET_MAP,
            cell: TICKET_CELL,
            source: "temp",
          },
        },
      ],
    });
    // A reward the backpack cannot hold lands on the floor instead.
    if (readHeldBait() <= heldBefore) {
      bot.pickupNow(BAIT_ITEM_ID);
    }
    dryTurnIns = readHeldBait() <= heldBefore ? dryTurnIns + 1 : 0;
    if (dryTurnIns >= DRY_TURN_IN_LIMIT) {
      throw new Error(
        `fishing: ${dryTurnIns} turn-ins of quest ${BAIT_QUEST_ID} paid no bait, ${readHeldBait()} held`,
      );
    }
  }
}

function runCasts(): number {
  bot.travel(FISHING_MAP);
  let dryCasts = 0;
  let lostCasts = 0;
  while (readHeldBait() > 0) {
    const rankBefore = readFishingRank();
    const cast = castBait();
    const rank = readFishingRank();
    if (cast.caught === false) {
      // No cast window at all: the server did not take the cast.
      if (cast.server === false) {
        break;
      }
      lostCasts += 1;
      if (lostCasts >= LOST_CAST_LIMIT) {
        throw new Error(
          `fishing: ${lostCasts} casts back with no catch at ${FISHING_MAP}, rank ${rank}, ${readHeldBait()} bait`,
        );
      }
    } else {
      lostCasts = 0;
    }
    dryCasts = rank > rankBefore ? 0 : dryCasts + 1;
    if (dryCasts > DRY_CAST_LIMIT) {
      throw new Error(`fishing: ${dryCasts} casts without a rank at ${FISHING_MAP}, rank ${rank}`);
    }
    if (rank >= TARGET_RANK) {
      return rank;
    }
  }
  return readFishingRank();
}

let rank = readFishingRank();
while (rank < TARGET_RANK) {
  if (readHeldBait() < RESTOCK_BELOW) {
    stockBait();
  }
  if (readHeldBait() < 1) {
    throw new Error(`fishing: no bait after ${TURN_INS_PER_STOCK} turn-ins at ${TICKET_MAP}`);
  }
  rank = runCasts();
}

bot.notify("Fishing reputation reached rank " + rank);
