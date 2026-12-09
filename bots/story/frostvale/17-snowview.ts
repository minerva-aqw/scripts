/// name: Frostvale - 17 Snowview
/// desc: Chapter seventeen: the owls, the foxes and the tundra steeds of Snowview, and the thing that falls out of the sky at the end (9006-9015).

// refs .../CoreFrostvale.cs -> Snowview. Slot 495, values 1 through 10. Eight links,
// six of them with a map object as well as a kill; 9007 and 9011 are map objects
// only — two objects each, the second one a conversation with an NPC.

const DEFAULT = "snowview";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 9006, legs: [{ req: 74700, monster: "Mountain Owl" }, { req: 74701, monster: "Arctic Fox" }] },
  { quest: 9007, legs: [{ req: 74702, gather: 10989 }, { req: 74703, gather: 10990 }] },
  { quest: 9008, legs: [{ req: 74704, monster: "Tundra Steed" }] },
  { quest: 9009, legs: [{ req: 74705, monster: "Arctic Fox" }, { req: 74706, gather: 10991 }] },
  { quest: 9010, legs: [{ req: 74708, gather: 10992 }, { req: 74707, monster: "Mountain Owl" }] },
  { quest: 9011, legs: [{ req: 74709, gather: 10993 }, { req: 74710, gather: 10994 }] },
  { quest: 9012, legs: [{ req: 74711, monster: "Tundra Steed" }] },
  { quest: 9013, legs: [{ req: 74712, monster: "Mountain Owl" }, { req: 74713, monster: "Arctic Fox" }] },
  { quest: 9014, legs: [{ req: 74714, monster: "Tundra Steed" }, { req: 74715, gather: 10995 }] },
  { quest: 9015, legs: [{ req: 74717, monster: "Vaderix" }] },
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

bot.notify("Frostvale - 17 Snowview: chapter walked");
