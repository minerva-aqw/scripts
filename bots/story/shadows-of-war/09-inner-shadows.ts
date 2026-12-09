/// name: Shadows of War - 09 InnerShadows
/// desc: Walk the InnerShadows chapter of the Shadows of War saga through Krahen, the chain the Tyndarius front sits on top of.

const MAP = "innershadows";
const LAST = 7472;

// Slot 350, values 1–12: every link reads the chain slot, so a stopped run
// resumes at the first unfinished one. No link has a reward list, so none has a
// choice to make.
type Leg = {
  item: number;
  qty: number;
  monster?: string;
  map?: string;
  cell?: string;
  id?: number;
  gather?: number;
  timeout?: number;
};
type Step = { quest: number; legs: Leg[] };

const MINION = "Infected Minion";
const SHADOW = "Shadow";
const CROW = "Shadowcrow";
const SCYTHE = "Shadow ShadowScythe";
const SPITTER = "ShadowSpitter";
const KRAHEN = "Krahen";

const STEPS: Step[] = [
  {
    // Gather the Shadows
    quest: 7461,
    legs: [{ item: 54338, qty: 10, monster: MINION, map: MAP }],
  },
  {
    // Dusty Boost
    quest: 7462,
    legs: [
      { item: 54340, qty: 1, gather: 7271, map: MAP },
      { item: 54339, qty: 8, monster: MINION, map: MAP },
    ],
  },
  {
    // Defeat my Minions
    quest: 7463,
    legs: [{ item: 54341, qty: 10, monster: MINION, map: MAP }],
  },
  {
    // Pass the Portal
    quest: 7464,
    legs: [{ item: 54342, qty: 1, gather: 7272, map: MAP }],
  },
  {
    // We Need to See
    quest: 7465,
    legs: [{ item: 54343, qty: 8, gather: 7273, map: MAP }],
  },
  {
    // Stop the Crows
    quest: 7466,
    legs: [{ item: 54344, qty: 10, monster: CROW, map: MAP }],
  },
  {
    // Convert the Shadowscythe
    quest: 7467,
    legs: [{ item: 54345, qty: 8, monster: SCYTHE, map: MAP, timeout: 900 }],
  },
  {
    // Feed the Doomblade
    quest: 7468,
    legs: [{ item: 54346, qty: 10, monster: MINION, map: MAP }],
  },
  {
    // Speak to the Ghosts
    quest: 7469,
    legs: [{ item: 54347, qty: 5, gather: 7274, map: MAP }],
  },
  {
    // Gather Spell Reagents
    quest: 7470,
    legs: [
      { item: 54348, qty: 7, monster: SPITTER, map: MAP },
      { item: 54349, qty: 7, monster: CROW, map: MAP },
    ],
  },
  {
    // Follow the Trail
    quest: 7471,
    legs: [{ item: 54350, qty: 5, gather: 7275, map: MAP }],
  },
  {
    // Defeat Krahen
    quest: 7472,
    legs: [{ item: 54351, qty: 1, monster: KRAHEN, map: MAP, timeout: 1800 }],
  },
];

// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Shadows of War - 09 InnerShadows: already complete (quest " + LAST + ")");

if (!bot.quest(LAST).done()) {
  for (const step of STEPS) {
    if (bot.quest(step.quest).done()) continue;

    const handlers: QuestPlanHandlers = {};
    for (const leg of step.legs) {
      handlers[String(leg.item)] = [
        leg.gather !== undefined
          ? { gather: { id: leg.gather, map: leg.map ?? MAP, qty: leg.qty } }
          : {
              farm: {
                item: leg.item,
                monster: leg.monster,
                map: leg.map ?? MAP,
                cell: leg.cell,
                id: leg.id,
                source: "temp",
                timeout: leg.timeout,
              },
            },
      ];
    }

    bot.questPlan(step.quest, handlers);
  }

  if (!bot.quest(LAST).done()) {
    stopRun(
      "inner shadows: chapter walked and quest " + LAST + " is not done — its one leg is " + KRAHEN + " in " + MAP
    );
  }
  bot.notify("Shadows of War: InnerShadows complete, the Tyndarius chain is open");
}
