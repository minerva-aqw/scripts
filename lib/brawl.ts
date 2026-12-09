// Bludrut Brawl: the Combat Trophy the brawl's captain room pays once a round.
//
// The war is not a farm map — it is a PvP instance with its own doors and its own
// spawn numbering — so the route lives here rather than in each bot that needs a
// trophy. Skua's `CoreFarms.BludrutBrawlBoss` is the reference: walk the morale
// cells to the captain, clear the room, leave, re-enter.
//
// `brawlTrophies(target)` loops rounds until the bag holds `target`; it is the
// one entry point. `brawlHeld()` is the read-only count, so a bot can decide
// whether it needs the brawl at all before paying for a round.

const BRAWL_MAP = "bludrutbrawl-9999999";
const BRAWL_ENTRY = "Enter0";
const BRAWL_TROPHY = 4889;
// The war resets between rounds on a re-entry, not on its own: staying in the
// brawl after the victory leaves a dead room, and the next round has nothing to
// clear. Skua returns to Battleon between rounds for the same reason.
const BRAWL_LEAVE = "battleon";
// The war pays the trophy with an `addItems` frame a beat after "The battle has
// been decided!", not as a floor drop, so the claim waits on the bag count
// rather than on the clock. One read is one round trip (about 100 ms), and this
// budget is the window it is given.
const BRAWL_DROP_TRIES = 60;
// A round cap, so a war that stops paying (a dead room, a war that will not
// reset) ends the run with a count instead of a silent loop.
const BRAWL_ROUNDS = 500;

// Skua's route, by cell. Only the names are pinned: the door ids differ per war,
// so each hop asks the cell's own door list, and the monsters are not named at
// all — a war numbers its spawns per room, so `MonMapID` numbers belong to the
// room they were read in.
const BRAWL_ROUTE = [
  "Morale0C",
  "Morale0B",
  "Morale0A",
  "Crosslower",
  "Morale1A",
  "Morale1B",
  "Morale1C",
  "Captain1",
];

type BrawlDoor = {
  name: string;
  cell: string;
  pad: string;
  id: number;
  x: number;
  y: number;
};

type BrawlDoors = { ok: boolean; cell: string; doors: BrawlDoor[] };
type BrawlDrop = { presence: string; source: string; qty: number };

/// `brawlHeld()`: Combat Trophies in the backpack, straight from the bag read.
function brawlHeld(): number {
  return (bot.itemState(BRAWL_TROPHY) as { qty: number }).qty;
}

function brawlDoorsHere(): BrawlDoors {
  const room = bot.doors() as BrawlDoors;
  if (!room.ok) {
    stopRun("combat trophy: no passages readable in " + room.cell);
  }
  return room;
}

// A brawl cell has no walkable doorway: the cell change is a door clip the
// client crosses with the clip's own pair or by its id. Walking at the doorway
// does nothing, and in a brawl (PvP) the trigger is stricter still.
//
// The last hop — the run into the boss room — is the one that refuses: the
// passage's centre sits across a gap the walker will not route over ("no way from
// (185, 347) to (487, 257) in bludrutbrawl|Morale1C"), and a door op that cannot
// stand on the rectangle cannot trigger it. So the hop escalates: clear the room
// first (a brawl passage belongs to the room it opens out of), then the passage
// itself, then the passage point walked to by hand, then its corners, and as a
// last resort the client's own cell request.
function brawlTryDoor(cell: string, id: number): boolean {
  try {
    bot.door(cell, id);
  } catch (error) {
    // A refusal is the next reason to ask, not the end of the crossing.
  }
  return brawlDoorsHere().cell.toLowerCase() === cell.toLowerCase();
}

function brawlCrossTo(cell: string): void {
  const room = brawlDoorsHere();
  if (room.cell.toLowerCase() === cell.toLowerCase()) {
    return;
  }
  const door = room.doors.filter(
    (candidate) => candidate.cell.toLowerCase() === cell.toLowerCase(),
  )[0];
  if (!door) {
    const seen = room.doors.map((candidate) => candidate.name + "->" + candidate.cell).join(", ");
    stopRun("combat trophy: " + room.cell + " has no passage to " + cell + " (it has " + seen + ")");
  }

  // Walk up to the passage by hand and ask again from there: the door op aims at
  // the rectangle's centre, and a centre the walker cannot reach is a step it
  // never takes. Offsets cover a centre behind a prop.
  const offsets = [
    [0, 0],
    [-24, 0],
    [24, 0],
    [0, -24],
    [0, 24],
  ];

  // Two rounds. A brawl passage belongs to the room it opens out of, and the war
  // refills the room after a wave dies — a door that refused the first wave can
  // open behind the second.
  for (let round = 0; round < 2; round++) {
    try {
      bot.clear();
    } catch (error) {
      // An empty room clears in no time and is not a reason to stop.
    }
    if (brawlTryDoor(door.cell, door.id)) return;

    for (const offset of offsets) {
      try {
        bot.walk(door.x + offset[0], door.y + offset[1]);
      } catch (error) {
        continue;
      }
      if (brawlTryDoor(door.cell, door.id)) return;
    }
  }

  // Last resort: the client's own cell request, the same one a `/jointo` takes.
  try {
    bot.cell(door.cell, door.pad);
  } catch (error) {
    // Fall through to the report below.
  }
  if (brawlDoorsHere().cell.toLowerCase() === cell.toLowerCase()) return;

  stopRun(
    "combat trophy: could not cross " +
      room.cell +
      " -> " +
      cell +
      " (passage " +
      door.name +
      " at " +
      Math.round(door.x) +
      "," +
      Math.round(door.y) +
      ", still in " +
      brawlDoorsHere().cell +
      ")"
  );
}

// The part of the route still ahead. Standing in a room of the route skips the
// rooms before it, so a run that starts (or resumes) at the captain never
// walks back through the brawl.
function brawlAhead(): string[] {
  const here = brawlDoorsHere().cell.toLowerCase();
  const at = BRAWL_ROUTE.findIndex((cell) => cell.toLowerCase() === here);
  return at < 0 ? BRAWL_ROUTE : BRAWL_ROUTE.slice(at);
}

// The victory's trophy is granted straight into the bag, so the wait is for the
// count to move past what the round started with. A war that pays a floor drop
// instead is still claimed, since that read is one call away.
function brawlClaim(was: number): void {
  for (let tries = 0; tries < BRAWL_DROP_TRIES; tries++) {
    if (brawlHeld() > was) {
      return;
    }
    if ((bot.dropState(BRAWL_TROPHY) as BrawlDrop).source === "floor") {
      bot.pickupNow(BRAWL_TROPHY);
      return;
    }
  }
}

/// `brawlTrophies(target)`: fight brawl rounds until the bag holds `target`
/// Combat Trophies. Stops where it stands when `bot.ShouldExit` is set.
function brawlTrophies(target: number): void {
  let rounds = 0;
  while (!bot.ShouldExit && brawlHeld() < target) {
    rounds += 1;
    if (rounds > BRAWL_ROUNDS) {
      stopRun("combat trophy: " + rounds + " brawl rounds and " + brawlHeld() + "/" + target + " held");
    }
    bot.travel(BRAWL_MAP, BRAWL_ENTRY, "Spawn");
    for (const cell of brawlAhead()) {
      brawlCrossTo(cell);
    }
    // The captain room is fought whole: the trophy is the war's reward for the
    // room, and which of its spawns carries it is the server's own numbering.
    const was = brawlHeld();
    bot.clear({ pickup: [BRAWL_TROPHY] });
    brawlClaim(was);
    bot.travel(BRAWL_LEAVE);
  }
}
