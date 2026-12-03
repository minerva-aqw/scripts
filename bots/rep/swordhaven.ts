/// name: Swordhaven reputation
/// desc: Farm the seven Swordhaven castle repeatables until the faction reaches rank 10.

const MAP = "castle";
const TARGET = 10;

// The seven repeatables the reference takes together, in its own order. Each
// entry pairs a live requirement ItemID with the castle monster that drops it;
// all of them land in the temp inventory.
const QUESTS: { id: number; reqs: { item: number; monster: string }[] }[] = [
  {
    id: 3065, // Boy Fiends and Ghoul Fiends
    reqs: [
      { item: 19062, monster: "Dungeon Fiend" }, // Dungeon Fiend Hair Bow
      { item: 19063, monster: "Dungeon Fiend" }, // Dungeon Fiend Bow Tie
    ],
  },
  {
    id: 3066, // Arachnid Eradication
    reqs: [{ item: 19064, monster: "Castle Spider" }], // Eradicated Arachnid
  },
  {
    id: 3067, // Apparition Nation
    reqs: [{ item: 19065, monster: "Castle Wraith" }], // Castle Wraith Defeated
  },
  {
    id: 3070, // Helping Hands for Armors
    reqs: [
      { item: 19072, monster: "Castle Wraith" }, // Castle Wraith Wool
      { item: 19073, monster: "Gargoyle" }, // Gargoyle Gems
      { item: 19070, monster: "Castle Spider" }, // Castle Spider Silk Yarn
      { item: 19071, monster: "Dungeon Fiend" }, // Dungeon Fiend Textiles
    ],
  },
  {
    id: 3085, // The Strongest Thread
    reqs: [{ item: 19074, monster: "Castle Spider" }], // Castle Spider Silk
  },
  {
    id: 3086, // No Time For Blacksmiths
    reqs: [{ item: 19234, monster: "Gargoyle" }], // Stony Plating
  },
  {
    id: 3087, // The Haunting of Swordhaven
    reqs: [{ item: 19254, monster: "Castle Wraith" }], // Jarred Wraith
  },
];

// A faction the character has never gained is absent from the table until its
// first turn-in, so absence is rank 0 in the bot that earns it.
function readRep(): { rank: number; rep: number } {
  const record = bot.rep("Swordhaven") as { found: boolean; rank: number; rep: number };
  return record.found ? { rank: record.rank, rep: record.rep } : { rank: 0, rep: 0 };
}

// One quest's requirements, keyed by the live requirement ItemID. No reward
// choice: these quests pay reputation and gold, not an item pick.
function runQuest(quest: { id: number; reqs: { item: number; monster: string }[] }): void {
  const handlers: Record<string, unknown> = {};
  for (const req of quest.reqs) {
    handlers[String(req.item)] = [
      { farm: { item: req.item, monster: req.monster, map: MAP, source: "temp" } },
    ];
  }
  bot.questPlan(quest.id, handlers);
}

let rank = readRep().rank;

if (rank >= TARGET) {
  bot.notify("Swordhaven reputation: already rank " + rank);
} else {
  bot.travel(MAP);
  let rep = readRep().rep;
  while (rank < TARGET) {
    const before = rep;
    for (const quest of QUESTS) runQuest(quest);
    const now = readRep();
    rank = now.rank;
    rep = now.rep;
    // One full cycle turns in every quest, so flat reputation is a stuck run,
    // not a slow one.
    if (rep <= before) {
      throw new Error(
        "swordhaven reputation: a full quest cycle gained no reputation, still rank " + rank
      );
    }
  }
  bot.notify("Swordhaven reputation reached rank " + rank);
}
