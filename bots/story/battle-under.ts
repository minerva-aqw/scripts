/// name: Battle Under
/// desc: Complete the Battle Under saga from A to E in one run.

const A = "battleundera";
const B = "battleunderb";
const C = "battleunderc";
const D = "battleunderd";
const E = "battleundere";

const SLOT = 24;
const E_SLOT = 242;
const PICKAXE = 12838;

function runChainQuest(
  slot: number,
  value: number,
  quest: number,
  handlers: QuestPlanHandlers,
  opts?: QuestPlanOpts
): void {
  if ((bot.questValue(slot) as number) >= value) return;
  bot.questPlan(quest, handlers, opts);
}

function claimReward(item: number, quest: number): void {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if ((bot.ensureItemState(item, 1) as { ok: boolean }).ok) return;
    if ((bot.pickupNow(item) as { ok: boolean }).ok) return;
  }
  stopRun("battle under: quest " + quest + " pays item " + item + " and it is neither in the bag nor on the floor");
}

runChainQuest(SLOT, 1, 374, {
  "1966": [{ farm: { item: 1966, monster: "Skeletal Warrior", map: A, source: "temp", pickup: 1966 } }],
});

runChainQuest(SLOT, 2, 375, {
  "1968": [{ farm: { item: 1968, monster: "Skeletal Warrior", map: A, source: "temp", pickup: 1968 } }],
  "1967": [{ farm: { item: 1967, monster: "Skeletal Warrior", map: A, source: "temp", pickup: 1967 } }],
});

runChainQuest(SLOT, 3, 376, {
  "1969": [{ farm: { item: 1969, monster: "Bone Terror", map: A, source: "temp", pickup: 1969 } }],
});

runChainQuest(
  SLOT,
  4,
  377,
  {
    "1970": [{ farm: { item: 1970, monster: "Skeletal Warrior", map: A } }],
  },
  { choice: 0 }
);

runChainQuest(
  SLOT,
  5,
  689,
  {
    "5148": [{ farm: { item: 5148, monster: "Skeleton Warrior", map: B, source: "temp", pickup: 5148 } }],
  },
  { choice: 0 }
);
claimReward(5165, 689);

runChainQuest(
  SLOT,
  6,
  690,
  {
    "5149": [{ farm: { item: 5149, monster: "Skeleton Warrior", map: B, source: "temp", pickup: 5149 } }],
  },
  { choice: 0 }
);

runChainQuest(
  SLOT,
  7,
  691,
  {
    "5150": [{ farm: { item: 5150, monster: "Skeleton Warrior", map: B, source: "temp", pickup: 5150 } }],
  },
  { choice: 0 }
);

runChainQuest(
  SLOT,
  8,
  692,
  {
    "5151": [{ farm: { item: 5151, monster: "Undead Champion", map: B, source: "temp", pickup: 5151 } }],
  },
  { choice: 0 }
);

runChainQuest(SLOT, 9, 935, {
  "6700": [{ gather: { id: 253, map: B } }],
});

runChainQuest(SLOT, 10, 936, {
  "6701": [{ farm: { item: 6701, monster: "Blue Crystalized Undead", map: C, source: "temp", pickup: 6701 } }],
});

runChainQuest(SLOT, 11, 937, {
  "6702": [{ farm: { item: 6702, monster: "Blue Crystalized Undead", map: C, source: "temp", pickup: 6702 } }],
});

runChainQuest(SLOT, 12, 938, {
  "6703": [{ farm: { item: 6703, monster: "Crystalized Jellyfish", cell: "r5", map: C, source: "temp", pickup: 6703 } }],
});

runChainQuest(
  SLOT,
  13,
  939,
  {
    "6704": [{ farm: { item: 6704, monster: "Bone Terror", map: A, source: "temp", pickup: 6704 } }],
    "6705": [{ farm: { item: 6705, monster: "Undead Champion", map: B, source: "temp", pickup: 6705 } }],
    "6706": [{ farm: { item: 6706, monster: "Crystalized Jellyfish", cell: "r5", map: C, source: "temp", pickup: 6706 } }],
  },
  { choice: 0 }
);
claimReward(6697, 939);
claimReward(6699, 939);

runChainQuest(E_SLOT, 1, 5927, {
  "40580": [{ gather: { id: 5362, map: E } }],
  "40581": [{ farm: { item: 40581, monster: "Lava Guard", map: E, source: "temp", pickup: 40581 } }],
});

runChainQuest(E_SLOT, 2, 5928, {
  "40582": [{ farm: { item: 40582, monster: "Hot Mama", map: E, source: "temp", pickup: 40582 } }],
});

runChainQuest(SLOT, 14, 2211, {
  "12850": [{ farm: { item: 12850, monster: "Shivering Bones", cell: "Enter", map: D, source: "temp", pickup: 12850 } }],
});

runChainQuest(SLOT, 15, 2212, {
  "12852": [{ farm: { item: 12852, monster: "Icy Banshee", cell: "r2", map: D, source: "temp", pickup: 12852 } }],
  "12851": [{ gather: { id: 1286, map: D } }],
});

runChainQuest(
  SLOT,
  16,
  2213,
  {
    "12853": [{ farm: { item: 12853, monster: "Skeletal Warrior", cell: "r5", map: D, source: "temp", pickup: 12853 } }],
  },
  { choice: 0 }
);
claimReward(PICKAXE, 2213);

runChainQuest(SLOT, 17, 2214, {
  "12854": [{ gather: { id: 1287, map: D } }],
  "12855": [{ farm: { item: 12855, monster: "Glacial Horror", cell: "r5", map: D, source: "temp", pickup: 12855 } }],
});

bot.ensureItemState(PICKAXE, 1);

runChainQuest(
  SLOT,
  18,
  2215,
  {
    "12856": [{ gather: { id: 1288, map: D } }],
  },
  { choice: 0 }
);

if ((bot.questValue(SLOT) as number) >= 18 && (bot.questValue(E_SLOT) as number) >= 2) {
  bot.notify("Battle Under complete");
}
