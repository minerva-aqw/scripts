/// name: Frostvale - 27 Frostval Gala
/// desc: Chapter twenty-seven: the gala — the ornaments, the crests, the poachers’ trophies, the unsung knights and the queen (10514-10523).

// refs .../CoreFrostvale.cs -> FrostvalGala. Slot 627, values 1 through 10.
//
// 10517 is the one link where the reference's map-object list and the quest's own
// rows disagree on quantity: it asks for three objects as (15290 x5, 15291 x1,
// 15292 x1) while the quest wants Suspicious Gifts x5 and two single talks. The five
// gifts are the object asked for five times, 15290; the two talks are the rest.

const DEFAULT = "frostvalgala";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 10514, legs: [{ req: 97472, monster: "Vaughn Knight" }, { req: 97473, gather: 15286 }, { req: 97474, gather: 15287 }] },
  { quest: 10515, legs: [{ req: 97476, gather: 15288 }, { req: 97475, monster: "Granville Knight" }] },
  { quest: 10516, legs: [{ req: 97477, monster: "Noelle Knight" }, { req: 97478, gather: 15289 }] },
  { quest: 10517, legs: [{ req: 97480, gather: 15291 }, { req: 97481, gather: 15292 }, { req: 97479, gather: 15290 }] },
  { quest: 10518, legs: [{ req: 97482, monster: "Vaughn Knight" }, { req: 97483, monster: "Granville Knight" }] },
  { quest: 10519, legs: [{ req: 97484, monster: "Unsung Knight" }] },
  { quest: 10520, legs: [{ req: 97485, gather: 15293 }] },
  { quest: 10521, legs: [{ req: 97486, monster: "Unsung Beast" }, { req: 97487, gather: 15294 }] },
  { quest: 10522, legs: [{ req: 97488, monster: "Unsung Beast" }, { req: 97489, monster: "Unsung Knight" }] },
  { quest: 10523, legs: [{ req: 97490, monster: "Unsung Queen" }] },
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

bot.notify("Frostvale - 27 Frostval Gala: chapter walked");
