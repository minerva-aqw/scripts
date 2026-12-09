/// name: Frostvale - 23 Mount Otzi
/// desc: Chapter twenty-three: the lanterns, the stitched stag, the gauden hounds and the sluagh up Mount Otzi to Mellori (8434-8444).

// refs .../CoreFrostvale.cs -> MountOtzi. Slot 437, values 1 through 11. Every map
// object in the chapter is a talk, an examination or a light to place, keyed 9387 to
// 9437, and the monsters are three: the stag, the hound and the sluagh.

const DEFAULT = "mountotzi";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 8434, legs: [{ req: 66399, gather: 9437 }] },
  { quest: 8435, legs: [{ req: 66400, monster: "Stitched Stag" }] },
  { quest: 8436, legs: [{ req: 66401, monster: "Gauden Hound" }] },
  { quest: 8437, legs: [{ req: 66402, monster: "Stitched Stag" }, { req: 66403, gather: 9387 }, { req: 66404, gather: 9388 }] },
  { quest: 8438, legs: [{ req: 66405, monster: "Gauden Hound" }, { req: 66406, gather: 9389 }] },
  { quest: 8439, legs: [{ req: 66408, monster: "Gauden Hound" }, { req: 66409, monster: "Mangled Stag" }, { req: 66407, gather: 9390 }] },
  { quest: 8440, legs: [{ req: 66410, monster: "Sluagh Warrior" }, { req: 66411, gather: 9391 }] },
  { quest: 8441, legs: [{ req: 66412, monster: "Mangled Stag" }, { req: 66413, gather: 9392 }] },
  { quest: 8442, legs: [{ req: 66414, gather: 9393 }, { req: 66415, monster: "Sluagh Warrior" }] },
  { quest: 8443, legs: [{ req: 66416, monster: "Sluagh Warrior" }, { req: 66417, gather: 9394 }] },
  { quest: 8444, legs: [{ req: 66418, monster: "Sluagh Mellori" }] },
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

bot.notify("Frostvale - 23 Mount Otzi: chapter walked");
