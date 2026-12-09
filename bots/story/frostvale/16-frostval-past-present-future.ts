/// name: Frostvale - 16 Frostval Past, Present and Future
/// desc: Chapter sixteen: the four memories — past, next, present and future — and the cheer that closes them (6636-6651).

// refs .../CoreFrostvale.cs -> FrostvalPastPresentandFuture. Slot 290, values 1
// through 13, then 6651 which has no slot value.
//
// The chapter opens on frostvalperil and then walks four maps in turn — frostvalpast,
// frostvalnext, frostvalpresent, frostvalfuture — so the map is a per-leg value here
// rather than the file's default.
//
// 6644 is four echoes (Cysero, Lim, Sora, Warlic) in one quest. 6651 pays four rows
// off four different maps, and its names are what say which is which: Yeti Fur off
// the past, the Wrapped Parcel off Xanta in the next, the Burning Bow off the frozen
// warlock in the future and the Time Ribbon off the present's wraith.

const DEFAULT = "frostvalperil";
type Leg = { req: number; monster?: string; map?: string; gather?: number };
type Step = { quest: number; legs: Leg[] };

const STEPS: Step[] = [
  { quest: 6636, legs: [{ req: 46590, monster: "Ice Master Yeti", map: "frostvalpast" }] },
  { quest: 6637, legs: [{ req: 46591, gather: 6165, map: "frostvalpast" }] },
  { quest: 6638, legs: [{ req: 46592, monster: "Arcane Fire", map: "frostvalnext" }] },
  { quest: 6639, legs: [{ req: 46593, monster: "Frozen Moglin", map: "frostvalnext" }] },
  { quest: 6640, legs: [{ req: 46594, monster: "Ice Golem", map: "frostvalnext" }] },
  { quest: 6641, legs: [{ req: 46595, monster: "Xanta Claus", map: "frostvalnext" }] },
  { quest: 6642, legs: [{ req: 46591, gather: 6165, map: "frostvalnext" }] },
  { quest: 6643, legs: [{ req: 46597, monster: "Time Wraith", map: "frostvalpresent" }] },
  { quest: 6644, legs: [{ req: 46600, monster: "Echo of Sora", map: "frostvalpresent" }, { req: 46601, monster: "Echo of Warlic", map: "frostvalpresent" }, { req: 46598, monster: "Echo of Cysero", map: "frostvalpresent" }, { req: 46599, monster: "Echo of Lim", map: "frostvalpresent" }] },
  { quest: 6645, legs: [{ req: 46591, gather: 6165, map: "frostvalpresent" }] },
  { quest: 6646, legs: [{ req: 46602, gather: 6166, map: "frostvalfuture" }] },
  { quest: 6647, legs: [{ req: 46603, monster: "Frost Fiend", map: "frostvalfuture" }] },
  { quest: 6648, legs: [{ req: 46604, monster: "Wargoth the Frozen", map: "frostvalfuture" }] },
  { quest: 6651, legs: [{ req: 46624, monster: "Ice Master Yeti", map: "frostvalpast" }, { req: 46621, monster: "Xanta Claus", map: "frostvalnext" }, { req: 46622, monster: "Wargoth the Frozen", map: "frostvalfuture" }, { req: 46623, monster: "Time Wraith", map: "frostvalpresent" }] },
];

// A choose-one reward group is answered with a real row, not with 0:
// `choice` is matched against the reward item's id, so the first row of
// the group is the one this walk takes. Upload groups keep every row
// whatever is named here.
const CHOICE: Record<number, number> = { 6651: 46144 };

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

bot.notify("Frostvale - 16 Frostval Past, Present and Future: chapter walked");
