/// name: Frostvale - 07 Battlefield
/// desc: Chapter seven: the six supply runs for the Frostval battle — slimes, fire imps, treeants, horcs, kappa and red birds (2570-2575).

// refs .../CoreFrostvale.cs -> Battlefield. Slot 102, one value each, and every
// link is somewhere else: the supplies are gathered in six ordinary rooms rather
// than on the battlefield map itself.
//
// These are the six quests the Frostval Barbarian bot needs too: its helm row
// 32669 comes out of 2570's reward, so that bot can stop hand-rolling them once
// this chapter is walked.

const DEFAULT = "newbie";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 2570, legs: [{ req: 15406, monster: "Slime" }] },
  { quest: 2571, legs: [{ req: 15407, monster: "Fire Imp", map: "hydra" }] },
  { quest: 2572, legs: [{ req: 15408, monster: "Treeant", map: "farm" }] },
  { quest: 2573, legs: [{ req: 15409, monster: "Horc Warrior", map: "orctown" }] },
  { quest: 2574, legs: [{ req: 15410, monster: "Kappa Ninja", map: "yokairiver" }] },
  { quest: 2575, legs: [{ req: 15411, monster: "Red Bird", map: "creatures" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 2570: 32667, 2571: 32670, 2572: 32674, 2573: 32667, 2574: 32670, 2575: 32668 };

// A requirement is keyed by the id the server asks for, so a leg can never fill
// the wrong row: the quantity is the quest's own, and a temp drop is farmed
// against the quest that eats it.
for (const step of STEPS) {
  if (bot.quest(step.quest).done()) continue;
  const handlers: QuestPlanHandlers = {};
  for (const leg of step.legs) {
    handlers[String(leg.req)] =
      leg.gather !== undefined
        ? [{ gather: { id: leg.gather, map: leg.map ?? DEFAULT } }]
        : [
            {
              farm: {
                item: leg.req,
                monster: leg.monster,
                map: leg.map ?? DEFAULT,
                source: "temp",
              },
            },
          ];
  }
  // A quest with a choose-one group takes its first row; the rest take whatever
  // the hand-in pays.
  if (CHOICE[step.quest]) planQuest(step.quest, handlers, { choice: CHOICE[step.quest] });
  else planQuest(step.quest, handlers);
}

bot.notify("Frostvale - 07 Battlefield: chapter walked");
