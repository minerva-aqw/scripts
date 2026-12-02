/// name: DragonFable Origins
/// desc: Slot 269 end to end: firewar, northmountain, charredplains and drakonnan, up to Ultra Drakonnan.

const WAR = "firewar";
const MOUNTAIN = "northmountain";
const PLAINS = "charredplains";
const DRAK = "drakonnan";
const LAST = 6325;

type ChainLink = { quest: number; choice: number; handlers: QuestPlanHandlers };

// One entry per chain value. `done()` reads slot 269, so the three pairs that
// share a value (1, 2 and 14) skip their second member as soon as the first
// turns in — that is the alternate rule, not a gap.
const CHAIN: ChainLink[] = [
  {
    quest: 6294,
    choice: 0,
    handlers: {
      "43567": [{ farm: { item: 43567, monster: "Fire Dragon", map: WAR, source: "temp" } }],
    },
  },
  {
    quest: 6295,
    choice: 0,
    handlers: {
      "43568": [{ farm: { item: 43568, monster: "Fire Dragon", map: WAR, source: "temp" } }],
    },
  },
  {
    quest: 6296,
    choice: 0,
    handlers: {
      "43569": [{ farm: { item: 43569, monster: "Inferno Dragon", map: WAR, source: "temp" } }],
    },
  },
  {
    quest: 6297,
    choice: 0,
    handlers: {
      "43570": [{ farm: { item: 43570, monster: "Inferno Dragon", map: WAR, source: "temp" } }],
    },
  },
  {
    quest: 6298,
    choice: -1,
    handlers: {
      "43571": [
        { farm: { item: 43571, monster: "Uriax", map: WAR, source: "temp", timeout: 600 } },
      ],
    },
  },
  {
    quest: 6299,
    choice: -1,
    handlers: {
      // The r10 fight pays for anything killed in it, so the cell is pinned and
      // the target left as "*" rather than named.
      "43572": [
        { farm: { item: 43572, monster: "*", map: WAR, cell: "r10", source: "temp", timeout: 900 } },
      ],
    },
  },
  {
    quest: 6301,
    choice: -1,
    handlers: {
      "43696": [{ gather: { id: 5812, map: MOUNTAIN } }],
      "43697": [{ farm: { item: 43697, monster: "Ice Elemental", map: MOUNTAIN, source: "temp" } }],
    },
  },
  {
    quest: 6302,
    choice: -1,
    handlers: {
      "43698": [{ farm: { item: 43698, monster: "Ice Elemental", map: MOUNTAIN, source: "temp" } }],
    },
  },
  {
    quest: 6303,
    choice: -1,
    handlers: {
      "43699": [{ farm: { item: 43699, monster: "Ursice Savage", map: MOUNTAIN, source: "temp" } }],
    },
  },
  {
    quest: 6304,
    choice: -1,
    handlers: {
      "43700": [{ farm: { item: 43700, monster: "Ice Spitter", map: MOUNTAIN, source: "temp" } }],
    },
  },
  {
    quest: 6305,
    choice: -1,
    handlers: {
      "43701": [{ farm: { item: 43701, monster: "Ice Elemental", map: MOUNTAIN, source: "temp" } }],
    },
  },
  {
    quest: 6306,
    choice: -1,
    handlers: {
      "43702": [{ gather: { id: 5813, map: MOUNTAIN } }],
      "43703": [{ gather: { id: 5814, map: MOUNTAIN } }],
    },
  },
  {
    quest: 6307,
    choice: 0,
    handlers: {
      "43704": [
        { farm: { item: 43704, monster: "Izotz", map: MOUNTAIN, source: "temp", timeout: 600 } },
      ],
    },
  },
  {
    quest: 6308,
    choice: -1,
    handlers: {
      "43705": [{ farm: { item: 43705, monster: "Fire Dragon", map: PLAINS, source: "temp" } }],
    },
  },
  {
    quest: 6309,
    choice: -1,
    handlers: {
      "43706": [{ gather: { id: 5815, map: PLAINS } }],
    },
  },
  {
    quest: 6310,
    choice: -1,
    handlers: {
      "43707": [
        { farm: { item: 43707, monster: "Akriloth", map: PLAINS, source: "temp", timeout: 900 } },
      ],
    },
  },
  {
    quest: 6311,
    choice: 0,
    handlers: {
      "43711": [
        { farm: { item: 43711, monster: "Izotz", map: MOUNTAIN, source: "temp", timeout: 600 } },
      ],
    },
  },
  {
    quest: 6312,
    choice: -1,
    handlers: {
      "43732": [{ gather: { id: 5827, map: DRAK } }],
    },
  },
  {
    quest: 6313,
    choice: -1,
    handlers: {
      "43733": [{ farm: { item: 43733, monster: "Fire Dragon", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6314,
    choice: -1,
    handlers: {
      "43734": [{ farm: { item: 43734, monster: "Living Lava", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6315,
    choice: -1,
    handlers: {
      "43735": [{ farm: { item: 43735, monster: "Fire Dragon", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6316,
    choice: -1,
    handlers: {
      "43736": [{ farm: { item: 43736, monster: "Ice Elemental", map: MOUNTAIN, source: "temp" } }],
    },
  },
  {
    quest: 6317,
    choice: -1,
    handlers: {
      "43737": [{ gather: { id: 5826, map: MOUNTAIN } }],
    },
  },
  {
    quest: 6318,
    choice: -1,
    handlers: {
      "43738": [{ farm: { item: 43738, monster: "Fire Elemental", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6319,
    choice: 0,
    handlers: {
      // Its reward is the Ice Katana the Lord of Order daily wants.
      "43739": [{ farm: { item: 43739, monster: "Living Fire", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6320,
    choice: -1,
    handlers: {
      "43742": [{ farm: { item: 43742, monster: "Fire Dragon", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6321,
    choice: -1,
    handlers: {
      "43741": [{ farm: { item: 43741, monster: "Living Lava", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6322,
    choice: -1,
    handlers: {
      "43740": [{ farm: { item: 43740, monster: "Fire Elemental", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6323,
    choice: -1,
    handlers: {
      "43743": [{ farm: { item: 43743, monster: "Fire Elemental", map: DRAK, source: "temp" } }],
    },
  },
  {
    quest: 6324,
    choice: -1,
    handlers: {
      "43744": [
        { farm: { item: 43744, monster: "Drakonnan", map: DRAK, source: "temp", timeout: 900 } },
      ],
    },
  },
  {
    quest: 6325,
    choice: -1,
    handlers: {
      // A raid room, and the last value: everything useful is already in the
      // bag if this fight cannot be found.
      "43745": [
        {
          farm: {
            item: 43745,
            monster: "Ultra Drakonnan",
            map: DRAK,
            source: "temp",
            timeout: 1800,
            noProgressTimeout: 0,
          },
        },
      ],
    },
  },
];

if (bot.quest(LAST).done()) {
  bot.notify("DragonFable Origins: already done to 6325");
} else {
  for (const link of CHAIN) {
    if (bot.quest(link.quest).done()) continue;
    bot.questPlan(link.quest, link.handlers, { choice: link.choice });
  }

  if (!bot.quest(LAST).done()) stopRun("dragonfable origins: 6325 Ultra Drakonnan did not complete");
  bot.notify("DragonFable Origins complete");
}
