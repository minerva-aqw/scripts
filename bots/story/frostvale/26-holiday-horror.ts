/// name: Frostvale - 26 Holiday Horror
/// desc: Chapter twenty-six: the simulacra of the guests, the acid and the shards, Yaga and the mockingbird at the top of the hotel (10005-10014).

// refs .../CoreFrostvale.cs -> HolidayHorror. Slot 580, values 10 through 19.
//
// 10010 is the pair the reference hunts in one room (La and Re sim, both in r7);
// 10014 is behind a cutscene, so its room is only reachable once the prior nine are
// done.

const DEFAULT = "holidayhorror";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 10005, legs: [{ req: 90673, monster: "Cold Apparition" }] },
  { quest: 10006, legs: [{ req: 90674, monster: "Trey Simulacrum" }, { req: 90675, gather: 13994 }] },
  { quest: 10007, legs: [{ req: 90676, monster: "Hydrochloric Acid" }, { req: 90677, gather: 13995 }] },
  { quest: 10008, legs: [{ req: 90678, monster: "Alteon Simulacrum" }, { req: 90679, monster: "Lynaria Simulacrum" }] },
  { quest: 10009, legs: [{ req: 90680, monster: "Brittany Simulacrum" }, { req: 90681, monster: "Brentan Simulacrum" }] },
  { quest: 10010, legs: [{ req: 90682, monster: "La Simulacrum" }, { req: 90683, monster: "Re Simulacrum" }, { req: 90684, gather: 13996 }] },
  { quest: 10011, legs: [{ req: 90685, gather: 13997 }, { req: 90686, gather: 13998 }] },
  { quest: 10012, legs: [{ req: 90688, monster: "Hotel Guest" }, { req: 90687, gather: 14000 }] },
  { quest: 10013, legs: [{ req: 90689, monster: "Yaga" }, { req: 90690, gather: 13999 }] },
  { quest: 10014, legs: [{ req: 90691, monster: "Mockingbird" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = {};

// No quest in this chapter shares a slot value with a sibling, so the client's
// own `done` is the whole answer.
const OWN_RECORD: Record<number, boolean> = {};

// A requirement is keyed by the id the server asks for, so a leg can never fill
// the wrong row: the quantity is the quest's own, and a temp drop is farmed
// against the quest that eats it.
for (const step of STEPS) {
  const done = OWN_RECORD[step.quest]
    ? (bot.quest(step.quest).completed() as boolean)
    : (bot.quest(step.quest).done() as boolean);
  if (done) continue;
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

bot.notify("Frostvale - 26 Holiday Horror: chapter walked");
