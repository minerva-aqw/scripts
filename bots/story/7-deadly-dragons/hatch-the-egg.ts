/// name: Hatch the Egg
/// desc: Summer-2015-free Seven Deadly Dragons side story: feed the void larva, cast the spell, and hatch the egg (slot 308, 6901 through 6914) for the Manticore Cub Pet.
///
/// Skua's HatchTheEgg walks the same fourteen quests. Most of it is a world tour
/// for larval supplies, then the `void` map for the larva itself, two map
/// objects, and the dragon. The last rung spends the Mysterious Egg the spell
/// pays out and hands back the Manticore Cub Pet - which is also the pet that
/// makes the egg itself free on BuyBack.
///
/// Requirement ids are matched per rung instead of counting kills: the engine
/// reads the quest's own projection, so an accepted rung with progress already
/// on it is respected.

const SLOT = 308;
const LAST = 6914;
const VOID = "void";
const EGG = 42497;
const PET = 48624;

type Rung = {
  quest: number;
  value: number;
  item: number;
  need: number;
  map: string;
  monster?: string;
  cell?: string;
  pad?: string;
  mapItem?: number;
  timeout?: number;
};

const RUNGS: Rung[] = [
  { quest: 6901, value: 1, item: 48625, need: 10, map: "volcano", monster: "Lava Golem" },
  { quest: 6902, value: 2, item: 48626, need: 5, map: "embersea", monster: "Living Lava" },
  { quest: 6903, value: 3, item: 48627, need: 10, map: "ashfallcamp", monster: "Lava Dragoblin" },
  { quest: 6904, value: 4, item: 48628, need: 5, map: "gilead", monster: "Water Elemental" },
  { quest: 6905, value: 5, item: 48629, need: 1, map: "crossroads", monster: "Koalion" },
  { quest: 6906, value: 6, item: 48630, need: 1, map: "mountain", monster: "Giant Scorpion" },
  { quest: 6907, value: 7, item: 48631, need: 1, map: VOID, mapItem: 6453 },
  { quest: 6908, value: 8, item: 48632, need: 8, map: VOID, monster: "Void Elemental", cell: "r11", pad: "Left" },
  { quest: 6909, value: 9, item: 48633, need: 1, map: VOID, mapItem: 6454 },
  { quest: 6910, value: 10, item: 48634, need: 1, map: VOID, monster: "Void Bear" },
  { quest: 6911, value: 11, item: 48635, need: 6, map: VOID, monster: "Void Elemental" },
  { quest: 6912, value: 12, item: 48636, need: 1, map: VOID, monster: "Void Dragon", timeout: 1800 },
  // 6913 is cast from a map object in the egg's own map, and that click is what
  // pays the Mysterious Egg out as a floor drop.
  { quest: 6913, value: 13, item: 48637, need: 1, map: "mysteriousegg", mapItem: 6455 },
];

// rung 12 opens only once slot 2 sits at its own 19 - the client reads the
// progression number as "the dragon's lair is reachable".
const VOID_LAIR_SLOT = 2;
const VOID_LAIR_VALUE = 19;

function held(idOrName: number | string): number {
  return (bot.itemState(idOrName) as { qty?: number }).qty || 0;
}

function owns(idOrName: number | string): boolean {
  const record = bot.itemState(idOrName) as { qty?: number; banked?: string };
  return (record.qty || 0) > 0 || record.banked === "present";
}

function done(quest: number, value: number): boolean {
  if (bot.quest(quest).completed() === true) return true;
  const reached = bot.questValue(SLOT) as number;
  return reached >= value;
}

function requirement(quest: number, item: number): { need: number; have: number } {
  const info = bot.quest(quest).info() as {
    turnin?: Array<{ id?: number; need?: number; have?: number }>;
  };
  for (const req of info.turnin || []) {
    if (req.id !== item) continue;
    const held = req.have === undefined || req.have < 0 ? 0 : req.have;
    return { need: req.need || 1, have: held };
  }
  return { need: 1, have: 0 };
}

if (bot.quest(LAST).completed() === true || owns(PET)) {
  bot.notify("Hatch the Egg: already hatched");
} else {
  for (const rung of RUNGS) {
    if (done(rung.quest, rung.value)) continue;

    if (rung.quest === 6912 && (bot.questValue(VOID_LAIR_SLOT) as number) < VOID_LAIR_VALUE) {
      // Refs raises the slot to 19 here; it is local progression the client
      // reads before it lets the lair open.
      bot.setQuestValue(VOID_LAIR_SLOT, VOID_LAIR_VALUE);
    }

    const quest = bot.quest(rung.quest);
    if (quest.available() !== true && quest.active() !== true) {
      stopRun(
        "hatch the egg: quest " +
          rung.quest +
          " is not open, so the slot is behind it (slot " +
          SLOT +
          " = " +
          (bot.questValue(SLOT) as number) +
          ")"
      );
    }

    const before = requirement(rung.quest, rung.item);
    const handlers: QuestPlanHandlers = {};
    if (rung.mapItem !== undefined) {
      handlers[String(rung.item)] = [
        { gather: { id: rung.mapItem, map: rung.map, qty: before.need } },
      ];
    } else {
      handlers[String(rung.item)] = [
        {
          farm: {
            item: rung.item,
            qty: before.need,
            monster: rung.monster,
            map: rung.map,
            cell: rung.cell,
            pad: rung.pad,
            source: "temp",
            timeout: rung.timeout || 900,
          },
        },
      ];
    }

    bot.questPlan(rung.quest, handlers);

    const after = requirement(rung.quest, rung.item);
    if (bot.quest(rung.quest).completed() !== true && after.have < after.need) {
      stopRun(
        "hatch the egg: quest " +
          rung.quest +
          " is still " +
          (after.need - after.have) +
          "/" +
          after.need +
          " on " +
          (rung.monster || "map item " + rung.mapItem) +
          " in " +
          rung.map
      );
    }
  }

  // The spell pays the egg onto the floor, so it has to be picked up before the
  // last rung can spend it.
  if (!owns(EGG)) {
    bot.pickupNow("*");
    if (!owns(EGG)) {
      stopRun(
        "hatch the egg: 6913 is done and the Mysterious Egg (" +
          EGG +
          ") is in neither the bag nor the bank; check the floor in mysteriousegg"
      );
    }
  }

  if (bot.quest(LAST).completed() !== true) {
    bot.questPlan(LAST, {}, { choice: PET });
  }

  if (owns(PET)) {
    bot.notify("Hatch the egg: Manticore Cub Pet in the bag");
  } else {
    stopRun("hatch the egg: 6914 turned in without the Manticore Cub Pet (" + PET + ")");
  }
}
