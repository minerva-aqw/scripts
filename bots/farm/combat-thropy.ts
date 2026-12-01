/// name: Combat Trophy farm
/// desc: Bludrut Brawl — walk to the captain room and clear it, round after round.

const MAP = "bludrutbrawl-9999999";
const ENTRY = "Enter0";
const TROPHY = 4889;
const WANT = 500;

// Skua's `CoreFarms.BludrutBrawlBoss` route, by cell. Only the names are
// pinned: the door ids differ per war, so each hop asks the cell's own door
// list, and the monsters are not named at all — a war numbers its spawns per
// room, so `MonMapID` 13/14/15/16 belong to the room they were read in.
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

if (held() >= WANT) {
  bot.notify("Combat Trophy: " + held() + " already held");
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
    bot.pickupNow(TROPHY);
    bot.notify("Combat Trophy: round " + rounds + " at " + held() + "/" + WANT);
  }
  bot.notify("Combat Trophy: " + held() + " held");
}
