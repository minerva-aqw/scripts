/// name: Frostvale - 28 Unsung Necropolis
/// desc: Chapter twenty-eight: the last chapter — the fragments, the dragonlings, the two dracoliches and The Unsung (10526-10535).

// refs .../CoreFrostvale.cs -> UnsungNecropolis. Slot 627, values 11 through 20, so
// it carries on the Gala's own ladder. The reference runs the Gala first whatever the
// state of this chapter, because the two share the slot and the maps open in order.

const DEFAULT = "unsungnecropolis";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 10526, legs: [{ req: 97817, monster: "Unsung Beast" }] },
  { quest: 10527, legs: [{ req: 97818, monster: "Unsung Knight" }] },
  { quest: 10528, legs: [{ req: 97820, gather: 15311 }, { req: 97819, monster: "Bone Dragonling" }] },
  { quest: 10529, legs: [{ req: 97821, monster: "Doom Figment" }, { req: 97822, gather: 15312 }] },
  { quest: 10530, legs: [{ req: 97823, monster: "Dracolich Blain" }] },
  { quest: 10531, legs: [{ req: 97824, monster: "Unsung Mage" }, { req: 97825, gather: 15313 }] },
  { quest: 10532, legs: [{ req: 97826, monster: "Dracolich Sole" }] },
  { quest: 10533, legs: [{ req: 97828, gather: 15315 }, { req: 97827, gather: 15314 }] },
  { quest: 10534, legs: [{ req: 97829, monster: "Unsung Warrior" }, { req: 97830, gather: 15316 }] },
  { quest: 10535, legs: [{ req: 97831, monster: "The Unsung" }] },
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

bot.notify("Frostvale - 28 Unsung Necropolis: chapter walked");
