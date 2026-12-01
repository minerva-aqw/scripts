/// name: Combat Trophy farm
/// desc: Bludrut Brawl — walk Skua's own room route, kill each room's fighter, then the captain.

const MAP = "bludrutbrawl-9999999";
const ENTRY = "Enter0";
const TROPHY = 4889;
const WANT = 500;

// Skua's `CoreFarms.BludrutBrawlBoss` route, by cell: four rooms of transit,
// then one fighter per room, then the captain. The door ids differ per room
// and per war, so only the cell names are pinned; the id comes from the cell's
// own door list.
//
// The `kill` on each hop is the war's own line-up: `MonMapID` 13, 14 and 15 are
// the three fighters, 16 the captain. The kill also opens the next door - the
// rooms are gated on it.
const ROUTE = [
  { cell: "Morale0C", kill: 0 },
  { cell: "Morale0B", kill: 0 },
  { cell: "Morale0A", kill: 0 },
  { cell: "Crosslower", kill: 0 },
  { cell: "Morale1A", kill: 13 },
  { cell: "Morale1B", kill: 14 },
  { cell: "Morale1C", kill: 15 },
  { cell: "Captain1", kill: 16 },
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
type Hop = { cell: string; kill: number };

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
// rooms before it, so a run that starts (or resumes) at the captain does not
// walk back through the brawl to begin again.
function ahead(): Hop[] {
  const here = doorsHere().cell.toLowerCase();
  const at = ROUTE.findIndex((hop) => hop.cell.toLowerCase() === here);
  return at < 0 ? ROUTE : ROUTE.slice(at);
}

function room(hops: Hop[]): void {
  for (const hop of hops) {
    crossTo(hop.cell);
    if (hop.kill > 0) {
      bot.kill({ id: hop.kill, monster: "*", count: 1, pickup: [TROPHY] });
    }
  }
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
    room(ahead());
    // The war pays the trophy on the floor; claim it before the room resets.
    bot.pickupNow(TROPHY);
    bot.notify("Combat Trophy: round " + rounds + " at " + held() + "/" + WANT);
  }
  bot.notify("Combat Trophy: " + held() + " held");
}
