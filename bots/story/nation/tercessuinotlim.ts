/// name: Tercessuinotlim
/// desc: Walk the Tercessuinotlim chain from Jadzia's Starting off Small through The Wanderer's Words, which opens the Dark Makai and the rest of the map's quests.

const LAST = 8474;

// Every link shares slot 440, values 1–6, so a stopped run resumes at the first
// unfinished one instead of walking the chapter from Jadzia again.
// The first five pay one Abyssal Lore Scrap row; The Wanderer's Words has no
// reward list at all, so it is the only link with no choice to make.
type Leg = {
  item: number;
  monster: string;
  map: string;
  cell?: string;
  id?: number;
  timeout?: number;
};
type Step = { quest: number; choice: number; legs: Leg[] };

const STEPS: Step[] = [
  {
    quest: 8469,
    choice: 0,
    legs: [
      { item: 67239, monster: "Dark Makai", map: "tercessuinotlim" },
      { item: 67240, monster: "Chaorrupted Moglin", map: "chaoslab" },
      { item: 67241, monster: "RedDeath Moglin", map: "reddeath" },
      { item: 67242, monster: "Swamp Wraith", map: "reddeath" },
    ],
  },
  {
    quest: 8470,
    choice: 0,
    legs: [
      { item: 67243, monster: "Revontheus", map: "underworld", timeout: 900 },
      { item: 67244, monster: "Bloodfiend", map: "underworld" },
      { item: 67245, monster: "Dreadfiend of Nulgath", map: "underworld" },
      { item: 67246, monster: "Dilligas", map: "underworld", timeout: 900 },
      { item: 67247, monster: "Klunk", map: "underworld", timeout: 900 },
    ],
  },
  {
    quest: 8471,
    choice: 0,
    legs: [
      { item: 67248, monster: "Chaos Queen Beleen", map: "pastelia", timeout: 900 },
      { item: 67249, monster: "Happy Cloud", map: "pastelia" },
      { item: 67250, monster: "Cutie Makai", map: "pastelia" },
      { item: 67251, monster: "Cutie Grumbley", map: "sewerpink" },
    ],
  },
  {
    quest: 8472,
    choice: 0,
    legs: [
      { item: 67252, monster: "Dirtlicker", map: "fiendshard", timeout: 900 },
      { item: 67253, monster: "Death's Head", map: "citadel", timeout: 900 },
      { item: 67254, monster: "CaesarisTheDark", map: "shadowblast", timeout: 900 },
      { item: 67255, monster: "Skew", map: "quibblehunt", timeout: 900 },
      { item: 67256, monster: "Crag and Bamboozle", map: "shadowblast", timeout: 1800 },
      { item: 67257, monster: "Grimlord Boss", map: "shadowblast", timeout: 1800 },
      { item: 67258, monster: "Void Monk", map: "tercessuinotlim" },
    ],
  },
  {
    quest: 8473,
    choice: 0,
    legs: [
      { item: 67259, monster: "Fiend Shard", map: "fiendshard", cell: "r8" },
      // The r9 shard is one fixed spawn the reference pins by MonMapID, so the
      // id carries it and the name stays "*": the map's own monster list is
      // where that name would come from, and it is not in the quest data.
      { item: 67260, monster: "*", map: "fiendshard", cell: "r9", id: 15 },
      { item: 67261, monster: "RogueFiend", map: "quibblehunt" },
    ],
  },
  {
    quest: 8474,
    choice: -1,
    legs: [
      { item: 67262, monster: "Dai Tengu", map: "hachiko", timeout: 900 },
      { item: 67263, monster: "Kitsune", map: "kitsune", cell: "Boss", timeout: 900 },
      { item: 67264, monster: "Taro Blademaster", map: "tercessuinotlim", timeout: 900 },
    ],
  },
];

// Doomvault and the tower drop their monster lists late, and the shadowblast
// pair are raid-scale: a per-fight ceiling is declared on those, never raised
// for the whole chapter.
if (!bot.quest(LAST).done()) {
  for (const step of STEPS) {
    if (bot.quest(step.quest).done()) continue;

    const handlers: QuestPlanHandlers = {};
    for (const leg of step.legs) {
      handlers[String(leg.item)] = [
        {
          farm: {
            item: leg.item,
            monster: leg.monster,
            map: leg.map,
            cell: leg.cell,
            id: leg.id,
            source: "temp",
            timeout: leg.timeout,
          },
        },
      ];
    }

    if (step.choice >= 0) bot.questPlan(step.quest, handlers, { choice: step.choice });
    else bot.questPlan(step.quest, handlers);
  }

  bot.notify("Tercessuinotlim: chain walked, the Dark Makai are open");
}
