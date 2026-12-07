/// name: Celestial Arena
/// desc: Walk the Celestial Arena chain through its arena B, C and D floors to Aranx, which unlocks the Celestial Challenger and Celestial Champion merge shops.

const ARENA_B = "celestialarenab";
const ARENA_C = "celestialarenac";
const ARENA_D = "celestialarenad";
const LAST = 6042;

// Every link is one temp drop, and the drop is keyed by its own id rather than
// its name: some are named for a monster that is not the one that pays them
// (6017 is the Ring Guardian's fight and pays a Shurpu drop).
// The D floor is one room with its own r2…r10 cells, taken in chain order.
type Step = { quest: number; map: string; monster: string; item: number; cell?: string; timeout?: number };

const STEPS: Step[] = [
  { quest: 6013, map: ARENA_B, monster: "Slork Construct", item: 41413 },
  { quest: 6014, map: ARENA_B, monster: "Azkorath Construct", item: 41414 },
  { quest: 6015, map: ARENA_B, monster: "Blessed Inquisitor", item: 41415 },
  { quest: 6016, map: ARENA_B, monster: "Lich Ravager Construct", item: 41416 },
  { quest: 6017, map: ARENA_B, monster: "Ring Guardian Construct", item: 41417 },
  { quest: 6018, map: ARENA_B, monster: "Serepthys Construct", item: 41418 },
  { quest: 6019, map: ARENA_B, monster: "Yaomo Construct", item: 41419 },
  { quest: 6020, map: ARENA_B, monster: "Cerberus Construct", item: 41420 },
  { quest: 6021, map: ARENA_B, monster: "Infernal Warrior Construct", item: 41421 },
  { quest: 6022, map: ARENA_B, monster: "Infernal Warlord Construct", item: 41422 },
  { quest: 6023, map: ARENA_C, monster: "Conquest Construct", item: 41423 },
  { quest: 6024, map: ARENA_C, monster: "War Construct", item: 41424 },
  { quest: 6025, map: ARENA_C, monster: "Death Construct", item: 41425 },
  { quest: 6026, map: ARENA_C, monster: "Famine Construct", item: 41426 },
  { quest: 6027, map: ARENA_C, monster: "Diabolical Warlord Construct", item: 41427 },
  { quest: 6028, map: ARENA_C, monster: "Undead Raxgore Construct", item: 41428 },
  { quest: 6029, map: ARENA_C, monster: "Blessed Karok", item: 41429 },
  { quest: 6030, map: ARENA_C, monster: "Kezeroth Construct", item: 41430 },
  { quest: 6031, map: ARENA_C, monster: "Shadow Lord Construct", item: 41431 },
  { quest: 6032, map: ARENA_C, monster: "Desolich Construct", item: 41432 },
  { quest: 6033, map: ARENA_D, monster: "Queen of Hope", item: 41433, timeout: 900 },
  { quest: 6034, map: ARENA_D, monster: "Malxas Construct", item: 41434, cell: "r2", timeout: 900 },
  { quest: 6035, map: ARENA_D, monster: "Blessed Gladius", item: 41435, cell: "r3", timeout: 900 },
  { quest: 6036, map: ARENA_D, monster: "High Celestial Priest", item: 41436, cell: "r4", timeout: 900 },
  { quest: 6037, map: ARENA_D, monster: "Blessed Enfield", item: 41437, cell: "r5", timeout: 900 },
  { quest: 6038, map: ARENA_D, monster: "Avatar of Spirits", item: 41438, cell: "r6", timeout: 900 },
  { quest: 6039, map: ARENA_D, monster: "Avatar of Time", item: 41439, cell: "r7", timeout: 900 },
  { quest: 6040, map: ARENA_D, monster: "Avatar of Life", item: 41440, cell: "r8", timeout: 900 },
  { quest: 6041, map: ARENA_D, monster: "Fallen Abezeth", item: 41441, cell: "r9", timeout: 1800 },
  { quest: 6042, map: ARENA_D, monster: "Aranx", item: 41442, cell: "r10", timeout: 1800 },
];

// The merge shops stay locked until the last link is done, so that is the guard.
if (!bot.quest(LAST).done()) {
  for (const step of STEPS) {
    // Slot 249 is one ladder of repeatables: no link ever reads as completed,
    // so without this guard a second run restarts the story from 6013. `done()`
    // is the ladder check — slot value at or past this link's rung.
    if (bot.quest(step.quest).done()) continue;

    bot.questPlan(step.quest, {
      [String(step.item)]: [
        {
          farm: {
            item: step.item,
            monster: step.monster,
            map: step.map,
            cell: step.cell,
            source: "temp",
            timeout: step.timeout,
          },
        },
      ],
    });
  }

  bot.notify("Celestial Arena: Aranx down, the arena shops are open");
}
