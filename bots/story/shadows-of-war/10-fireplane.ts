/// name: Shadows of War - 10 Fireplane
/// desc: Walk the fireplanewar and shadowfireplane chapters of the Shadows of War saga up to Elius, the first half of the Tyndarius front.

const WAR = "fireplanewar";
const PLANE = "shadowfireplane";
const LAST = 8144;

// Slot 409, values 1–19. Three links pay a resource row and the rest pay
// nothing, so only those three take a choice.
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

const SOLDIER = "Shadowflame Soldier";
const ONSLAUGHT = "Shadefire Onslaught";
const ELEMENTAL = "Shadefire Elemental";
const LIVING = "Living Shadowflame";

const STEPS: Step[] = [
  { quest: 8125, reward: true, legs: [{ item: 61596, qty: 5, monster: SOLDIER, map: WAR }] },
  { quest: 8126, reward: true, legs: [{ item: 61597, qty: 3, monster: SOLDIER, map: WAR }] },
  { quest: 8127, legs: [{ item: 61598, qty: 5, monster: ONSLAUGHT, map: WAR }] },
  { quest: 8128, legs: [{ item: 61599, qty: 5, monster: SOLDIER, map: WAR }] },
  {
    // Fanning the Flames: the map fires pay the restored elemental, the soldiers
    // the battles.
    quest: 8129,
    legs: [
      { item: 61601, qty: 5, gather: 8523, map: WAR },
      { item: 61600, qty: 5, monster: SOLDIER, map: WAR },
    ],
  },
  { quest: 8130, legs: [{ item: 61602, qty: 10, monster: ONSLAUGHT, map: WAR }] },
  {
    quest: 8131,
    reward: true,
    legs: [{ item: 61603, qty: 1, monster: "ShadowClaw", map: WAR, timeout: 900 }],
  },
  { quest: 8132, legs: [{ item: 61604, qty: 5, monster: ELEMENTAL, map: WAR }] },
  {
    // Cure the Fire: the map crystals cure, the shadowflame is what is removed.
    quest: 8133,
    legs: [
      { item: 61606, qty: 5, gather: 8524, map: WAR },
      { item: 61605, qty: 5, monster: LIVING, map: WAR },
    ],
  },
  { quest: 8134, legs: [{ item: 61607, qty: 5, monster: LIVING, map: WAR }] },
  {
    quest: 8135,
    legs: [{ item: 61608, qty: 1, monster: "ShadowFlame Phedra", map: WAR, timeout: 900 }],
  },
  { quest: 8136, legs: [{ item: 61808, qty: 6, monster: LIVING, map: PLANE }] },
  { quest: 8137, legs: [{ item: 61809, qty: 5, gather: 8544, map: PLANE }] },
  { quest: 8138, legs: [{ item: 61810, qty: 4, monster: "Onslaught Knight", map: PLANE }] },
  { quest: 8139, legs: [{ item: 61811, qty: 1, gather: 8542, map: PLANE }] },
  {
    // Destroy the Barrier: the map item is the barrier itself, the two kills are
    // the wing and the summoner, both in r6.
    quest: 8140,
    legs: [
      { item: 61814, qty: 1, gather: 8543, map: PLANE },
      { item: 61813, qty: 2, monster: "Shadow Wing", map: PLANE, cell: "r6", timeout: 900 },
      { item: 61812, qty: 1, monster: "Shadowfire Summoner", map: PLANE, cell: "r6", timeout: 900 },
    ],
  },
  {
    quest: 8141,
    legs: [
      { item: 61816, qty: 5, monster: "Shadowfire Corporal", map: PLANE },
      { item: 61815, qty: 5, monster: "Onslaught Knight", map: PLANE },
    ],
  },
  { quest: 8142, legs: [{ item: 61817, qty: 6, monster: "Shadowfire Tiger", map: PLANE }] },
  { quest: 8143, legs: [{ item: 61818, qty: 10, monster: "Shadowfire Corporal", map: PLANE }] },
  {
    quest: 8144,
    legs: [{ item: 61819, qty: 1, monster: "Elius", map: PLANE, timeout: 1800 }],
  },
];

// A chapter that is already walked is not a failure, and a run that exits in a
// second without printing anything reads like one: say which last quest closed it.
if (bot.quest(LAST).done()) bot.notify("Shadows of War - 10 Fireplane: already complete (quest " + LAST + ")");

if (!bot.quest(LAST).done()) {
  for (const step of STEPS) {
    if (bot.quest(step.quest).done()) continue;

    const handlers: QuestPlanHandlers = {};
    for (const leg of step.legs) {
      handlers[String(leg.item)] = [
        leg.gather !== undefined
          ? { gather: { id: leg.gather, map: leg.map ?? WAR, qty: leg.qty } }
          : {
              farm: {
                item: leg.item,
                monster: leg.monster,
                map: leg.map ?? WAR,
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
    stopRun("fireplane: chapter walked and quest " + LAST + " is not done — its one leg is Elius in " + PLANE);
  }
  bot.notify("Shadows of War: fireplane chapters complete, the fire invasion is open");
}
