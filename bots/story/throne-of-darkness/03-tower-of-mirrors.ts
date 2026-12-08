/// name: Throne of Darkness - Tower of Mirrors
/// desc: Scarletta's tower half: slot 211 rungs 17-35 in towerofmirrors, the mirrors, the runway and the Groglurk that drops the Blood Sorceress.

const SLOT = 211;
const MAP = "towerofmirrors";
const FIRST = 17;
const LAST = 35;

// `item` is the requirement, `mapItem` a floor click, `monster` a name, `id` a
// map-instance id (the reference's HuntMonsterMapID bosses: 36, 40, 45, 49, 52
// and 32 are not reachable by name alone).
type Leg = {
  item: number;
  monster?: string;
  id?: number;
  mapItem?: number;
  cell?: string;
  timeout?: number;
};
type Rung = { quest: number; rung: number; legs: Leg[] };

// Rungs in slot order, legs in requirement order (CoreToD.TowerofMirrors).
const RUNGS: Rung[] = [
  {
    quest: 5314,
    rung: 17,
    legs: [
      { item: 36193, monster: "Glassgoyle" },
      { item: 36194, monster: "Glass Serpent" },
    ],
  },
  {
    quest: 5315,
    rung: 18,
    legs: [
      { item: 36195, monster: "Silver Elemental" },
      { item: 36196, mapItem: 4691 },
      { item: 36197, mapItem: 4692 },
    ],
  },
  {
    quest: 5316,
    rung: 19,
    legs: [
      { item: 36198, monster: "Phans" },
      { item: 36199, monster: "Phans" },
    ],
  },
  { quest: 5317, rung: 20, legs: [{ item: 36200, id: 36, timeout: 1800 }] },
  {
    quest: 5318,
    rung: 21,
    legs: [
      { item: 36201, monster: "Silver Elemental" },
      { item: 36202, mapItem: 4687 },
      { item: 36203, mapItem: 4693 },
    ],
  },
  {
    quest: 5319,
    rung: 22,
    legs: [
      { item: 36204, monster: "Runway Wraith" },
      { item: 36205, monster: "Runway Wraith" },
      { item: 36206, monster: "Runway Wraith" },
      { item: 36207, monster: "Runway Wraith" },
    ],
  },
  { quest: 5320, rung: 23, legs: [{ item: 36208, id: 40, timeout: 1800 }] },
  {
    quest: 5321,
    rung: 24,
    legs: [
      { item: 36209, monster: "Silver Elemental" },
      { item: 36210, mapItem: 4688 },
      { item: 36211, mapItem: 4694 },
    ],
  },
  {
    quest: 5322,
    rung: 25,
    legs: [
      { item: 36212, monster: "Pageant Mom" },
      { item: 36213, monster: "Pageant Mom" },
    ],
  },
  { quest: 5323, rung: 26, legs: [{ item: 36214, id: 45, timeout: 1800 }] },
  {
    quest: 5324,
    rung: 27,
    legs: [
      { item: 36215, monster: "Silver Elemental" },
      { item: 36216, mapItem: 4689 },
      { item: 36217, mapItem: 4695 },
    ],
  },
  {
    quest: 5325,
    rung: 28,
    legs: [
      { item: 36218, monster: "Stage Tech" },
      { item: 36219, monster: "Stage Tech" },
    ],
  },
  { quest: 5326, rung: 29, legs: [{ item: 36220, id: 49, timeout: 1800 }] },
  {
    quest: 5327,
    rung: 30,
    legs: [
      { item: 36221, monster: "Silver Elemental" },
      { item: 36222, mapItem: 4690 },
      { item: 36223, mapItem: 4696 },
    ],
  },
  {
    quest: 5328,
    rung: 31,
    legs: [
      { item: 36224, monster: "Sasquatch" },
      { item: 36225, monster: "Sasquatch" },
    ],
  },
  { quest: 5329, rung: 32, legs: [{ item: 36226, id: 52, timeout: 1800 }] },
  { quest: 5330, rung: 33, legs: [{ item: 36227, monster: "Fervent Suitor" }] },
  { quest: 5331, rung: 34, legs: [{ item: 36228, mapItem: 4697 }] },
  // The Groglurk, and the boss the Blood Sorceress class drops from.
  { quest: 5332, rung: 35, legs: [{ item: 36229, id: 32, cell: "r16", timeout: 1800 }] },
];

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

function fill(rung: Rung): void {
  bot.travel(MAP);
  bot.quest(rung.quest).accept();
  for (const leg of rung.legs) {
    const want = requirement(rung.quest, leg.item);
    if (want.have >= want.need) continue;

    if (leg.mapItem !== undefined) {
      // `gatherState` clicks through the client's own one-second `getMapItem`
      // cooldown; a bare mapItem inside that window is swallowed, so a burst of
      // clicks landed one or two and the counter looked stuck.
      let rounds = 0;
      let last = requirement(rung.quest, leg.item);
      while (rounds < ROUNDS) {
        const now = requirement(rung.quest, leg.item);
        if (now.have >= now.need) break;
        bot.gatherState(leg.mapItem, MAP, now.need - now.have, rung.quest);
        const after = requirement(rung.quest, leg.item);
        if (after.have === last.have && rounds >= 3) break;
        last = after;
        rounds += 1;
      }
    } else {
      // The gap is named, not implied: a farm with no `qty` learns its target from
      // a *registered* quest's turn-in list, and these rungs are accepted by hand,
      // so the engine had nothing to read and stopped after one kill — "still
      // wants 36140 at 2/4" with the farm already reported done.
      // `qty` is the absolute target, not the gap: the farm finishes when the
      // counter reads at or past it.
      const gap = requirement(rung.quest, leg.item);
      bot.farm({
        item: leg.item,
        qty: gap.need,
        monster: leg.monster,
        id: leg.id,
        map: MAP,
        cell: leg.cell,
        source: "temp",
        timeout: leg.timeout ?? 900,
        noProgressTimeout: 0,
      });
    }

    const after = requirement(rung.quest, leg.item);
    if (after.have < after.need) {
      stopRun(
        "tower of mirrors: quest " +
          rung.quest +
          " still wants " +
          leg.item +
          " at " +
          after.have +
          "/" +
          after.need +
          (leg.mapItem !== undefined ? " from map item " + leg.mapItem : " from " + (leg.monster || "#" + leg.id))
      );
    }
  }
  if (unsatisfied(rung.quest) > 0) {
    stopRun("tower of mirrors: quest " + rung.quest + " is handed in with requirements still short");
  }
  bot.quest(rung.quest).turnIn(0);
}

if (behind(LAST)) {
  bot.notify("Tower of Mirrors: already done (slot " + SLOT + " rung " + (bot.questValue(SLOT) as number) + ")");
} else {
  if (!behind(FIRST - 1)) {
    stopRun(
      "tower of mirrors: slot " + SLOT + " is rung " + (bot.questValue(SLOT) as number) + " — run bots/story/throne-of-darkness/02-shatterglass-maze.ts to rung 16 first"
    );
  }
  bot.notify("Tower of Mirrors: from rung " + (bot.questValue(SLOT) as number) + " to " + LAST);
  for (const rung of RUNGS) {
    if (behind(rung.rung)) continue;
    fill(rung);
    if (!behind(rung.rung)) {
      stopRun("tower of mirrors: rung " + rung.rung + " (quest " + rung.quest + ") did not advance the slot");
    }
    bot.notify("Tower of Mirrors: rung " + rung.rung + " done");
  }
  bot.notify("Tower of Mirrors: done — run bots/class/scarlet-sorceress.ts for the class");
}
