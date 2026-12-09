/// name: Frostvale - 09 FrozenSoul
/// desc: Chapter nine: three kills — the frozen minions, Jack Frost and the FrozenSoul Queen herself (7262-7264).

// refs .../CoreFrostvale.cs -> Frozensoul. These three carry no slot value at all
// (slot -1), so each is its own once-only check. Every one of them pays a
// cosmetic row as well as the quest item, and the walk takes the first row.

const DEFAULT = "frozensoul";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 7262, legs: [{ req: 52095, monster: "Frozen Minion" }] },
  { quest: 7263, legs: [{ req: 52096, monster: "Jack Frost" }] },
  { quest: 7264, legs: [{ req: 52097, monster: "FrozenSoul Queen" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 7262: 51688, 7263: 51686, 7264: 51685 };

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

bot.notify("Frostvale - 09 FrozenSoul: chapter walked");
