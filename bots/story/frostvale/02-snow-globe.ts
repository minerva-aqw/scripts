/// name: Frostvale - 02 Snow Globe
/// desc: Chapter two: the globes and Garaja in snowglobe, then the traps, the frost lions and Lionfang in the golden ruins (906-913).

// refs .../CoreFrostvale.cs -> SnowGlobe. Slot 17, values 18 through 25. The second
// half of the chapter is the goldenruins map, not snowglobe.
//
// 906 and 910 each ask for ten of a counted row *and* a single "detector" row:
// the detector is paid by the first map object clicked, so both rows carry the
// same gather and the second one reads as already there.

const DEFAULT = "snowglobe";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 906, legs: [{ req: 18344, gather: 243 }, { req: 6544, gather: 243 }] },
  { quest: 907, legs: [{ req: 6545, monster: "Snow Golem" }] },
  { quest: 908, legs: [{ req: 6546, monster: "snowman Soldier" }] },
  { quest: 909, legs: [{ req: 6547, monster: "Garaja" }] },
  { quest: 910, legs: [{ req: 18345, gather: 244, map: "goldenruins" }, { req: 6548, gather: 244, map: "goldenruins" }] },
  { quest: 911, legs: [{ req: 6549, monster: "Frost Lion", map: "goldenruins" }] },
  { quest: 912, legs: [{ req: 6550, monster: "Golden Warrior", map: "goldenruins" }] },
  { quest: 913, legs: [{ req: 6551, monster: "Maximillian Lionfang", map: "goldenruins" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = {};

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

bot.notify("Frostvale - 02 Snow Globe: chapter walked");
