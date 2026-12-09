/// name: Frostvale - 05 Ice Rise
/// desc: Chapter five: the torches and the throne in Ice Rise, the scattered pages, and Kezeroth at the top (2576-2582).

// refs .../CoreFrostvale.cs -> IceRise. Slot 101, values 27 through 33. Seven links,
// three of them map objects (the torches at 1592, the throne at 1593) and the rest
// the polar room and Kezeroth himself.

const DEFAULT = "icerise";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 2576, legs: [{ req: 15427, gather: 1592 }] },
  { quest: 2577, legs: [{ req: 15428, gather: 1593 }] },
  { quest: 2578, legs: [{ req: 15429, monster: "Polar Golem" }] },
  { quest: 2579, legs: [{ req: 15432, monster: "Polar Golem" }, { req: 15430, monster: "Arctic DireWolf" }, { req: 15431, monster: "Polar Elemental" }] },
  { quest: 2580, legs: [{ req: 15433, monster: "Arctic DireWolf" }, { req: 15434, monster: "Polar Elemental" }, { req: 15435, monster: "Polar Golem" }] },
  { quest: 2581, legs: [{ req: 15436, monster: "Arctic DireWolf" }] },
  { quest: 2582, legs: [{ req: 15437, monster: "Kezeroth" }] },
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

bot.notify("Frostvale - 05 Ice Rise: chapter walked");
