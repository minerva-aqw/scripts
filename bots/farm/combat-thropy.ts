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

// A trophy paid on the victory lands on the floor a moment after the room
// clears, not during the fight. Reads are all this can do: there is no call
// that waits for a floor drop, so the wait is a bounded number of reads.
const DROP_TRIES = 40;

// The beat between the victory and the leave back to Battleon.
const LEAVE_PAUSE_MS = 2000;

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

// The trophy is a floor drop of the victory: claim it once it is there.
function claim(): void {
  for (let tries = 0; tries < DROP_TRIES; tries++) {
    const drop = bot.dropState(TROPHY) as Drop;
    if (drop.source === "inventory") {
      return;
    }
    if (drop.source === "floor") {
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
    bot.clear({ pickup: [TROPHY] });
    claim();
    // The victory and its trophy land a beat after the room empties, so the
    // leave waits: a travel sent in the same breath walks away from both.
    park({ op: "wait", ms: LEAVE_PAUSE_MS });
    bot.travel(LEAVE);
  }
}
