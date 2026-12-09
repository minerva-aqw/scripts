/// name: Leveling
/// desc: The low-level ladder to 100: Bone Berserker in Oaklore to 10, the Undead Giant in Swordhaven Undead to 20, then the Ice Storm Arena cells band by band.

// The reference's own ladder (CoreFarms.Experience -> IcestormArena): two named
// kills for the first twenty levels, then one arena cell per band, because a
// level-6 character cannot survive r16 and a level-70 one gains nothing in r5.
const TARGET = 100;

// Small chunks keep each op short: the level is re-read every round, so a band
// ends on the level it was aiming at rather than several thousand kills later.
const ROUND = 5;
const STALL_ROUNDS = 120;

const OAKLORE = "oaklore";
const BERSERKER = "Bone Berserker";
const OAKLORE_QUESTS = [4007, 6257];

const UNDEAD = "swordhavenundead";
const GIANT = "Undead Giant";
const GIANT_QUEST = 178;

type Band = {
  from: number;
  to: number;
  map: string;
  cell: string;
  pad: string;
  monster: string;
  quests: number[];
};

// The arena's screens carry level requirements of their own, and the game does not
// refuse a jump into one you are too low for: it drops you on the "Insufficient
// Level" screen instead, which holds no monsters at all. aqwwiki.wikidot.com/
// icestorm-arena: screens 1-11 open, 12-15 level 35, 16-19 level 55, 20-22 level
// 75, screen 25 level 50, screen 26 level 75, Icestorm Under 75. So r14 has to run
// to 55 (not 50) — the old table sent levels 50 to 54 into r16 and then spent three
// kill windows on a room that could never answer.
const BANDS: Band[] = [
  { from: 1, to: 5, map: "icestormarena", cell: "r4", pad: "Bottom", monster: "*", quests: [] },
  { from: 5, to: 10, map: "icestormarena", cell: "r5", pad: "Left", monster: "*", quests: [] },
  { from: 10, to: 20, map: "icestormarena", cell: "r6", pad: "Left", monster: "*", quests: [] },
  { from: 20, to: 25, map: "icestormarena", cell: "r7", pad: "Left", monster: "*", quests: [6628] },
  { from: 25, to: 30, map: "icestormarena", cell: "r10", pad: "Left", monster: "*", quests: [] },
  { from: 30, to: 35, map: "icestormarena", cell: "r11", pad: "Left", monster: "*", quests: [6629] },
  { from: 35, to: 55, map: "icestormarena", cell: "r14", pad: "Left", monster: "*", quests: [6629] },
  { from: 55, to: 61, map: "icestormarena", cell: "r16", pad: "Left", monster: "*", quests: [] },
  { from: 61, to: 75, map: "icestormarena", cell: "r17", pad: "Left", monster: "*", quests: [3991, 3992] },
  { from: 75, to: 100, map: "icestormunder", cell: "r2", pad: "Top", monster: "*", quests: [] },
];

function level(): number {
  return (bot.me() as { level: number }).level;
}

function bandFor(at: number): Band {
  for (const band of BANDS) {
    if (at < band.to) return band;
  }
  // Past the last band's ceiling, the last band is still the right room.
  return BANDS[BANDS.length - 1];
}

/// One band: register its repeatables, hold the cell, and kill until the level
/// passes the band's ceiling (or the run's target). The level is the only
/// progress read that matters, so that is the stall guard too.
function farmBand(band: Band, until: number): void {
  if (band.quests.length > 0) bot.quest.register(band.quests, { interval: 0 });
  try {
    let before = level();
    let stalled = 0;
    let checked = false;
    while (level() < until) {
      bot.travel(band.map, band.cell, band.pad);
      // A cell with nothing in it is the whole failure: the kill then hammers an
      // empty room for three windows and reports "kill * timed out", which names
      // the symptom and not the cause. Read the room once per band instead and
      // say what is actually there.
      if (!checked) {
        checked = true;
        const room = bot.locate("*") as {
          found: boolean;
          map?: string;
          cells?: { cell: string; count: number }[];
        };
        if (!room.found) {
          const seen = (room.cells ?? []).map((one) => one.cell + "(" + one.count + ")").join(" ");
          throw new Error(
            "leveling: no monsters in " +
              band.map +
              " " +
              band.cell +
              " at level " +
              level() +
              " (map " +
              (room.map ?? "?") +
              ", cells: " +
              (seen === "" ? "none" : seen) +
              ") — an arena screen above your level drops you on the Insufficient Level screen, which has none"
          );
        }
      }
      bot.kill({ monster: band.monster, count: ROUND });
      const now = level();
      if (now > before) {
        stalled = 0;
        bot.notify("level " + now);
      } else {
        stalled += 1;
        if (stalled >= STALL_ROUNDS) {
          throw new Error(
            "leveling: stuck at level " +
              now +
              " after " +
              STALL_ROUNDS +
              " rounds in " +
              band.map +
              " " +
              band.cell +
              " — the cell is wrong for that level or the monsters there give nothing"
          );
        }
      }
      before = now;
    }
  } finally {
    if (band.quests.length > 0) bot.quest.unregister(band.quests);
  }
}

// The Undead Giant quest is rung 4 of its slot, and rungs 1 to 3 are the unlock:
// the gate quest, the soldiers and the mages. Each is a temp counter, so the
// plan fills it and hands it in.
function unlockGiant(): void {
  if (bot.quest(177).done()) return;
  bot.questPlan(183, {
    "869": [{ farm: { item: 869, monster: "Skeletal Fire Mage", map: "portalundead", cell: "Enter", pad: "Left", source: "temp" } }],
  });
  bot.questPlan(176, {
    "828": [{ farm: { item: 828, monster: "Skeletal Soldier", map: UNDEAD, source: "temp" } }],
  });
  bot.questPlan(177, {
    "829": [{ farm: { item: 829, monster: "Skeletal Ice Mage", map: UNDEAD, source: "temp" } }],
  });
}

if (level() >= TARGET) {
  bot.notify("Leveling: already level " + level());
} else {
  // Levels 1 to 10: the Bone Berserker lane, which is the only fight a character
  // that fresh can win, and two repeatables that ride along.
  if (level() < 10) {
    bot.notify("Leveling: Bone Berserker in Oaklore to 10");
    farmBand(
      { from: 1, to: 10, map: OAKLORE, cell: "r3", pad: "Left", monster: BERSERKER, quests: OAKLORE_QUESTS },
      Math.min(10, TARGET)
    );
  }

  // Levels 10 to 20: the Undead Giant, which pays a level a kill or better.
  if (level() < 20) {
    unlockGiant();
    bot.notify("Leveling: Undead Giant in Swordhaven Undead to 20");
    farmBand(
      { from: 10, to: 20, map: UNDEAD, cell: "Gates", pad: "Left", monster: GIANT, quests: [GIANT_QUEST] },
      Math.min(20, TARGET)
    );
  }

  // Twenty and up: the arena, one cell per band.
  while (level() < TARGET) {
    const band = bandFor(level());
    farmBand(band, Math.min(band.to, TARGET));
  }

  bot.notify("Leveling: level " + level());
}
