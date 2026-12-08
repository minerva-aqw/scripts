/// name: ThirdSpell
/// desc: Walk the ThirdSpell chain from Breakfast With... Brains? through Mother Knows The Sun for the Heart of the Sun. The two links after it are not walked: they spend the heart again.

const HEART = 30903;
const MAP = "thirdspell";
const FARM = "doomwood";
const LEVEL = 60;

// The chain has no quest slot, so progress is read from the tokens it passes
// forward: each link eats the previous token and pays the next one, so holding
// a reward means every link before it is done.
type Step = { quest: number; reward: number; choice: number; handlers: QuestPlanHandlers };

const PHOENIX = "Mana Phoenix";
const SOLAR = "Great Solar Elemental";
const LIVING = "Living Fire";
const LIVING_CELL = "r12";

const STEPS: Step[] = [
  {
    quest: 4474,
    reward: 30853,
    choice: 0,
    handlers: {
      "30835": [{ farm: { item: 30835, monster: "Doomwood Treeant", map: FARM, source: "temp" } }],
    },
  },
  {
    quest: 4475,
    reward: 30854,
    choice: 0,
    handlers: {
      "30836": [{ farm: { item: 30836, monster: PHOENIX, map: MAP, source: "temp" } }],
    },
  },
  {
    quest: 4476,
    reward: 30855,
    choice: 0,
    handlers: {
      "30837": [{ farm: { item: 30837, monster: PHOENIX, map: MAP, source: "temp" } }],
    },
  },
  {
    quest: 4477,
    reward: 30856,
    choice: 0,
    handlers: {
      "30838": [{ gather: { id: 3668, map: MAP, qty: 10 } }],
    },
  },
  {
    quest: 4478,
    reward: 30857,
    choice: 0,
    handlers: {
      "30839": [{ farm: { item: 30839, monster: PHOENIX, map: MAP, source: "temp" } }],
    },
  },
  {
    quest: 4479,
    reward: 30858,
    choice: 0,
    handlers: {
      "30840": [{ farm: { item: 30840, monster: PHOENIX, map: MAP, source: "temp" } }],
    },
  },
  {
    quest: 4480,
    reward: 30859,
    choice: 0,
    handlers: {
      "30841": [{ gather: { id: 3671, map: MAP, qty: 1 } }],
    },
  },
  {
    quest: 4481,
    reward: 30860,
    choice: 0,
    handlers: {
      "30894": [{ gather: { id: 3675, map: MAP, qty: 1 } }],
    },
  },
  {
    quest: 4482,
    reward: 30861,
    choice: 0,
    handlers: {
      "30842": [{ farm: { item: 30842, monster: PHOENIX, map: MAP, source: "temp" } }],
    },
  },
  {
    quest: 4483,
    reward: 30862,
    choice: 0,
    handlers: {
      "30843": [{ gather: { id: 3672, map: MAP, qty: 1 } }],
    },
  },
  {
    quest: 4484,
    reward: 30863,
    choice: 0,
    handlers: {
      "30844": [
        { farm: { item: 30844, monster: SOLAR, map: MAP, source: "temp", timeout: 900 } },
      ],
    },
  },
  {
    quest: 4485,
    reward: 30864,
    choice: 0,
    handlers: {
      "30845": [{ farm: { item: 30845, monster: PHOENIX, map: MAP, source: "temp" } }],
    },
  },
  {
    quest: 4486,
    reward: 30865,
    choice: 0,
    handlers: {
      "30846": [
        { farm: { item: 30846, monster: SOLAR, map: MAP, source: "temp", timeout: 900 } },
      ],
    },
  },
  {
    quest: 4487,
    reward: 30866,
    choice: 0,
    handlers: {
      "30852": [{ gather: { id: 3673, map: MAP, qty: 3 } }],
    },
  },
  {
    quest: 4488,
    reward: 30867,
    choice: 0,
    handlers: {
      "30847": [
        { farm: { item: 30847, monster: LIVING, map: MAP, cell: LIVING_CELL, source: "temp" } },
      ],
    },
  },
  {
    quest: 4489,
    reward: 30868,
    choice: 0,
    handlers: {
      "30848": [
        { farm: { item: 30848, monster: "Sun Flare", map: MAP, source: "temp", timeout: 900 } },
      ],
      "30849": [
        { farm: { item: 30849, monster: LIVING, map: MAP, cell: LIVING_CELL, source: "temp" } },
      ],
    },
  },
  {
    quest: 4490,
    reward: 30869,
    choice: 0,
    handlers: {
      "30850": [{ gather: { id: 3674, map: MAP, qty: 1 } }],
    },
  },
  {
    quest: 4491,
    reward: HEART,
    // Two rows, and the heart is the second: name it by id, since the token it
    // also pays is spent by the two links this bot leaves alone.
    choice: HEART,
    handlers: {
      "30851": [
        { farm: { item: 30851, monster: "Solar Incarnation", map: MAP, source: "temp", timeout: 900 } },
      ],
    },
  },
];

function owned(item: number | string): boolean {
  const record = bot.itemState(item) as { presence: string; banked: string };
  return record.presence === "present" || record.banked === "present";
}

if (owned(HEART)) {
  bot.notify("ThirdSpell: Heart of the Sun already held");
} else {
  requireLevel("thirdspell", LEVEL);

  let from = 0;
  for (let i = 0; i < STEPS.length; i++) {
    if (owned(STEPS[i].reward)) from = i + 1;
  }

  for (let i = from; i < STEPS.length; i++) {
    const step = STEPS[i];
    bot.questPlan(step.quest, step.handlers, { choice: step.choice });
  }

  if (!owned(HEART)) {
    stopRun(
      "thirdspell: chain walked and the heart is not in the bag — quest 4491 pays it second, so reward row 1 is the one that names it"
    );
  }
  bot.notify("ThirdSpell: Heart of the Sun obtained");
}
