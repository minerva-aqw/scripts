/// name: Frostvale - 14 Icewind Pass
/// desc: Chapter fourteen: the tuning crystals, the cloak over Karok’s trail and the frostspawn that hold it (5587-5596).

// refs .../CoreFrostvale.cs -> Icewindpass. Slot 225, values 1 through 8, then two
// links with no slot value of their own (5595, 5596), so each is its own check.
//
// Two links take a map object as well as a drop: 5589 wants five frozen mana off
// the map and nine iced mana off the elementals, and 5596 three living snow off
// the golems and three icicles off the elementals.

const DEFAULT = "icewindpass";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 5587, legs: [{ req: 37926, gather: 5074 }] },
  { quest: 5588, legs: [{ req: 37927, monster: "Glacial Elemental" }] },
  { quest: 5589, legs: [{ req: 37928, gather: 5075 }, { req: 37929, monster: "Glacial Elemental" }] },
  { quest: 5590, legs: [{ req: 37930, monster: "Living Snow" }] },
  { quest: 5591, legs: [{ req: 37931, monster: "Frost Invader" }] },
  { quest: 5592, legs: [{ req: 37932, monster: "Frostspawn Symbiote" }] },
  { quest: 5593, legs: [{ req: 37933, monster: "Frost Invader" }] },
  { quest: 5594, legs: [{ req: 37934, monster: "Frostspawn Horror" }] },
  { quest: 5595, legs: [{ req: 37936, monster: "Frost Invader" }, { req: 37935, monster: "Frostspawn Troll" }] },
  { quest: 5596, legs: [{ req: 37937, monster: "Polar Golem" }, { req: 37938, monster: "Glacial Elemental" }] },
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

bot.notify("Frostvale - 14 Icewind Pass: chapter walked");
