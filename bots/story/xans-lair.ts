/// name: Xan's Lair
/// desc: Complete the Xan's Lair saga: the volcano, Xan Town and the Shurpu cave, through Face Xan.

const SLOT = 53;
const VOLCANO = "volcano";
const TOWN = "xantown";
const CAVE = "xancave";

/// `runChainQuest(slot, value, quest, handlers, opts?)`: one quest of a chain
/// slot, skipped once the slot has reached its value. The quests run in chain
/// order, so the slot is always at `value - 1` by the time one is taken.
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

// Volcano, levels 1-20 (1242-1261): clues from the imps, golems and elementals
// and the map items (526-533) Skua's `Volcano` clicks.
runChainQuest(SLOT, 1, 1242, {
  "8970": [{ farm: { item: 8970, monster: "Lava Golem", map: VOLCANO, source: "temp", pickup: 8970 } }],
});
runChainQuest(SLOT, 2, 1243, {
  "8971": [{ gather: { id: 526, map: VOLCANO, qty: 3 } }],
  "8972": [{ farm: { item: 8972, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8972 } }],
});
runChainQuest(SLOT, 3, 1244, {
  "8973": [{ farm: { item: 8973, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8973 } }],
});
runChainQuest(SLOT, 4, 1245, {
  "8974": [{ gather: { id: 527, map: VOLCANO, qty: 8 } }],
  "8975": [{ farm: { item: 8975, monster: "Lava Golem", map: VOLCANO, source: "temp", pickup: 8975 } }],
});
runChainQuest(SLOT, 5, 1246, {
  "8976": [{ farm: { item: 8976, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8976 } }],
});
runChainQuest(SLOT, 6, 1247, {
  "8977": [{ farm: { item: 8977, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8977 } }],
});
runChainQuest(SLOT, 7, 1248, {
  "8978": [{ gather: { id: 528, map: VOLCANO, qty: 12 } }],
});
runChainQuest(SLOT, 8, 1249, {
  "8979": [{ farm: { item: 8979, monster: "Flamethrower Dwakel", map: VOLCANO, source: "temp", pickup: 8979 } }],
});
runChainQuest(SLOT, 9, 1250, {
  "8980": [{ gather: { id: 529, map: VOLCANO, qty: 8 } }],
  "8981": [{ farm: { item: 8981, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8981 } }],
});
runChainQuest(SLOT, 10, 1251, {
  "8982": [{ farm: { item: 8982, monster: "Flamethrower Dwakel", map: VOLCANO, source: "temp", pickup: 8982 } }],
});
runChainQuest(SLOT, 11, 1252, {
  "8983": [{ gather: { id: 530, map: VOLCANO, qty: 10 } }],
  "8984": [{ farm: { item: 8984, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8984 } }],
});
runChainQuest(SLOT, 12, 1253, {
  "8985": [{ farm: { item: 8985, monster: "Flame Elemental", map: VOLCANO, source: "temp", pickup: 8985 } }],
});
runChainQuest(SLOT, 13, 1254, {
  "8986": [{ gather: { id: 531, map: VOLCANO, qty: 12 } }],
});
runChainQuest(SLOT, 14, 1255, {
  "8987": [{ farm: { item: 8987, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8987 } }],
});
runChainQuest(SLOT, 15, 1256, {
  "8988": [{ farm: { item: 8988, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8988 } }],
});
runChainQuest(SLOT, 16, 1257, {
  "8989": [{ gather: { id: 532, map: VOLCANO, qty: 10 } }],
});
runChainQuest(SLOT, 17, 1258, {
  "8990": [{ farm: { item: 8990, monster: "Flamethrower Dwakel", map: VOLCANO, source: "temp", pickup: 8990 } }],
});
runChainQuest(SLOT, 18, 1259, {
  "8991": [{ farm: { item: 8991, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8991 } }],
});
runChainQuest(SLOT, 19, 1260, {
  "8992": [{ gather: { id: 533, map: VOLCANO, qty: 6 } }],
  "8993": [{ farm: { item: 8993, monster: "Fire Imp", map: VOLCANO, source: "temp", pickup: 8993 } }],
});
runChainQuest(SLOT, 20, 1261, {
  "8994": [{ farm: { item: 8994, monster: "Magman", map: VOLCANO, source: "temp", pickup: 8994 } }],
});

// Xan Town (1733-1740): Andesi's and Scoria's quests, then Xan himself. The
// town is aggro wall to wall, so Xan's room is pinned the way archpaladin pins it.
runChainQuest(SLOT, 21, 1733, {
  "11321": [{ gather: { id: 922, map: TOWN } }],
});
runChainQuest(SLOT, 22, 1734, {
  "11322": [{ farm: { item: 11322, monster: "Fire Imp", map: TOWN, source: "temp", pickup: 11322 } }],
});
runChainQuest(SLOT, 23, 1735, {
  "11323": [{ farm: { item: 11323, monster: "Fire Imp", map: TOWN, source: "temp", pickup: 11323 } }],
});
runChainQuest(SLOT, 24, 1736, {
  "11324": [{ farm: { item: 11324, monster: "Fire Imp", map: TOWN, source: "temp", pickup: 11324 } }],
});
runChainQuest(SLOT, 25, 1737, {
  "11325": [{ gather: { id: 923, map: TOWN, qty: 4 } }],
});
runChainQuest(SLOT, 26, 1738, {
  "11326": [{ gather: { id: 924, map: TOWN } }],
});
runChainQuest(SLOT, 27, 1739, {
  "11327": [{ gather: { id: 925, map: TOWN } }],
});
runChainQuest(SLOT, 28, 1740, {
  "11328": [{ farm: { item: 11328, monster: "Xan", map: TOWN, cell: "r8", pad: "Left", source: "temp", pickup: 11328 } }],
});

// The Shurpu cave (2151-2157): the sealed library, the lock, the goblins, the
// guardian and Face Xan. The guardian's cell stays shut until Crossing Over
// (2155) is done, and the chain order gets there first.
runChainQuest(SLOT, 29, 2151, {
  "12568": [{ gather: { id: 1220, map: CAVE } }],
});
runChainQuest(SLOT, 30, 2152, {
  "12569": [{ farm: { item: 12569, monster: "Lava Goblin", map: CAVE, source: "temp", pickup: 12569 } }],
});
runChainQuest(SLOT, 31, 2153, {
  "12570": [{ gather: { id: 1221, map: CAVE } }],
});
runChainQuest(SLOT, 32, 2154, {
  "12571": [{ farm: { item: 12571, monster: "Lava Goblin", map: CAVE, source: "temp", pickup: 12571 } }],
});
runChainQuest(SLOT, 33, 2155, {
  "12572": [{ farm: { item: 12572, monster: "Lava Goblin", map: CAVE, source: "temp", pickup: 12572 } }],
  "12573": [{ farm: { item: 12573, monster: "Lava Goblin", map: CAVE, source: "temp", pickup: 12573 } }],
  "12574": [{ gather: { id: 1223, map: CAVE, qty: 8 } }],
});
runChainQuest(SLOT, 34, 2156, {
  "12575": [{ farm: { item: 12575, monster: "Shurpu Ring Guardian", map: CAVE, source: "temp", pickup: 12575 } }],
});
runChainQuest(SLOT, 35, 2157, {
  "12576": [{ gather: { id: 1222, map: CAVE } }],
});

bot.notify("Xan's Lair complete");
