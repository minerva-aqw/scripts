/// name: Frostvale - 25 Holiday Hotel
/// desc: Chapter twenty-five: the hotel that is a body — the acid, the guest rooms, the cold recollections and the memory leech (9993-10003).

// refs .../CoreFrostvale.cs -> HolidayHotel. Slot 580, values 1 through 9.
//
// The monsters here are "useable" ones — objects you fight rather than enemies —
// so the names are what the reference passes and what the room carries: Hydrochloric
// Acid, Lost Giftbox, Cold Apparition, Hotel Guest, Memory Leech.
//
// 9994, 9996, 9997 and 9998 are mostly conversations: a talk with an NPC is a map
// object like any other.

const DEFAULT = "holidayhotel";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 9993, legs: [{ req: 90520, monster: "Hydrochloric Acid" }] },
  { quest: 9994, legs: [{ req: 90521, gather: 13977 }, { req: 90522, gather: 13967 }, { req: 90523, gather: 13968 }] },
  { quest: 9995, legs: [{ req: 90524, monster: "Lost Giftbox" }] },
  { quest: 9996, legs: [{ req: 90525, gather: 13969 }, { req: 90526, gather: 13970 }, { req: 90527, monster: "Cold Apparition" }] },
  { quest: 9997, legs: [{ req: 90528, gather: 13971 }, { req: 90529, gather: 13972 }, { req: 90530, monster: "Cold Apparition" }] },
  { quest: 9998, legs: [{ req: 90531, gather: 13973 }, { req: 90532, gather: 13974 }, { req: 90533, gather: 13975 }] },
  { quest: 10001, legs: [{ req: 90534, monster: "Hotel Guest" }] },
  { quest: 10002, legs: [{ req: 90535, gather: 13976 }] },
  { quest: 10003, legs: [{ req: 90536, monster: "Memory Leech" }] },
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

bot.notify("Frostvale - 25 Holiday Hotel: chapter walked");
