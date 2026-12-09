/// name: Frostvale - 15 Icepike
/// desc: Chapter fifteen: the frostspawn medals and Soricomorpha in icewindwar, then the climb up Icepike to Kezeroth and Karok (5597-5617).

// refs .../CoreFrostvale.cs -> Icepike. Slot 225, values 9 through 21.
//
// 5607 is the one link with two map objects in one quest (5086 examined, 5087
// placed); the reference passes them as a list, so they are zipped in the order the
// server asks for them. 5616 and 5617 are the two Kezeroths: the chained one on the
// pike and the fallen one that ends the Icepike front.

const DEFAULT = "icepike";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 5597, legs: [{ req: 37998, monster: "Kezeroth's Blade", map: "icewindwar" }] },
  { quest: 5601, legs: [{ req: 38001, monster: "Soricomorpha", map: "icewindwar" }] },
  { quest: 5606, legs: [{ req: 38057, monster: "Living Ice" }, { req: 38058, gather: 5085 }] },
  { quest: 5607, legs: [{ req: 38060, gather: 5086 }, { req: 38059, gather: 5087 }] },
  { quest: 5608, legs: [{ req: 38061, monster: "Ice Lord" }, { req: 38062, gather: 5088 }] },
  { quest: 5609, legs: [{ req: 38063, gather: 5089 }] },
  { quest: 5610, legs: [{ req: 38064, monster: "Frozen Moglin" }] },
  { quest: 5612, legs: [{ req: 38065, monster: "Frozen Moglinster" }] },
  { quest: 5613, legs: [{ req: 38066, gather: 5090 }] },
  { quest: 5614, legs: [{ req: 38067, monster: "Crystal of Glacera" }] },
  { quest: 5615, legs: [{ req: 38068, gather: 5091 }] },
  { quest: 5616, legs: [{ req: 38069, monster: "Chained Kezeroth" }] },
  { quest: 5617, legs: [{ req: 38070, monster: "Karok The Fallen" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 5597: 38031 };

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

bot.notify("Frostvale - 15 Icepike: chapter walked");
