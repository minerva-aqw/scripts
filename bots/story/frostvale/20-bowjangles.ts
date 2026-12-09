/// name: Frostvale - 20 BowJangles
/// desc: Chapter twenty: ten bounties across ten maps — Scarletta, Ultra Vordred, the Misery Eel, Dakka, the Lich of the Stone, the three fiends, the dead judges, Princess Angler, Naga Baas and Chaos Lord Lionfang (7819-7828).

// refs .../CoreFrostvale.cs -> BowJangles. Slot 379, values 1 through 10.
//
// No two links share a map, so the map is a per-leg value throughout.
//
// The reference updates a quest before two of them — 4361 "Mind Games" before Dakka
// in the tree titan, 2814 "Face Chaos Lord Lionfang!" before the storm temple —
// because those rooms read the chain on the entry frame and stay shut below it.
// The slots come from the quest table's own slot and value, which is what that
// call writes, and they are raised once before the walk.

const DEFAULT = "frostvale";

openQuestSlot("frostvale: tree titan", 196, 14);
openQuestSlot("frostvale: storm temple", 117, 17);
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 7819, legs: [{ req: 57999, monster: "Scarletta", map: "towerofmirrors" }] },
  { quest: 7820, legs: [{ req: 58000, monster: "Ultra Vordred", map: "epicvordred" }] },
  { quest: 7821, legs: [{ req: 58001, monster: "Misery Eel", map: "palace" }] },
  { quest: 7822, legs: [{ req: 58002, monster: "Dakka the Dire Dragon", map: "treetitanbattle" }] },
  { quest: 7823, legs: [{ req: 58003, monster: "Lich Of The Stone", map: "darkoviaforest" }] },
  { quest: 7824, legs: [{ req: 58004, monster: "Dreadfiend of Nulgath", map: "underworld" }, { req: 58005, monster: "Infernalfiend", map: "underworld" }, { req: 58006, monster: "Bloodfiend", map: "underworld" }] },
  { quest: 7825, legs: [{ req: 58008, monster: "Minos", map: "judgement" }, { req: 58009, monster: "Rhadamanthys", map: "judgement" }, { req: 58007, monster: "Aeacus", map: "judgement" }] },
  { quest: 7826, legs: [{ req: 58010, monster: "Princess Angler", map: "doomvault" }] },
  { quest: 7827, legs: [{ req: 58011, monster: "Naga Baas", map: "orecavern" }] },
  { quest: 7828, legs: [{ req: 58012, monster: "Chaos Lord Lionfang", map: "stormtemple" }] },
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

bot.notify("Frostvale - 20 BowJangles: chapter walked");
