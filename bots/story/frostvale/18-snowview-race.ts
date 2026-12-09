/// name: Frostvale - 18 Snowview Race
/// desc: Chapter eighteen: the mountain, the mirage and the racers, from the juvenile vaderix to the aurora one (9017-9026).

// refs .../CoreFrostvale.cs -> SnowviewRace. Slot 495, values 11 through 20. Five
// links take a map object; the other five are the two vaderix and the bandits, and
// 9019 is three map objects in one quest (the two NPCs and the torch).

const DEFAULT = "snowviewrace";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 9017, legs: [{ req: 74888, gather: 11010 }, { req: 74887, monster: "Mountain Owl" }] },
  { quest: 9018, legs: [{ req: 74889, monster: "Tundra Steed" }] },
  { quest: 9019, legs: [{ req: 74890, gather: 11011 }, { req: 74891, gather: 11012 }, { req: 74892, gather: 11013 }] },
  { quest: 9020, legs: [{ req: 74893, monster: "Mountain Owl" }, { req: 74894, monster: "Tundra Steed" }, { req: 74895, gather: 11014 }] },
  { quest: 9021, legs: [{ req: 74896, monster: "Juvenile Vaderix" }, { req: 74897, gather: 11015 }] },
  { quest: 9022, legs: [{ req: 74898, monster: "Juvenile Vaderix" }] },
  { quest: 9023, legs: [{ req: 74900, monster: "Bandit" }, { req: 74899, gather: 11016 }] },
  { quest: 9024, legs: [{ req: 74901, monster: "Bandit" }, { req: 74902, monster: "Juvenile Vaderix" }] },
  { quest: 9025, legs: [{ req: 74903, monster: "Bandit Fletcher" }] },
  { quest: 9026, legs: [{ req: 74904, monster: "Aurora Vaderix" }] },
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

bot.notify("Frostvale - 18 Snowview Race: chapter walked");
