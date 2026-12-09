/// name: Frostvale - 24 Otzi War
/// desc: Chapter twenty-four: the war itself — the medals, the archaeology, the remains, the crows and Huntress Valais (8446-8451).

// refs .../CoreFrostvale.cs -> Otziwar. Slot 437, values 12 through 16.
//
// 8446 and 8447 are both value 12: the client's `done` reads the slot, so completing
// either one makes the other answer "done" without ever having been walked. The
// reference accepts both at once for exactly that reason; here each is gated on the
// client's record of the quest itself instead.

const DEFAULT = "otziwar";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 8446, legs: [{ req: 66824, monster: "Sluagh Warrior" }] },
  { quest: 8447, legs: [{ req: 66825, monster: "Sluagh Warrior" }] },
  { quest: 8448, legs: [{ req: 66826, monster: "Sluagh Warrior" }] },
  { quest: 8449, legs: [{ req: 66827, monster: "Gauden Hound" }] },
  { quest: 8450, legs: [{ req: 66828, monster: "Sluagh Mellori" }] },
  { quest: 8451, legs: [{ req: 66829, monster: "Huntress Valais" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 8446: 66850, 8447: 66850, 8448: 66850, 8449: 66850, 8450: 66850 };

// 8446 and 8447 share one slot value, so the client's `done` answers for the pair
// rather than for the quest; these two are gated on the client's record instead.
const OWN_RECORD: Record<number, boolean> = { 8446: true, 8447: true };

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

bot.notify("Frostvale - 24 Otzi War: chapter walked");
