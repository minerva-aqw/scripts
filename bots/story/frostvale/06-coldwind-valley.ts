/// name: Frostvale - 06 Cold Wind Valley
/// desc: Chapter six: Blizzy's four neighbours, the mob armed out of a farm, the snowmen, the goblin garb and Arctusk (6122-6132).

// refs .../CoreFrostvale.cs -> ColdWindValley. Slot 258, values 1 through 11.
//
// The reference zips monsters to requirements by name across ten links, and four
// of them are map objects instead: the four neighbours (5547-5550), the torches
// (5551), the trap (5552), the branches (5553), the carrot (5554), the bait
// (5555), the cave mouth (5556) and the holly (5557).
//
// 6124 is the one link that leaves the map: five pitchforks off the scarecrows in
// farm, which is where the reference hunts them too.

const DEFAULT = "coldwindvalley";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 6122, legs: [{ req: 42266, gather: 5547 }, { req: 42267, gather: 5548 }, { req: 42268, gather: 5549 }, { req: 42269, gather: 5550 }] },
  { quest: 6123, legs: [{ req: 42270, monster: "Hail Elemental" }] },
  { quest: 6124, legs: [{ req: 42272, gather: 5551 }, { req: 42271, monster: "Scarecrow", map: "farm" }] },
  { quest: 6125, legs: [{ req: 42273, monster: "Arctic Wolf" }] },
  { quest: 6126, legs: [{ req: 42274, gather: 5552 }, { req: 42275, monster: "Ice Master Yeti" }] },
  { quest: 6127, legs: [{ req: 42276, monster: "Snow Golem" }, { req: 42277, gather: 5553 }] },
  { quest: 6128, legs: [{ req: 42278, monster: "Coal Imp" }, { req: 42279, gather: 5554 }] },
  { quest: 6129, legs: [{ req: 42280, monster: "Frost Goblin" }] },
  { quest: 6130, legs: [{ req: 42281, gather: 5555 }] },
  { quest: 6131, legs: [{ req: 42282, gather: 5556 }, { req: 42283, monster: "Arctusk" }] },
  { quest: 6132, legs: [{ req: 42316, monster: "Snow Golem" }, { req: 42317, gather: 5557 }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 6129: 42265, 6132: 46606 };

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

bot.notify("Frostvale - 06 Cold Wind Valley: chapter walked");
