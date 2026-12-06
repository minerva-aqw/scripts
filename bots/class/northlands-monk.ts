/// name: Northlands Monk
/// desc: The Frostvale class: one drop off the Frozensoul Queen in the seasonal frozensoul map, no quest and no rep.

const CLASS = 52413;
const MAP = "frozensoul";
const CELL = "r4";
const PAD = "Left";
const MONSTER = "Frozensoul Queen";

// A class can be banked, and a banked class is still owned.
function owns(id: number): boolean {
  const record = bot.itemState(id) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

if (owns(CLASS)) {
  bot.notify("Northlands Monk: already in the bag");
} else {
  // The Queen is a solo boss: no cells to clear, one instance, and the fight
  // names its own ceiling so one long kill is not read as a stuck mission.
  bot.farm({
    item: CLASS,
    qty: 1,
    monster: MONSTER,
    map: MAP,
    cell: CELL,
    pad: PAD,
    timeout: 1800,
    noProgressTimeout: 0,
  });
  if (!owns(CLASS)) {
    stopRun("Northlands Monk: " + MONSTER + " in " + MAP + " did not drop it — the map is seasonal and closed outside Frostvale");
  }
  bot.notify("Northlands Monk: the class is in the bag");
}
