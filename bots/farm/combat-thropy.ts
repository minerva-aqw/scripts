/// name: Combat Trophy farm
/// desc: Bludrut Brawl — cross the war rooms' own doors, then farm Combat Trophies.

const MAP = "bludrutbrawl-9999999";
const ENTRY = "Enter0";
const TROPHY = 4889;
const WANT = 500;

// The reference path from the entry cell to the war room crosses eight doors.
// The budget allows a couple of wrong turns before the run stops rather than
// walking the whole brawl.
const CROSS_CEILING = 10;

type Door = {
  name: string;
  cell: string;
  pad: string;
  id: number;
  x: number;
  y: number;
};

type Doors = { ok: boolean; cell: string; doors: Door[] };
type Census = { found: boolean; cell: string; count: number };

function held(): number {
  return (bot.itemState(TROPHY) as { qty: number }).qty;
}

function doorsHere(): Doors {
  return bot.doors() as Doors;
}

// The room's own census: `*` is the kill wildcard, so this is the cell holding
// the most monsters. It is read before every crossing, which is what stops the
// walk at the fight instead of at the crossing budget.
function beastCell(): string {
  const census = bot.locate("*") as Census;
  return census.found ? census.cell : "";
}

// A brawl cell has no walkable doorway. Each cell change is a door clip: the
// client crosses it with the clip's own cell+pad, or — where the clip carries
// an id — by asking the server for that id. A walk at the doorway does nothing
// unless the avatar's anchor lands inside the clip's rectangle, and in a brawl
// (PvP) that test is stricter still, so the crossing goes through the door
// instead of at it.
function cross(door: Door): void {
  bot.door(door.cell, door.id);
}

// The door that leads to the monsters, else one that leads somewhere this run
// has not been: a room with a door back the way we came must not turn the
// crossing into a loop.
function nextDoor(here: Doors, want: string, been: string[]): Door {
  const anywhere = here.doors.filter((door) => door.cell !== "");
  const straight = want === ""
    ? undefined
    : anywhere.filter((door) => door.cell.toLowerCase() === want.toLowerCase())[0];
  const fresh = anywhere.filter((door) => been.indexOf(door.cell.toLowerCase()) < 0);
  const pick = straight || fresh[0] || here.doors.filter((door) => door.id > 0)[0];
  if (!pick) {
    stopRun("combat trophy: " + here.cell + " has no passage out");
  }
  return pick;
}

if (held() >= WANT) {
  bot.notify("Combat Trophy: " + held() + " already held");
} else {
  bot.travel(MAP, ENTRY, "Spawn");
  const been = [ENTRY.toLowerCase()];
  let room = doorsHere();
  for (let crossed = 0; crossed < CROSS_CEILING; crossed++) {
    room = doorsHere();
    if (!room.ok) {
      stopRun("combat trophy: no passages readable in " + room.cell);
    }
    const want = beastCell();
    // Already where the monsters are: stop crossing and fight here.
    if (want !== "" && want.toLowerCase() === room.cell.toLowerCase()) {
      break;
    }
    const door = nextDoor(room, want, been);
    been.push(room.cell.toLowerCase());
    if (door.cell !== "") {
      been.push(door.cell.toLowerCase());
    }
    cross(door);
  }
  // Named in the log so a run that stops short of the war room says which cell
  // it stopped in: the crossing count is the one number to correct.
  room = doorsHere();
  bot.notify("Combat Trophy: farming " + room.cell + " at " + held() + "/" + WANT);
  bot.farm({
    item: TROPHY,
    monster: "*",
    map: MAP,
    cell: room.cell,
    qty: WANT,
    pickup: [TROPHY],
    notify: "Combat Trophy {held}/{qty}",
  });
  bot.notify("Combat Trophy: " + held() + " held");
}
