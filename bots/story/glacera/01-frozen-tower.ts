/// name: Glacera - Frozen Tower
/// desc: Complete the Frozen Tower chapter of the Glacera saga: the ten Starstones, the refugees and the FrostSpawn at the gate (3907-3937).

const SLOT = 185;
const TOWER = "frozentower";

// The chapter is one slot 185 ladder, 1 through 31, so "behind me" is a single
// read; a stopped run resumes on the link it stopped at.
function behind(value: number): boolean {
  return (bot.questValue(SLOT) as number) >= value;
}

/// One temp drop off one monster, keyed by the requirement it fills.
function kill(
  quest: number,
  value: number,
  req: number,
  monster: string,
  timeout?: number
): void {
  if (behind(value)) return;
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = [
    timeout
      ? { farm: { item: req, monster: monster, map: TOWER, source: "temp", timeout: timeout } }
      : { farm: { item: req, monster: monster, map: TOWER, source: "temp" } },
  ];
  bot.questPlan(quest, handlers);
}

/// One map object filling one requirement.
function click(quest: number, value: number, req: number, id: number): void {
  if (behind(value)) return;
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = [{ gather: { id: id, map: TOWER } }];
  bot.questPlan(quest, handlers);
}

// Seek the Tower
click(3907, 1, 27499, 3022);
// A n-Ice Beginning
kill(3908, 2, 27307, "Polar Elemental");
// Search for Syrrus
click(3909, 3, 27308, 3019);
// Building the Base
click(3910, 4, 27309, 3004);
// Refugee Roundup
kill(3911, 5, 27310, "Frostwyrm");
// Retrieve the Water Starstone
kill(3912, 6, 27311, "FrostDeep Dweller");
// Magical Attraction
click(3913, 7, 27312, 3005);
// Frozen Blood
kill(3914, 8, 27313, "Twisted Ice");
// Retrieve the Fire Starstone
click(3915, 9, 27314, 3006);
// Defend the Tower!
kill(3916, 10, 27315, "Polar Elemental");
// Refugee Rescue Run
click(3917, 11, 27316, 3007);
// Retrieve the Earth Starstone
click(3918, 12, 27317, 3013);

// Polar Penetration and Progress: ice off the elementals, cores off the floor.
if (!behind(13)) {
  bot.questPlan(3919, {
    "27318": [{ farm: { item: 27318, monster: "Polar Elemental", map: TOWER, source: "temp" } }],
    "27319": [{ gather: { id: 3008, map: TOWER } }],
  });
}

// Save the Astromancer Apprentice.
if (!behind(14)) {
  bot.questPlan(3920, {
    "27320": [{ gather: { id: 3020, map: TOWER } }],
    "27321": [{ farm: { item: 27321, monster: "Polar Elemental", map: TOWER, source: "temp" } }],
    "27322": [{ farm: { item: 27322, monster: "Ice Wolf", map: TOWER, source: "temp" } }],
  });
}

// Glacial Elixir: pearls off the floor, venom off the Dwellers.
if (!behind(15)) {
  bot.questPlan(3921, {
    "27324": [{ gather: { id: 3017, map: TOWER } }],
    "27323": [{ farm: { item: 27323, monster: "FrostDeep Dweller", map: TOWER, source: "temp" } }],
  });
}

// Retrieve the Energy Starstone
kill(3922, 16, 27327, "Polar Elemental");
// Marking the Future
kill(3923, 17, 27328, "Frostwyrm");
// Glacial Shift
click(3924, 18, 27329, 3009);

// Divination Draft. Two weeds come off the same floor in the same count, and
// the data does not say which object fills which requirement, so the clicks
// are gathered against the live quest — the grant lands on whichever it fills.
if (!behind(19)) {
  bot.quest(3925).accept();
  bot.gatherState(3012, TOWER, 4, 3925);
  bot.gatherState(3011, TOWER, 4, 3925);
  bot.questPlan(3925, {
    "27332": [{ farm: { item: 27332, monster: "Arctic Eel", map: TOWER, source: "temp" } }],
    "27333": [{ farm: { item: 27333, monster: "Frostwyrm", map: TOWER, source: "temp" } }],
  });
}

// Retrieve the Light StarStone
click(3926, 20, 27335, 3021);
// The Future is Bright
click(3927, 21, 27336, 3014);
// Bled Bone Dry
kill(3928, 22, 27337, "Arctic Eel");
// Chill of Fear
kill(3929, 23, 27339, "Polar Elemental");
// Retrieve the Darkness Starstone
kill(3930, 24, 27340, "Twisted Ice");
// Web of Fear
kill(3931, 25, 27341, "Frostwyrm");
// Frozen in Time
click(3932, 26, 27342, 3016);
// Heart of the Matter
kill(3933, 27, 27343, "Ice Wolf");
// Retrieve the Wind Starstone
kill(3934, 28, 27344, "Rotten Ice");

// Create the Gate: the runestones go down first, then the wolf's blood.
if (!behind(29)) {
  bot.questPlan(3935, {
    "27345": [{ gather: { id: 3018, map: TOWER } }],
    "27503": [{ farm: { item: 27503, monster: "Ice Wolf", map: TOWER, source: "temp" } }],
  });
}

// Drive Back the Invaders
kill(3936, 30, 27346, "Frost Invader");
// Defeat the FrostSpawn Invaders
kill(3937, 31, 27347, "Frost Fangbeast", 900);

if (behind(31)) bot.notify("Glacera: the Frozen Tower is held");
