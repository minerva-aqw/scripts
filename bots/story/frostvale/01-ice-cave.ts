/// name: Frostvale - 01 Ice Cave
/// desc: Chapter one: Blizzy, the toy factory, the Frostval book pages and the spirit that is abducted (155-164, 456-461).

// refs/skua-scripts/Seasonal/Frostvale/Story/CoreFrostvale.cs -> IceCave. Slot 17,
// values 1 through 16.
//
// The book pages are the only fiddly link: each one is a map object in a town
// (yulgar 85, battleontown 86 and 87) that pays the Page Detector, and the page
// itself is a drop off the frozen moglins back in the cave. `905 Spirit Abducted`
// has no requirements at all — it is the accept and the turn-in.

const DEFAULT = "icecave";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 155, legs: [{ req: 731, monster: "Frosty" }] },
  { quest: 156, legs: [{ req: 732, monster: "Snow Golem" }] },
  { quest: 157, legs: [{ req: 733, monster: "Frozen Moglin" }] },
  { quest: 158, legs: [{ req: 734, monster: "Ice Spider" }] },
  { quest: 159, legs: [{ req: 735, monster: "Polar Bear" }] },
  { quest: 160, legs: [{ req: 736, monster: "Frost Dragon" }] },
  { quest: 161, legs: [{ req: 737, monster: "Sneevil Toy Maker", map: "factory" }] },
  { quest: 162, legs: [{ req: 738, monster: "Snow Golem", map: "factory" }] },
  { quest: 163, legs: [{ req: 739, monster: "Ebilsneezer", map: "factory" }] },
  { quest: 164, legs: [{ req: 740, monster: "FrostScythe", map: "frost" }] },
  { quest: 456, legs: [{ req: 2630, monster: "Frosty" }] },
  { quest: 457, legs: [{ req: 18343, gather: 85, map: "yulgar" }, { req: 2631, monster: "Frozen Moglin" }] },
  { quest: 458, legs: [{ req: 18343, gather: 86, map: "battleontown" }, { req: 2632, monster: "Frozen Moglin" }] },
  { quest: 459, legs: [{ req: 2633, monster: "Sneevil Toy Maker", map: "factory" }] },
  { quest: 460, legs: [{ req: 2634, monster: "Santy Claws", map: "northlandlight" }] },
  { quest: 461, legs: [{ req: 18343, gather: 87, map: "battleontown" }, { req: 2635, monster: "Frozen Moglin" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 160: 32678, 164: 32680 };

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

bot.notify("Frostvale - 01 Ice Cave: chapter walked");
