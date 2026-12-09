/// name: Frostvale - 22 Fimbul Tomb
/// desc: Chapter twenty-two: deeper into the tomb — the draugr, the sullied Auberon, the ettin golems, Daselm, Peter and the Fimbulventr Witch (9509-9518).

// refs .../CoreFrostvale.cs -> Fimbultomb. Slot 538, values 11 through 20, so it
// continues the Glace Tomb's own ladder.

const DEFAULT = "fimbultomb";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 9509, legs: [{ req: 82448, gather: 12490 }, { req: 82446, monster: "Draugr" }, { req: 82447, gather: 12491 }] },
  { quest: 9510, legs: [{ req: 82449, monster: "Sullied Auberon" }, { req: 82450, gather: 12492 }] },
  { quest: 9511, legs: [{ req: 82452, monster: "Draugr" }, { req: 82451, monster: "Sullied Auberon" }] },
  { quest: 9512, legs: [{ req: 82453, monster: "Ettin Golem" }, { req: 82454, gather: 12493 }] },
  { quest: 9513, legs: [{ req: 82456, gather: 12494 }, { req: 82457, gather: 12495 }, { req: 82455, gather: 12496 }] },
  { quest: 9514, legs: [{ req: 82458, monster: "Ettin Golem" }, { req: 82459, gather: 12497 }] },
  { quest: 9515, legs: [{ req: 82460, monster: "Daselm" }] },
  { quest: 9516, legs: [{ req: 82461, monster: "Peter" }] },
  { quest: 9517, legs: [{ req: 82462, gather: 12498 }, { req: 82463, monster: "Ettin Golem" }] },
  { quest: 9518, legs: [{ req: 82464, monster: "Fimbulventr Witch" }] },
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

bot.notify("Frostvale - 22 Fimbul Tomb: chapter walked");
