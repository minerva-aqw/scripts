/// name: Frostvale - 10 Howardshill
/// desc: Chapter ten: Blizzy's errand and Howard's grief up the hill — the wisps, the treeants, the biting cold and Howard's own sorrow (7843-7854).

// refs .../CoreFrostvale.cs -> Howardshill. Slot 380, values 1 through 12. Every
// link is one room, two of them a map object (the source at 7921, the door at
// 7922, the return at 7924).

const DEFAULT = "howardshill";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 7843, legs: [{ req: 58431, gather: 7921 }, { req: 58430, monster: "Frozen Wisp" }] },
  { quest: 7844, legs: [{ req: 58432, gather: 7922 }] },
  { quest: 7845, legs: [{ req: 58433, monster: "Frozen Treeant" }] },
  { quest: 7846, legs: [{ req: 58435, monster: "FrostBite" }] },
  { quest: 7847, legs: [{ req: 58436, monster: "Chillybones" }] },
  { quest: 7848, legs: [{ req: 58437, monster: "Frozen Treeant" }] },
  { quest: 7849, legs: [{ req: 58438, monster: "Chillybones" }] },
  { quest: 7850, legs: [{ req: 58439, monster: "Chillybones" }] },
  { quest: 7851, legs: [{ req: 58440, monster: "FrostBite" }] },
  { quest: 7852, legs: [{ req: 58441, monster: "Frozen Wisp" }] },
  { quest: 7853, legs: [{ req: 58442, monster: "Chillybones" }, { req: 58443, gather: 7924 }] },
  { quest: 7854, legs: [{ req: 58444, monster: "Howard's Grief" }] },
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

bot.notify("Frostvale - 10 Howardshill: chapter walked");
