/// name: Shadows of War - 11 FireInvasion
/// desc: Walk the fireinvasion chapter of the Shadows of War saga from Elementary Defense to Fire Fighting, the middle of the Tyndarius front.

const MAP = "fireinvasion";
const LAST = 8192;

// Slot 409, values 20–32. Only Fire Fighting pays a row, so only it takes a
// choice.
type Leg = {
  item: number;
  qty: number;
  monster?: string;
  map?: string;
  cell?: string;
  gather?: number;
  timeout?: number;
};
type Step = { quest: number; legs: Leg[]; reward?: boolean };

const KNIGHT = "Onslaught Knight";
const TIGER = "Shadowfire Tiger";

const STEPS: Step[] = [
  { quest: 8179, legs: [{ item: 62321, qty: 10, monster: KNIGHT, map: MAP }] },
  {
    // Tiger Burning Bright: the pits are map items, the tigers the kills.
    quest: 8180,
    legs: [
      { item: 62322, qty: 3, gather: 8728, map: MAP },
      { item: 62323, qty: 10, monster: TIGER, map: MAP },
    ],
  },
  { quest: 8181, legs: [{ item: 62324, qty: 1, monster: "Shadefire Cavalry", map: MAP }] },
  { quest: 8182, legs: [{ item: 62325, qty: 10, monster: "Shadowfire Corporal", map: MAP }] },
  {
    // Light up the Night: the lights are map items, the elementals the kills.
    quest: 8183,
    legs: [
      { item: 62326, qty: 6, gather: 8729, map: MAP },
      { item: 62327, qty: 7, monster: "Shadefire Elemental", map: MAP },
    ],
  },
  { quest: 8184, legs: [{ item: 62328, qty: 1, monster: "Shadefire Major", map: MAP }] },
  {
    // Darkness in Swordhaven: the reference pins both rooms, because the
    // elementals only come from the top of r8 and the tigers from r7.
    quest: 8185,
    legs: [
      { item: 62329, qty: 7, monster: "Shadefire Elemental", map: MAP, cell: "r8" },
      { item: 62330, qty: 7, monster: TIGER, map: MAP, cell: "r7" },
    ],
  },
  { quest: 8186, legs: [{ item: 62331, qty: 10, monster: "Living Shadowflame", map: MAP }] },
  {
    quest: 8187,
    legs: [{ item: 62332, qty: 1, monster: "Shadefire Colonel", map: MAP, timeout: 900 }],
  },
  { quest: 8188, legs: [{ item: 62333, qty: 10, monster: "Living Shadowflame", map: MAP }] },
  { quest: 8189, legs: [{ item: 62334, qty: 10, monster: KNIGHT, map: MAP }] },
  {
    quest: 8190,
    legs: [{ item: 62335, qty: 3, monster: "Shadefire General", map: MAP, timeout: 1800 }],
  },
  {
    quest: 8191,
    legs: [{ item: 62336, qty: 1, monster: "Shadowflame Kyron", map: MAP, timeout: 900 }],
  },
  {
    quest: 8192,
    reward: true,
    legs: [
      { item: 62337, qty: 15, monster: "Living Shadowflame", map: MAP },
      { item: 62338, qty: 3, monster: "Shadefire Cavalry", map: MAP },
    ],
  },
];

// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Shadows of War - 11 FireInvasion: already complete (quest " + LAST + ")");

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
                source: "temp",
                timeout: leg.timeout,
              },
            },
      ];
    }

    if (step.reward) bot.questPlan(step.quest, handlers, { choice: 0 });
    else bot.questPlan(step.quest, handlers);
  }

  if (!bot.quest(LAST).done()) {
    stopRun("fire invasion: chapter walked and quest " + LAST + " is not done — its last legs are " + KNIGHT + " and the cavalry in " + MAP);
  }
  bot.notify("Shadows of War: fire invasion complete, war training is open");
}
