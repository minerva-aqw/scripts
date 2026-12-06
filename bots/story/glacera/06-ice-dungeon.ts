/// name: Glacera - Ice Dungeon
/// desc: Complete the Ice Dungeon chapter of the Glacera saga: the three trials, the ingredient runs and Icing on the Cake (7832-7841).

const SLOT = 381;
const DUNGEON = "icedungeon";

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
      ? { farm: { item: req, monster: monster, map: DUNGEON, source: "temp", timeout: timeout } }
      : { farm: { item: req, monster: monster, map: DUNGEON, source: "temp" } },
  ];
  bot.questPlan(quest, handlers);
}

// Cold Open
if (!behind(1)) {
  bot.questPlan(7832, {
    "58216": [{ farm: { item: 58216, monster: "Ice Symbiote", map: DUNGEON, source: "temp" } }],
    "58214": [{ farm: { item: 58214, monster: "Frosted Banshee", map: DUNGEON, source: "temp" } }],
    "58215": [{ farm: { item: 58215, monster: "Frozen Undead", map: DUNGEON, source: "temp" } }],
  });
}

// Frost Fight
if (!behind(2)) {
  bot.questPlan(7833, {
    "58217": [{ farm: { item: 58217, monster: "Spirit of Ice", map: DUNGEON, source: "temp" } }],
    "58218": [{ farm: { item: 58218, monster: "Ice Crystal", map: DUNGEON, source: "temp" } }],
    "58219": [{ farm: { item: 58219, monster: "Frigid Spirit", map: DUNGEON, source: "temp" } }],
  });
}

// Freeze Frame
if (!behind(3)) {
  bot.questPlan(7834, {
    "58220": [{ farm: { item: 58220, monster: "Living Ice", map: DUNGEON, source: "temp" } }],
    "58221": [
      { farm: { item: 58221, monster: "Crystallized Elemental", map: DUNGEON, source: "temp" } },
    ],
    "58222": [{ farm: { item: 58222, monster: "Frozen Demon", map: DUNGEON, source: "temp" } }],
  });
}

// Glace's Trial
kill(7835, 4, 58223, "Image of Glace", 900);
// Abel's Trial
kill(7836, 5, 58224, "Abel", 900);

// The four cooking quests and The Final Trial all set ladder value 6, so the
// ladder cannot tell them apart once the trials are over. They only need value
// 5 to be available, so they run ahead of 7837: one pass, and a rerun skips
// the lot because the value has moved on.
if (!behind(6)) {
  // Basic Ingredients
  bot.questPlan(7838, {
    "58226": [{ farm: { item: 58226, monster: "Frosted Banshee", map: DUNGEON, source: "temp" } }],
    "58227": [{ farm: { item: 58227, monster: "Frozen Undead", map: DUNGEON, source: "temp" } }],
    "58228": [{ farm: { item: 58228, monster: "Ice Symbiote", map: DUNGEON, source: "temp" } }],
  });
  // Cool Flavor
  bot.questPlan(7839, {
    "58229": [{ farm: { item: 58229, monster: "Spirit of Ice", map: DUNGEON, source: "temp" } }],
    "58230": [{ farm: { item: 58230, monster: "Ice Crystal", map: DUNGEON, source: "temp" } }],
    "58231": [{ farm: { item: 58231, monster: "Frigid Spirit", map: DUNGEON, source: "temp" } }],
  });
  // Chilled to Perfection
  bot.questPlan(7840, {
    "58232": [{ farm: { item: 58232, monster: "Living Ice", map: DUNGEON, source: "temp" } }],
    "58233": [
      { farm: { item: 58233, monster: "Crystallized Elemental", map: DUNGEON, source: "temp" } },
    ],
    "58234": [{ farm: { item: 58234, monster: "Frozen Demon", map: DUNGEON, source: "temp" } }],
  });
  // Icing on the Cake: one approval off each of the three trials.
  bot.questPlan(7841, {
    "58235": [
      { farm: { item: 58235, monster: "Image of Glace", map: DUNGEON, source: "temp", timeout: 900 } },
    ],
    "58236": [{ farm: { item: 58236, monster: "Abel", map: DUNGEON, source: "temp", timeout: 900 } }],
    "58237": [
      { farm: { item: 58237, monster: "Shade of Kyanos", map: DUNGEON, source: "temp", timeout: 900 } },
    ],
  });

  // The Final Trial
  bot.questPlan(7837, {
    "58225": [
      { farm: { item: 58225, monster: "Shade of Kyanos", map: DUNGEON, source: "temp", timeout: 900 } },
    ],
  });
}

if (behind(6)) bot.notify("Glacera: the Ice Dungeon is finished, the saga is done");
