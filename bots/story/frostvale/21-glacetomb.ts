/// name: Frostvale - 21 Glace Tomb
/// desc: Chapter twenty-one: the PTA meeting under the ice, Auberon’s samples, the draugr and Kriomein (9497-9506).

// refs .../CoreFrostvale.cs -> GlaceTomb. Slot 538, values 1 through 10. Nine of the
// ten links carry a map object: a conversation with an NPC, a page to read, a rune
// to inspect, a beast in the ice.

const DEFAULT = "glacetomb";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 9497, legs: [{ req: 82220, gather: 12421 }, { req: 82219, gather: 12422 }] },
  { quest: 9498, legs: [{ req: 82221, monster: "Auberon" }] },
  { quest: 9499, legs: [{ req: 82222, monster: "Snow Fairy" }] },
  { quest: 9500, legs: [{ req: 82223, monster: "Auberon" }] },
  { quest: 9501, legs: [{ req: 82224, gather: 12423 }, { req: 82225, gather: 12424 }, { req: 82226, gather: 12425 }] },
  { quest: 9502, legs: [{ req: 82228, gather: 12426 }, { req: 82227, monster: "Snow Fairy" }] },
  { quest: 9503, legs: [{ req: 82229, gather: 12427 }, { req: 82230, gather: 12428 }, { req: 82231, monster: "Draugr" }] },
  { quest: 9504, legs: [{ req: 82232, gather: 12429 }] },
  { quest: 9505, legs: [{ req: 82233, monster: "Draugr" }, { req: 82234, gather: 12430 }] },
  { quest: 9506, legs: [{ req: 82235, monster: "Kriomein" }] },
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

bot.notify("Frostvale - 21 Glace Tomb: chapter walked");
