/// name: Shadows of War - 08 DarkAlly
/// desc: Walk the DarkAlly chapter of the Shadows of War saga through the Underfiend, which opens darkally's own quests and Yami's Dark Wisps.

const MAP = "darkally";
const CELL = "r2";
const LAST = 7428;

// Shred the Shadows (7423) is the one link whose drop is not a named farm: the
// reference pins the source by MonMapID (4452) in r2 and attacks that instance.
// The room does not always assign that id, and a farm that is handed an id the
// room does not list fails the whole run on the spot ("farm found no #4452 in
// cell r2"), which is the NO_TARGET this file used to stop on. So the round is
// fought as a wildcard kill in the cell the reference stands in: whatever spawns
// there is the thing whose death pays the shard.
const SHATTER = 7423;
const SHARD = 53856;
const SHARD_WANT = 9;
const ROUND = 10;
const STALL_ROUNDS = 40;

// Slot 347, values 1–10: every link reads the chain slot, so a stopped run
// resumes at the first unfinished one. No link has a reward list, so none has a
// choice to make.
// Every qty here is the requirement's own count, read from the quest data, so a
// gather and a farm leg are declared the same way.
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

const SHADOW = "Shadow";
const GOLEM = "Underworld Golem";
const MAKAI = "Dark Makai";
const DEFECTOR = "Legion Defector";
const PYROMANCER = "Frozen Pyromancer";
const UNDERFIEND = "Underfiend";

const STEPS: Step[] = [
  {
    quest: 7419,
    legs: [
      { item: 53850, qty: 6, gather: 7179, map: MAP },
      { item: 53849, qty: 10, monster: SHADOW, map: MAP, cell: CELL },
    ],
  },
  {
    quest: 7420,
    legs: [
      { item: 53852, qty: 8, monster: GOLEM, map: MAP },
      { item: 53851, qty: 8, monster: GOLEM, map: MAP },
    ],
  },
  {
    quest: 7421,
    legs: [
      { item: 53853, qty: 1, gather: 7180, map: MAP },
      { item: 53854, qty: 8, gather: 7181, map: MAP },
    ],
  },
  {
    quest: 7422,
    legs: [{ item: 53855, qty: 10, monster: MAKAI, map: MAP, cell: CELL }],
  },
  {
    quest: 7424,
    legs: [
      { item: 53857, qty: 10, monster: DEFECTOR, map: MAP },
      { item: 53858, qty: 5, monster: DEFECTOR, map: MAP },
    ],
  },
  {
    quest: 7425,
    legs: [{ item: 53859, qty: 1, monster: PYROMANCER, map: MAP, timeout: 900 }],
  },
  {
    quest: 7426,
    legs: [{ item: 53860, qty: 8, monster: GOLEM, map: MAP }],
  },
  {
    quest: 7427,
    legs: [{ item: 53861, qty: 1, gather: 7182, map: MAP }],
  },
  {
    quest: 7428,
    legs: [{ item: 53862, qty: 1, monster: UNDERFIEND, map: MAP, timeout: 900 }],
  },
];


function shards(): number {
  return (bot.itemState(SHARD) as { qty: number }).qty;
}

function shredShadows(): void {
  const quest = bot.quest(SHATTER);
  if (quest.done()) return;
  if (quest.active() !== true) quest.accept();

  let rounds = 0;
  let before = shards();
  while (shards() < SHARD_WANT) {
    if (rounds >= STALL_ROUNDS) {
      stopRun(
        "darkally: Shred the Shadows is at " +
          shards() +
          "/" +
          SHARD_WANT +
          " shards after " +
          STALL_ROUNDS +
          " rounds in " +
          CELL +
          " — the shard's source did not spawn there"
      );
    }
    bot.travel(MAP, CELL, "Left");
    bot.kill({ monster: "*", count: ROUND });
    if (shards() > before) {
      rounds = 0;
      before = shards();
    } else {
      rounds += 1;
    }
  }

  if (quest.ready() !== true) {
    stopRun("darkally: the " + SHARD_WANT + " shards are held and Shred the Shadows will not take them");
  }
  quest.turnIn();
}

// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Shadows of War - 08 DarkAlly: already complete (quest " + LAST + ")");

if (!bot.quest(LAST).done()) {
  for (const step of STEPS) {
    if (bot.quest(step.quest).done()) continue;
    if (step.quest === SHATTER) {
      shredShadows();
      continue;
    }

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
      "darkally: chapter walked and quest " +
        LAST +
        " is not done — its one leg is " +
        UNDERFIEND +
        " in " +
        MAP
    );
  }
  bot.notify("Shadows of War: DarkAlly complete, darkally's quests are open");
}
