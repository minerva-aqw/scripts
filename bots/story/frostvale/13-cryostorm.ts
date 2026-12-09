/// name: Frostvale - 13 Cryostorm
/// desc: Chapter thirteen: the presents, the tree and the ice starstone in cryostorm, then the war medal and Ultra Karok in cryowar (4705-4716).

// refs .../CoreFrostvale.cs -> Cryostorm. Slot 187, values 24 through 32.
//
// The chapter sits behind the Glacera saga — the reference runs GlaceraStory's
// whole ladder if 4705 is still locked — so walk bots/story/glacera first if this
// one stops on the first accept.
//
// 4710 is five rows over three monsters (bells and ornaments off the mammoths, the
// cane and wreath and lights off the wolves and elementals), and 4712/4716 are the
// cryowar map rather than cryostorm.

const DEFAULT = "cryostorm";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 4705, legs: [{ req: 32829, gather: 4069 }, { req: 32830, gather: 4070 }, { req: 32831, monster: "Glacial Elemental" }] },
  { quest: 4706, legs: [{ req: 32832, gather: 4067 }] },
  { quest: 4707, legs: [{ req: 32833, monster: "Glacial Wolf" }, { req: 32834, monster: "Cryo Mammoth" }, { req: 32835, monster: "Glacial Elemental" }] },
  { quest: 4708, legs: [{ req: 32836, monster: "Glacial Wolf" }] },
  { quest: 4709, legs: [{ req: 32837, gather: 4068 }, { req: 32838, monster: "Glacial Wolf" }] },
  { quest: 4710, legs: [{ req: 32840, monster: "Cryo Mammoth" }, { req: 32841, monster: "Cryo Mammoth" }, { req: 32842, monster: "Glacial Wolf" }, { req: 32843, monster: "Glacial Elemental" }, { req: 32839, monster: "Glacial Elemental" }] },
  { quest: 4711, legs: [{ req: 32844, monster: "Behemoth" }] },
  { quest: 4712, legs: [{ req: 32845, monster: "Frost Reaper", map: "cryowar" }] },
  { quest: 4716, legs: [{ req: 32856, monster: "Super-Charged Karok", map: "cryowar" }] },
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

bot.notify("Frostvale - 13 Cryostorm: chapter walked");
