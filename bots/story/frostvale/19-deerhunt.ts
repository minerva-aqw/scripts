/// name: Frostvale - 19 Deer Hunt
/// desc: Chapter nineteen: the thing in the forest that is not a deer, and the Zweinichthirsch behind it (8423-8432).

// refs .../CoreFrostvale.cs -> DeerHunt. Slot 436, values 1 through 10. The monster
// is literally named "Deer?" — the question mark is part of the name — and it is
// what the whole chapter is about.

const DEFAULT = "deerhunt";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 8423, legs: [{ req: 66228, monster: "Deer?" }, { req: 66229, gather: 9372 }] },
  { quest: 8424, legs: [{ req: 66230, monster: "Deer?" }] },
  { quest: 8425, legs: [{ req: 66232, monster: "Frightened Owl" }, { req: 66233, gather: 9373 }, { req: 66231, monster: "Scared Wolf" }] },
  { quest: 8426, legs: [{ req: 66234, gather: 9374 }, { req: 66235, gather: 9375 }] },
  { quest: 8427, legs: [{ req: 66236, monster: "Frightened Owl" }] },
  { quest: 8428, legs: [{ req: 66237, monster: "Deer?" }] },
  { quest: 8429, legs: [{ req: 66238, gather: 9376 }] },
  { quest: 8430, legs: [{ req: 66240, monster: "Scared Wolf" }, { req: 66241, monster: "Frightened Owl" }, { req: 66239, monster: "Deer?" }] },
  { quest: 8431, legs: [{ req: 66242, monster: "Zweinichthirsch" }] },
  { quest: 8432, legs: [{ req: 66243, gather: 9377 }] },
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

bot.notify("Frostvale - 19 Deer Hunt: chapter walked");
