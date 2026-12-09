/// name: Frostvale - 03 Alpine
/// desc: Chapter three: the undead army in alpine, then the snow golems and Dead Morice in the ice volcano (1508-1513, 1516, 1519-1521).

// refs .../CoreFrostvale.cs -> Alpine. Slot 17, values 26 through 35. The quest
// numbers are out of slot order in the reference (1516 is value 31, 1513 is 32),
// so the walk follows the slot.
//
// 1519 is the one three-legged link: ten snow golems, ten dead-ly ice elementals
// and ten flames kindled off the map's own braziers (map object 761).

const DEFAULT = "alpine";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 1508, legs: [{ req: 10369, gather: 758 }] },
  { quest: 1509, legs: [{ req: 10370, monster: "Glacier Mole" }] },
  { quest: 1510, legs: [{ req: 10371, gather: 759 }] },
  { quest: 1511, legs: [{ req: 10372, gather: 760 }] },
  { quest: 1512, legs: [{ req: 10373, monster: "Frost Lion" }] },
  { quest: 1516, legs: [{ req: 10374, monster: "Frozen Deserter" }] },
  { quest: 1513, legs: [{ req: 10375, monster: "Wendigo" }] },
  { quest: 1519, legs: [{ req: 10452, monster: "Snow Golem", map: "icevolcano" }, { req: 10453, monster: "Dead-ly Ice Elemental", map: "icevolcano" }, { req: 10454, gather: 761, map: "icevolcano" }] },
  { quest: 1520, legs: [{ req: 10455, monster: "Ice Symbiote", map: "icevolcano" }] },
  { quest: 1521, legs: [{ req: 10456, monster: "Dead Morice", map: "icevolcano" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 1513: 46605 };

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

bot.notify("Frostvale - 03 Alpine: chapter walked");
