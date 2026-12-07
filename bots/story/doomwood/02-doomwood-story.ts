/// name: Doomwood - part two
/// desc: The whole of Doomwood part two in one run: the Necropolis Dungeon descent and the Necropolis Cavern, quests 2044-2077.

const DUNGEON = "necrodungeon";
const CAVERN = "necrocavern";

// Both chapters close chain slot 77 (values 18 and 26) and both read Once: true,
// so a finished chapter is a no-op and the run resumes where it stopped.
const DUNGEON_LAST = 2061;
const CAVERN_LAST = 2077;

// The five Dracolich heads of 2060 are separate spawns, each its own MonMapID,
// so each one is a pinned kill rather than a count on the room.
const HEADS: [number, number][] = [
  [12216, 49],
  [12218, 50],
  [12219, 46],
  [12220, 47],
  [12221, 48],
];

function necropolisDungeon(): void {
  if (bot.quest(DUNGEON_LAST).done() as boolean) return;

  // 2044 Descent into Darkness: ten floors, then the same row twice more.
  if (!bot.quest(2044).done()) bot.questPlan(2044, {
    "12186": [
      { farm: { item: 12186, monster: "*", cell: "r6", pad: "Down", map: DUNGEON, source: "temp", pickup: 12186 } },
    ],
  });

  // 2045 Retrieve the Past, Room 1
  if (!bot.quest(2045).done()) bot.questPlan(2045, {
    "12188": [{ gather: { id: 1001, map: DUNGEON } }],
    "12187": [{ farm: { item: 12187, monster: "Necropolis Soldier", map: DUNGEON, source: "temp", pickup: 12187 } }],
  });

  // 2046 Retrieve the Past, Room 2
  if (!bot.quest(2046).done()) bot.questPlan(2046, {
    "12189": [{ gather: { id: 1015, map: DUNGEON } }],
    "12191": [{ gather: { id: 1002, map: DUNGEON } }],
  });

  // 2047 Retrieve the Past, Room 3
  if (!bot.quest(2047).done()) bot.questPlan(2047, {
    "12193": [{ gather: { id: 1003, map: DUNGEON } }],
    "12192": [{ farm: { item: 12192, monster: "Slimeskull", map: DUNGEON, source: "temp", pickup: 12192 } }],
  });

  // 2048 Retrieve the Past, Room 4
  if (!bot.quest(2048).done()) bot.questPlan(2048, {
    "12195": [{ gather: { id: 1004, map: DUNGEON } }],
    "12194": [
      { farm: { item: 12194, monster: "Necropolis Soldier", map: DUNGEON, source: "temp", pickup: 12194 } },
    ],
    "12190": [{ farm: { item: 12190, monster: "Ghoul", map: DUNGEON, source: "temp", pickup: 12190 } }],
  });

  // 2049 Deeper into Darkness
  if (!bot.quest(2049).done()) bot.questPlan(2049, {
    "12186": [
      { farm: { item: 12186, monster: "*", cell: "r11", pad: "Down", map: DUNGEON, source: "temp", pickup: 12186 } },
    ],
  });

  // 2050 Retrieve the Past, Room 5
  if (!bot.quest(2050).done()) bot.questPlan(2050, {
    "12199": [{ gather: { id: 1005, map: DUNGEON } }],
    "12198": [{ gather: { id: 1016, map: DUNGEON } }],
    "12196": [{ farm: { item: 12196, monster: "Slimeskull", map: DUNGEON, source: "temp", pickup: 12196 } }],
    "12197": [
      { farm: { item: 12197, monster: "Necropolis Soldier", map: DUNGEON, source: "temp", pickup: 12197 } },
    ],
  });

  // 2051 Retrieve the Past, Room 6
  if (!bot.quest(2051).done()) bot.questPlan(2051, {
    "12200": [{ gather: { id: 1017, map: DUNGEON } }],
    "12201": [{ gather: { id: 1006, map: DUNGEON } }],
  });

  // 2052 Retrieve the Past, Room 7
  if (!bot.quest(2052).done()) bot.questPlan(2052, {
    "12203": [{ gather: { id: 1007, map: DUNGEON } }],
    "12202": [{ farm: { item: 12202, monster: "Slimeskull", map: DUNGEON, source: "temp", pickup: 12202 } }],
  });

  // 2053 Monster Subway Ahead!
  if (!bot.quest(2053).done()) bot.questPlan(2053, {
    "12205": [{ gather: { id: 1008, map: DUNGEON } }],
    "12204": [{ farm: { item: 12204, monster: "Doom Crawler", map: DUNGEON, source: "temp", pickup: 12204 } }],
  });

  // 2054 Underground RailRoad... to DOOM!
  if (!bot.quest(2054).done()) bot.questPlan(2054, {
    "12208": [{ gather: { id: 1009, map: DUNGEON } }],
    "12207": [{ gather: { id: 1018, map: DUNGEON } }],
    "12206": [{ farm: { item: 12206, monster: "Ghoul", map: DUNGEON, source: "temp", pickup: 12206 } }],
  });

  // 2055 Retrieve the Past, Room 10
  if (!bot.quest(2055).done()) bot.questPlan(2055, {
    "12209": [{ gather: { id: 1010, map: DUNGEON } }],
    "12222": [
      { farm: { item: 12222, monster: "Necropolis Soldier", map: DUNGEON, source: "temp", pickup: 12222 } },
    ],
  });

  // 2056 The Deepest Descent
  if (!bot.quest(2056).done()) bot.questPlan(2056, {
    "12186": [
      { farm: { item: 12186, monster: "*", cell: "r18", pad: "Down", map: DUNGEON, source: "temp", pickup: 12186 } },
    ],
  });

  // 2057 Retrieve the Past, Room 11
  if (!bot.quest(2057).done()) bot.questPlan(2057, {
    "12198": [{ gather: { id: 1016, map: DUNGEON } }],
    "12210": [{ gather: { id: 1011, map: DUNGEON } }],
  });

  // 2058 Retrieve the Past, Room 12
  if (!bot.quest(2058).done()) bot.questPlan(2058, {
    "12212": [{ gather: { id: 1012, map: DUNGEON } }],
    "12211": [
      { farm: { item: 12211, monster: "Necropolis Soldier", map: DUNGEON, source: "temp", pickup: 12211 } },
    ],
  });

  // 2059 Retrieve the Past, Room 13
  if (!bot.quest(2059).done()) bot.questPlan(2059, {
    "12215": [{ gather: { id: 1013, map: DUNGEON } }],
    "12214": [{ gather: { id: 1019, map: DUNGEON } }],
  });

  // 2060 Fives Times the Fury
  if (!(bot.quest(2061).available() as boolean)) {
    const handlers: QuestPlanHandlers = {};
    for (const head of HEADS) {
      handlers[String(head[0])] = [
        {
          farm: {
            item: head[0],
            monster: "*",
            id: head[1],
            map: DUNGEON,
            source: "temp",
            pickup: head[0],
          },
        },
      ];
    }
    if (!bot.quest(2060).done()) bot.questPlan(2060, handlers);
  }

  // 2061 The Past Will Haunt You
  if (!bot.quest(2061).done()) bot.questPlan(2061, {
    "12217": [{ gather: { id: 1020, map: DUNGEON } }],
  });

  bot.notify("Doomwood: Necropolis Dungeon complete");
}

function necropolisCavern(): void {
  if (bot.quest(CAVERN_LAST).done() as boolean) return;

  // 2070 Thou Shalt Not Pass
  if (!bot.quest(2070).done()) bot.questPlan(2070, {
    "12251": [
      { farm: { item: 12251, monster: "Shadowstone Elemental", map: CAVERN, source: "temp", pickup: 12251 } },
    ],
  });

  // 2071 Blinded by the Darkness
  if (!bot.quest(2071).done()) bot.questPlan(2071, {
    "12265": [{ gather: { id: 1042, map: CAVERN } }],
    "12264": [{ farm: { item: 12264, monster: "Shadow Imp", map: CAVERN, source: "temp", pickup: 12264 } }],
  });

  // 2072 The Tale Never Dies
  if (!bot.quest(2072).done()) bot.questPlan(2072, {
    "12268": [{ gather: { id: 1044, map: CAVERN } }],
    "12269": [{ gather: { id: 1045, map: CAVERN } }],
    "12266": [{ farm: { item: 12266, monster: "Shadow Imp", map: CAVERN, source: "temp", pickup: 12266 } }],
    "12267": [
      { farm: { item: 12267, monster: "Shadowstone Elemental", map: CAVERN, source: "temp", pickup: 12267 } },
    ],
  });

  // 2073 Doom Outside the Dome
  if (!bot.quest(2073).done()) bot.questPlan(2073, {
    "12270": [
      { farm: { item: 12270, monster: "Shadowstone Elemental", map: CAVERN, source: "temp", pickup: 12270 } },
    ],
  });

  // 2074 Last Bastion of Light
  if (!bot.quest(2074).done()) bot.questPlan(2074, {
    "12272": [
      { farm: { item: 12272, monster: "Shadowstone Elemental", map: CAVERN, source: "temp", pickup: 12272 } },
    ],
    "12271": [{ farm: { item: 12271, monster: "Shadow Imp", map: CAVERN, source: "temp", pickup: 12271 } }],
  });

  // 2075 Shadowy Corruption
  if (!bot.quest(2075).done()) bot.questPlan(2075, {
    "12273": [{ gather: { id: 1043, map: CAVERN } }],
  });

  // 2076 Strength of the Darkness
  if (!bot.quest(2076).done()) bot.questPlan(2076, {
    "12296": [
      {
        farm: {
          item: 12296,
          monster: "Shadow Dragon",
          map: CAVERN,
          source: "temp",
          timeout: 1800,
          pickup: 12296,
        },
      },
    ],
  });

  // 2077 Bring Down the Necropolis
  if (!bot.quest(2077).done()) bot.questPlan(2077, {
    "12298": [
      { farm: { item: 12298, monster: "Shadowstone Support", map: CAVERN, source: "temp", pickup: 12298 } },
    ],
  });

  bot.notify("Doomwood: Necropolis Cavern complete");
}

// The two chapters in chain order; the cavern is opened by the dungeon's own
// last quest, so the dungeon runs first and both return early once done.
necropolisDungeon();
necropolisCavern();

bot.notify("Doomwood part two complete");
