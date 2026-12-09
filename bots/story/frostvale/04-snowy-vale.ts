/// name: Frostvale - 04 Snowy Vale
/// desc: Chapter four: the chronoton trail through Snowy Vale and the whole of FrostDeep, Kezeroth included (2522-2547).

// refs .../CoreFrostvale.cs -> SnowyVale. Slot 101, values 1 through 26.
//
// Five links are map objects in Snowy Vale itself (1584-1586, and the chasm at
// 1587 which is a frostdeep object), and the other twenty-two are FrostDeep:
// twenty kills' worth of temp drops over one shared monster room, so each link
// names its own row rather than a wildcard.
//
// 2536 is the link the reference hand-rolls: *both* its rows are Ancient Golem
// drops and its own note says a single-monster list cannot carry the second one.
// Keyed by requirement id, they are two ordinary legs.

const DEFAULT = "snowyvale";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 2522, legs: [{ req: 15207, gather: 1584 }] },
  { quest: 2523, legs: [{ req: 15208, monster: "Polar Golem" }] },
  { quest: 2524, legs: [{ req: 15209, gather: 1585 }] },
  { quest: 2525, legs: [{ req: 15210, gather: 1586 }] },
  { quest: 2526, legs: [{ req: 15211, gather: 1587, map: "frostdeep" }] },
  { quest: 2527, legs: [{ req: 15212, monster: "Polar Elemental", map: "frostdeep" }, { req: 15213, monster: "Polar Golem", map: "frostdeep" }] },
  { quest: 2528, legs: [{ req: 15216, monster: "Polar Golem", map: "frostdeep" }, { req: 15214, monster: "Temple Prowler", map: "frostdeep" }, { req: 15215, monster: "Polar Elemental", map: "frostdeep" }] },
  { quest: 2529, legs: [{ req: 15217, monster: "Temple Prowler", map: "frostdeep" }, { req: 15218, monster: "Polar Mole", map: "frostdeep" }] },
  { quest: 2530, legs: [{ req: 15220, monster: "Polar Spider", map: "frostdeep" }, { req: 15219, monster: "Polarwyrm Rider", map: "frostdeep" }] },
  { quest: 2531, legs: [{ req: 15221, monster: "Ancient Golem", map: "frostdeep" }] },
  { quest: 2532, legs: [{ req: 15224, monster: "Polar Golem", map: "frostdeep" }, { req: 15222, monster: "Polar Elemental", map: "frostdeep" }, { req: 15223, monster: "Polar Golem", map: "frostdeep" }] },
  { quest: 2533, legs: [{ req: 15225, monster: "Polar Mole", map: "frostdeep" }, { req: 15226, monster: "Temple Prowler", map: "frostdeep" }, { req: 15227, monster: "Temple Prowler", map: "frostdeep" }] },
  { quest: 2534, legs: [{ req: 15228, monster: "Temple Spider", map: "frostdeep" }, { req: 15229, monster: "Temple Maggot", map: "frostdeep" }] },
  { quest: 2535, legs: [{ req: 15230, monster: "Temple Prowler", map: "frostdeep" }, { req: 15231, monster: "Temple Maggot", map: "frostdeep" }] },
  { quest: 2536, legs: [{ req: 15232, monster: "Ancient Golem", map: "frostdeep" }, { req: 15233, monster: "Ancient Golem", map: "frostdeep" }] },
  { quest: 2537, legs: [{ req: 15234, monster: "Polarwyrm Rider", map: "frostdeep" }, { req: 15235, monster: "Polar Mole", map: "frostdeep" }, { req: 15236, monster: "Polar Mole", map: "frostdeep" }] },
  { quest: 2538, legs: [{ req: 15237, monster: "Polar Mole", map: "frostdeep" }, { req: 15238, monster: "Temple Spider", map: "frostdeep" }, { req: 15239, monster: "Polar Spider", map: "frostdeep" }] },
  { quest: 2539, legs: [{ req: 15240, monster: "Polar Draconian", map: "frostdeep" }, { req: 15241, monster: "Temple Maggot", map: "frostdeep" }] },
  { quest: 2540, legs: [{ req: 15242, monster: "Temple Spider", map: "frostdeep" }, { req: 15243, monster: "Polar Spider", map: "frostdeep" }] },
  { quest: 2541, legs: [{ req: 15244, monster: "Ancient Golem", map: "frostdeep" }, { req: 15245, monster: "Ancient Golem", map: "frostdeep" }] },
  { quest: 2542, legs: [{ req: 15248, monster: "Temple Prowler", map: "frostdeep" }, { req: 15246, monster: "Polar Elemental", map: "frostdeep" }, { req: 15247, monster: "Polar Elemental", map: "frostdeep" }] },
  { quest: 2543, legs: [{ req: 15249, monster: "Ancient Maggot", map: "frostdeep" }, { req: 15250, monster: "Ancient Maggot", map: "frostdeep" }] },
  { quest: 2544, legs: [{ req: 15252, monster: "Ancient Prowler", map: "frostdeep" }, { req: 15251, monster: "Ancient Prowler", map: "frostdeep" }] },
  { quest: 2545, legs: [{ req: 15253, monster: "Ancient Mole", map: "frostdeep" }, { req: 15254, monster: "Ancient Mole", map: "frostdeep" }] },
  { quest: 2546, legs: [{ req: 15256, monster: "Ancient Prowler", map: "frostdeep" }, { req: 15257, monster: "Ancient Maggot", map: "frostdeep" }, { req: 15255, monster: "Ancient Mole", map: "frostdeep" }] },
  { quest: 2547, legs: [{ req: 15258, monster: "Ancient Terror", map: "frostdeep" }, { req: 15259, monster: "Ancient Terror", map: "frostdeep" }] },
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

bot.notify("Frostvale - 04 Snowy Vale: chapter walked");
