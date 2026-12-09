/// name: Frostvale - 11 Ice Rise Past
/// desc: Chapter eleven: the pass behind the rise — wolves, three bears’ worth of parts, the den, the camp and the Drumlinster (3899-3904).

// refs .../CoreFrostvale.cs -> Icerisepast. Slot 183, values 1 through 6.
//
// Icerisepast is the member half of the Ice Rise and the reference gates the whole
// chapter on membership before it looks at a single quest. There is no membership
// read in this bot, so a free account stops at the join instead, with the server's
// own refusal naming the map rather than a silent loop.
//
// 3900 is three rows off one monster — ten bear teeth, five claws, five pelts all
// from the ice bears — which is why it names the same monster three times.

const DEFAULT = "icerisepast";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 3899, legs: [{ req: 27166, monster: "Ice Wolf" }] },
  { quest: 3900, legs: [{ req: 27168, monster: "Ice Bear" }, { req: 27169, monster: "Ice Bear" }, { req: 27167, monster: "Ice Bear" }] },
  { quest: 3901, legs: [{ req: 27170, gather: 2987 }] },
  { quest: 3902, legs: [{ req: 27171, monster: "Guard Drumlin" }] },
  { quest: 3903, legs: [{ req: 27172, monster: "Drumlin" }] },
  { quest: 3904, legs: [{ req: 27173, monster: "Ice Drumlinster" }] },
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

bot.notify("Frostvale - 11 Ice Rise Past: chapter walked");
