/// name: Combat Trophy farm
/// desc: Bludrut Brawl — walk to the captain room, clear it, claim the trophy, leave and re-enter.

const MAP = "bludrutbrawl-9999999";
const ENTRY = "Enter0";
const TROPHY = 4889;
const WANT = 500;

// The war resets between rounds on a re-entry, not on its own: staying in the
// brawl after the victory leaves a dead room, and the next round has nothing to
// clear. Skua returns to Battleon between rounds for the same reason.
const LEAVE = "battleon";

// The war pays the trophy with an `addItems` frame a beat after "The battle has
// been decided!", not as a floor drop, so the claim waits on the bag count
// rather than on the clock. One read is one round trip (about 100 ms), and this
// budget is the window it is given.
const DROP_TRIES = 60;

// Skua's `CoreFarms.BludrutBrawlBoss` route, by cell. Only the names are
// pinned: the door ids differ per war, so each hop asks the cell's own door
// list, and the monsters are not named at all — a war numbers its spawns per
// room, so `MonMapID` numbers belong to the room they were read in.
const ROUTE = [
  "Morale0C",
  "Morale0B",
  "Morale0A",
  "Crosslower",
  "Morale1A",
  "Morale1B",
  "Morale1C",
  "Captain1",
];

type Door = {
  name: string;
  cell: string;
  pad: string;
  id: number;
  x: number;
  y: number;
};

type Doors = { ok: boolean; cell: string; doors: Door[] };
type Drop = { presence: string; source: string; qty: number };

function held(): number {
  return (bot.itemState(TROPHY) as { qty: number }).qty;
}

function doorsHere(): Doors {
  const room = bot.doors() as Doors;
  if (!room.ok) {
    stopRun("combat trophy: no passages readable in " + room.cell);
  }
  return room;
}

// A brawl cell has no walkable doorway: the cell change is a door clip the
// client crosses with the clip's own pair or by its id. Walking at the doorway
// does nothing, and in a brawl (PvP) the trigger is stricter still.
function crossTo(cell: string): void {
  const room = doorsHere();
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
  bot.door(door.cell, door.id);
}

// The part of the route still ahead. Standing in a room of the route skips the
// rooms before it, so a run that starts (or resumes) at the captain never
// walks back through the brawl.
function ahead(): string[] {
  const here = doorsHere().cell.toLowerCase();
  const at = ROUTE.findIndex((cell) => cell.toLowerCase() === here);
  return at < 0 ? ROUTE : ROUTE.slice(at);
}

// The victory's trophy is granted straight into the bag, so the wait is for the
// count to move past what the round started with. A war that pays a floor drop
// instead is still claimed, since that read is one call away.
function claim(was: number): void {
  for (let tries = 0; tries < DROP_TRIES; tries++) {
    if (held() > was) {
      return;
    }
    if ((bot.dropState(TROPHY) as Drop).source === "floor") {
      bot.pickupNow(TROPHY);
      return;
    }
  }
}

// Silent by request: the run's own trace carries the steps, and the trophy
// count is read from the bag rather than announced.
if (held() >= WANT) {
  // Already at the target.
} else {
  let rounds = 0;
  while (held() < WANT) {
    rounds += 1;
    if (rounds > 500) {
      stopRun("combat trophy: " + rounds + " brawl rounds and " + held() + "/" + WANT + " held");
    }
    bot.travel(MAP, ENTRY, "Spawn");
    for (const cell of ahead()) {
      crossTo(cell);
    }
    // The captain room is fought whole: the trophy is the war's reward for the
    // room, and which of its spawns carries it is the server's own numbering.
    const was = held();
    bot.clear({ pickup: [TROPHY] });
    claim(was);
    bot.travel(LEAVE);
  }
}
