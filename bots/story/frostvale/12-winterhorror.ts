/// name: Frostvale - 12 Winter Horror
/// desc: Chapter twelve: the gems off whatever is standing in the room, then Arthur and Elise and the rage that follows (7856-7859).

// refs .../CoreFrostvale.cs -> Winterhorror. Slot 380, values 13 through 16.
//
// 7856 and 7857 are the only wildcard links in the saga: five monster gems and
// three mega gems off *anything* in the room, which the reference does by joining
// with a wildcard kill in Enter. The last two are a named boss each.

const DEFAULT = "winterhorror";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 7856, legs: [{ req: 58497, monster: "*" }] },
  { quest: 7857, legs: [{ req: 58498, monster: "*" }] },
  { quest: 7858, legs: [{ req: 58499, monster: "Arthur and Elise" }] },
  { quest: 7859, legs: [{ req: 58500, monster: "Howard's Rage" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 7856: 58501, 7857: 58501, 7858: 58501, 7859: 58501 };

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

bot.notify("Frostvale - 12 Winter Horror: chapter walked");
