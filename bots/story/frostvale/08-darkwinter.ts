/// name: Frostvale - 08 Darkwinter
/// desc: Chapter eight: the good half of the Darkwinter front — the blighted village, the legion, the barrier and Frostfang (3217-3260).

// refs .../CoreFrostvale.cs -> Darkwinter. Slot 141, values 1 through 11.
//
// The chapter is the *good* side of a two-sided front (3260 is titled "Defeat
// Frostfang (Good)"), and the reference switches alignment before it starts. The
// quests themselves carry no alignment flag, so the switch is what opens them.
//
// 3222 is the inoculation: six villagers and six moglins off two map objects,
// 2280 and 2281, both asked for six times.

const DEFAULT = "darkwinter";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 3217, legs: [{ req: 21648, monster: "Blighted Moglin" }, { req: 21649, monster: "White Stalker" }, { req: 21650, monster: "Blighted Moglin" }] },
  { quest: 3218, legs: [{ req: 21651, monster: "White Stalker" }] },
  { quest: 3219, legs: [{ req: 21653, monster: "Blighted Deer" }] },
  { quest: 3220, legs: [{ req: 21655, monster: "Ice Golem" }] },
  { quest: 3221, legs: [{ req: 21656, monster: "Legion Minion" }] },
  { quest: 3222, legs: [{ req: 21664, gather: 2280 }, { req: 21663, gather: 2281 }] },
  { quest: 3223, legs: [{ req: 21666, monster: "Blighted Deer" }] },
  { quest: 3257, legs: [{ req: 21805, gather: 2315 }] },
  { quest: 3258, legs: [{ req: 21806, monster: "Ice Golem" }] },
  { quest: 3259, legs: [{ req: 21807, monster: "Frost Golem" }] },
  { quest: 3260, legs: [{ req: 21808, monster: "Frost Fang" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 3260: 21399 };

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

bot.notify("Frostvale - 08 Darkwinter: chapter walked");
