/// name: Throne of Darkness - ShatterGlass Maze
/// desc: Scarletta's maze half: slot 211 rungs 1-16 in hedgemaze, the reflections, the goblins and the minotaur.

const SLOT = 211;
const MAP = "hedgemaze";
const LAST = 16;

// What one requirement wants and where it comes from. `item` is the requirement,
// `mapItem` is a floor click, `monster` a name and `id` a map-instance id (the
// reference's HuntMonsterMapID rooms, where the name alone picks the wrong
// instance). Requirements are temp counters, so the registered sweep is what
// hands the quest in.
type Leg = {
  item: number;
  monster?: string;
  id?: number;
  mapItem?: number;
  cell?: string;
  timeout?: number;
};
type Rung = { quest: number; rung: number; legs: Leg[] };

// Rungs in slot order, legs in requirement order (Story.PreLoad order in
// CoreToD.ShatterGlassMaze).
const RUNGS: Rung[] = [
  {
    quest: 5298,
    rung: 1,
    legs: [
      { item: 36136, mapItem: 4678 },
      { item: 36137, monster: "Knight's Reflection" },
    ],
  },
  {
    quest: 5299,
    rung: 2,
    legs: [
      { item: 36138, mapItem: 4679 },
      { item: 36139, monster: "Mirrored Shard" },
      { item: 36140, id: 48 },
      { item: 36141, id: 20 },
    ],
  },
  { quest: 5300, rung: 3, legs: [{ item: 36142, monster: "Knight's Reflection" }] },
  { quest: 5301, rung: 4, legs: [{ item: 36143, mapItem: 4680 }] },
  { quest: 5302, rung: 5, legs: [{ item: 36144, monster: "Hedge Goblin" }] },
  { quest: 5303, rung: 6, legs: [{ item: 36145, mapItem: 4681 }] },
  { quest: 5304, rung: 7, legs: [{ item: 36146, monster: "Mirrored Shard" }] },
  { quest: 5305, rung: 8, legs: [{ item: 36147, mapItem: 4682 }] },
  { quest: 5306, rung: 9, legs: [{ item: 36148, monster: "Minotaur Prime", timeout: 900 }] },
  { quest: 5307, rung: 10, legs: [{ item: 36149, mapItem: 4683 }] },
  { quest: 5308, rung: 11, legs: [{ item: 36150, mapItem: 4684 }] },
  { quest: 5309, rung: 12, legs: [{ item: 36151, mapItem: 4685 }] },
  // Every monster of the maze's own room, not a named one.
  { quest: 5310, rung: 13, legs: [{ item: 36152, monster: "*", cell: "r21" }] },
  { quest: 5311, rung: 14, legs: [{ item: 36153, mapItem: 4686 }] },
  { quest: 5312, rung: 15, legs: [{ item: 36154, monster: "Shattered Knight", timeout: 900 }] },
  { quest: 5313, rung: 16, legs: [{ item: 36155, monster: "Resurrected Minotaur", timeout: 900 }] },
];

// Click rounds or farms one leg may take before it is called stuck.
const ROUNDS = 25;

function behind(rung: number): boolean {
  return (bot.questValue(SLOT) as number) >= rung;
}

function requirement(quest: number, item: number): { have: number; need: number } {
  const info = bot.quest(quest).info() as {
    turnin?: Array<{ id?: number; need?: number; have?: number }>;
  };
  for (const entry of info.turnin || []) {
    if (entry.id === item) {
      const held = entry.have === undefined || entry.have < 0 ? 0 : entry.have;
      return { have: held, need: entry.need || 1 };
    }
  }
  return { have: 0, need: 1 };
}

function unsatisfied(quest: number): number {
  const info = bot.quest(quest).info() as {
    turnin?: Array<{ need?: number; have?: number }>;
  };
  let short = 0;
  for (const entry of info.turnin || []) {
    const held = entry.have === undefined || entry.have < 0 ? 0 : entry.have;
    if (held < (entry.need || 1)) short += 1;
  }
  return short;
}

/// One monster leg, with the room re-entered between attempts. `noProgressTimeout:
/// 0` was the wrong clock for this map: when the leg's monster is a single spawn
/// that died, the engine waits for a respawn that a fresh room would have given,
/// and with the no-progress clock off that wait has no end — the avatar stands in
/// an empty room for the whole fifteen-minute timeout, which is what "stuck, not
/// attacking" was. Each attempt now has a deadline of its own, and a leg that runs
/// out is retried from a re-entered room before it is called dead.
const LEG_TIMEOUT = 420;
const LEG_ATTEMPTS = 3;
const LEAVE = "battleon";

function legFarm(leg: Leg, need: number): void {
  let last = "";
  for (let attempt = 1; attempt <= LEG_ATTEMPTS; attempt++) {
    try {
      bot.farm({
        item: leg.item,
        qty: need,
        monster: leg.monster,
        id: leg.id,
        map: MAP,
        cell: leg.cell,
        source: "temp",
        timeout: leg.timeout ?? LEG_TIMEOUT,
      });
      return;
    } catch (error) {
      last = String(error);
      // A cell pin that is wrong is a farm that never fights: the room is asked
      // instead, which is the same farm with the pin dropped.
      if (leg.cell !== undefined) {
        try {
          bot.farm({
            item: leg.item,
            qty: need,
            monster: leg.monster,
            id: leg.id,
            map: MAP,
            source: "temp",
            timeout: leg.timeout ?? LEG_TIMEOUT,
          });
          return;
        } catch (second) {
          last = String(second);
        }
      }
      // A unique spawn belongs to the room it was read in: leave and come back
      // for a fresh one before the leg is called dead.
      bot.travel(LEAVE);
      bot.travel(MAP);
    }
  }
  stopRun(
    "shatterglass maze: " +
      (leg.monster === undefined ? "#" + leg.id : leg.monster) +
      " would not pay requirement " +
      leg.item +
      " in " +
      LEG_ATTEMPTS +
      " room entries — last answer: " +
      last
  );
}

function fill(rung: Rung): void {
  bot.travel(MAP);
  bot.quest(rung.quest).accept();
  for (const leg of rung.legs) {
    const want = requirement(rung.quest, leg.item);
    if (want.have >= want.need) continue;

    if (leg.mapItem !== undefined) {
      // A click fills whichever requirement its map item is bound to, so the
      // quest's own count is what decides when to stop clicking.
      // `clickMapItem` waits out the client's own one-second `getMapItem`
      // cooldown; a bare mapItem inside that window is swallowed, so a burst of
      // clicks landed one or two and the counter looked stuck.
      let rounds = 0;
      let last = requirement(rung.quest, leg.item);
      while (rounds < ROUNDS) {
        const now = requirement(rung.quest, leg.item);
        if (now.have >= now.need) break;
        if (leg.mapItem !== undefined) bot.clickMapItem(leg.mapItem);
        const after = requirement(rung.quest, leg.item);
        if (after.have === last.have && rounds >= 2) break;
        last = after;
        rounds += 1;
      }
    } else {
      // `qty` is the *absolute* target the farm counts to, not a gap: the engine
      // finishes the moment the counter reads at or past it.
      const gap = requirement(rung.quest, leg.item);
      legFarm(leg, gap.need);
    }

    const after = requirement(rung.quest, leg.item);
    if (after.have < after.need) {
      stopRun(
        "shatterglass maze: quest " +
          rung.quest +
          " still wants " +
          leg.item +
          " at " +
          after.have +
          "/" +
          after.need +
          (leg.mapItem !== undefined
            ? " from map item " + leg.mapItem
            : " from " + (leg.monster || "#" + leg.id))
      );
    }
  }
  if (unsatisfied(rung.quest) > 0) {
    stopRun("shatterglass maze: quest " + rung.quest + " is handed in with requirements still short");
  }

  bot.quest(rung.quest).turnIn(0);
}

if (behind(LAST)) {
  bot.notify("ShatterGlass Maze: already done (slot " + SLOT + " rung " + (bot.questValue(SLOT) as number) + ")");
} else {
  bot.notify("ShatterGlass Maze: from rung " + (bot.questValue(SLOT) as number) + " to " + LAST);
  for (const rung of RUNGS) {
    if (behind(rung.rung)) continue;
    fill(rung);
    if (!behind(rung.rung)) {
      stopRun("shatterglass maze: rung " + rung.rung + " (quest " + rung.quest + ") did not advance the slot");
    }
    bot.notify("ShatterGlass Maze: rung " + rung.rung + " done");
  }
  bot.notify("ShatterGlass Maze: done — run 03-tower-of-mirrors.ts next");
}
