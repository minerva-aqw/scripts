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

/// The pad a room's arrival uses. Skua's `PvPMove` never names one and the
/// server takes the cell's own default, so this is the name the client falls
/// back to (`World.moveToCell` sends whatever it is handed).
const BRAWL_PAD = "Spawn";

/// Which pad a room answers to, when it is not the default.
const BRAWL_PADS: Record<string, string> = {};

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

// A brawl cell has no walkable doorway: the cell change is a door clip whose
// `enter` runs `moveToCell(tCell, tPad)`, and in PvP it only fires when the
// avatar's shadow anchor lands inside the clip's rectangle (`AvatarMC.as:2730`).
// So the crossing is the client's walk onto the passage followed by the client's
// own cell move — the pair the server verifies. Nothing in a room gates the next
// one: the war is one straight line to the captain.
//
// Two things the map's own door list cannot be trusted for, both read from the
// client (`refs/aqw-game-swf/export/scripts`):
//
// - `moveToCellByIDa` is not called anywhere in the client; the id it takes is the
//   **destination cell's mcID** (`World.as:2947`), the number Skua passes as
//   `PvPMove(5, "Morale0C")`. A brawl map names its clips `__id11_`, and that 11 is
//   the movie's own name — asking `mtcid 11` is asking for a cell that does not
//   exist, which is why the avatar stood still through six tries.
// - `moveToCell` itself is not PvP-gated (`World.as:2880` sends `zm.moveToCell`),
//   so the cell request is the same one the clip fires — and it is what the door
//   op falls back to when its walk cannot reach the rectangle.
function brawlTryDoor(door: BrawlDoor): boolean {
  try {
    if (door.cell !== "") {
      bot.door(door.cell);
    } else {
      // No cell to name: the id form is the only one this passage offers.
      bot.door("", door.id);
    }
  } catch (error) {
    // A refusal is the next reason to ask, not the end of the crossing.
  }
  return brawlDoorsHere().cell.toLowerCase() === door.cell.toLowerCase();
}

function brawlTryCell(cell: string): boolean {
  const pad = BRAWL_PADS[cell] ?? BRAWL_PAD;
  try {
    bot.cell(cell, pad);
  } catch (error) {
    // The next strategy is the answer, not the error.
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

  // The door first: it walks onto the passage and then sends the cell move, which
  // is the pair the client itself uses when the player walks through.
  if (door && brawlTryDoor(door)) return;
  // Then the same cell move on its own — what the door op sends when its walk is
  // refused, which is the case here: the nav grid has no route to a passage that
  // sits across the room's gap.
  if (brawlTryCell(cell)) return;

  // A passage whose name the map does hide: walk up to it by hand and ask again
  // from a spot the grid does route to.
  if (door) {
    const offsets = [
      [0, 0],
      [-24, 0],
      [24, 0],
      [0, -24],
      [0, 24],
    ];
    for (const offset of offsets) {
      try {
        bot.walk(door.x + offset[0], door.y + offset[1]);
      } catch (error) {
        continue;
      }
      if (brawlTryDoor(door)) return;
    }
  }

  const seen = room.doors.map((candidate) => candidate.name + "->" + candidate.cell).join(", ");
  stopRun(
    "combat trophy: could not cross " +
      room.cell +
      " -> " +
      cell +
      (door
        ? " (passage " + door.name + " at " + Math.round(door.x) + "," + Math.round(door.y) + ")"
        : " (no passage names it; this cell has " + seen + ")") +
      ", still in " +
      brawlDoorsHere().cell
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
