/// name: Throne of Darkness - Fourth Dimensional Pyramid
/// desc: Sekt's chain (slot 206, 5189-5212) in fourdpyramid: the levers, the mummies, the sphynx gems and Sekt himself.

// refs/skua-scripts/Story/ThroneofDarkness/CoreToD.cs -> FourthDimensionalPyramid.
// One rung per quest, in the reference's own order, and every leg names the
// requirement it fills — a req `item` is what the plan keys its handler on.
//
// `mapItem` legs are floor clicks (`clickMapItem` waits out the client's one
// second `getMapItem` cooldown, which a burst of raw clicks is swallowed by).
// `id` legs are the sphynxes, which the reference hunts by MonMapID because the
// room holds more than one of them.
const SLOT = 206;
const MAP = "fourdpyramid";
const LAST = 5212;

type Leg = {
  item: number;
  qty: number;
  monster?: string;
  id?: number;
  mapItem?: number;
  timeout?: number;
};

const RUNGS: Array<{ quest: number; legs: Leg[] }> = [
  // Eye for an Eye of the Old Gods
  { quest: 5189, legs: [{ item: 35530, qty: 1, monster: "Sekt", timeout: 900 }] },
  // Hounded by History
  { quest: 5190, legs: [{ item: 35531, qty: 4, monster: "Negastri Hound" }] },
  // Stand and De-Lever
  { quest: 5191, legs: [{ item: 35532, qty: 1, mapItem: 4556 }] },
  // Yo Mummy: the lever first, then the grease off Sekt's own mummy
  {
    quest: 5192,
    legs: [
      { item: 35534, qty: 1, mapItem: 4557 },
      { item: 35533, qty: 1, monster: "Sekt's Mummy", timeout: 900 },
    ],
  },
  // Find the Secret Brick
  { quest: 5193, legs: [{ item: 35535, qty: 1, mapItem: 4558 }] },
  // Gauze in 60 Seconds
  { quest: 5194, legs: [{ item: 35536, qty: 20, monster: "Nega Mummy" }] },
  // De-Lever-ence
  { quest: 5195, legs: [{ item: 35537, qty: 1, mapItem: 4559 }] },
  // A Jarring Solution
  {
    quest: 5196,
    legs: [
      { item: 35540, qty: 1, mapItem: 4560 },
      { item: 35538, qty: 1, monster: "Nega Mummy" },
      { item: 35539, qty: 5, monster: "Guardian of Anubyx", timeout: 900 },
    ],
  },
  // Ra of Light
  { quest: 5197, legs: [{ item: 35541, qty: 1, mapItem: 4561 }] },
  // Sphynxes are Riddled With Gems: the two sphynx instances, by id
  {
    quest: 5198,
    legs: [
      { item: 35542, qty: 2, id: 20 },
      { item: 35543, qty: 2, id: 19 },
    ],
  },
  // 4th Dimensional Teleport
  {
    quest: 5199,
    legs: [
      { item: 35544, qty: 4, mapItem: 4562 },
      { item: 35545, qty: 1, mapItem: 4564 },
    ],
  },
  // Mummies vs Daddies
  { quest: 5200, legs: [{ item: 35538, qty: 5, monster: "Nega Mummy" }] },
  // The Tesseract
  { quest: 5201, legs: [{ item: 35539, qty: 10, monster: "Guardian of Anubyx", timeout: 900 }] },
  // Another Mystery To Solve
  { quest: 5202, legs: [{ item: 35546, qty: 1, mapItem: 4565 }] },
  // Whose Skeleton Is This?
  { quest: 5203, legs: [{ item: 35547, qty: 1, mapItem: 4566 }] },
  // Fourth Scrap of the Prophecy
  { quest: 5204, legs: [{ item: 35548, qty: 1, mapItem: 4567 }] },
  // Fighting in 4D
  {
    quest: 5205,
    legs: [
      { item: 35550, qty: 1, mapItem: 4568 },
      { item: 35549, qty: 8, monster: "Tesseract Sprite" },
    ],
  },
  // Lever-age
  { quest: 5206, legs: [{ item: 35551, qty: 1, mapItem: 4569 }] },
  // 4D Goblins?
  {
    quest: 5207,
    legs: [
      { item: 35554, qty: 1, mapItem: 4570 },
      { item: 35552, qty: 4, monster: "Tesseract Goblin" },
    ],
  },
  // Stone Sphynx Gems
  {
    quest: 5208,
    legs: [
      { item: 35542, qty: 3, id: 20 },
      { item: 35543, qty: 1, id: 19 },
    ],
  },
  // Beam Me Up Scotty
  {
    quest: 5209,
    legs: [
      { item: 35570, qty: 4, mapItem: 4571 },
      { item: 35566, qty: 1, mapItem: 4572 },
    ],
  },
  // Sekt... Again
  { quest: 5210, legs: [{ item: 35567, qty: 1, mapItem: 4573 }] },
  // The Black Plague
  { quest: 5211, legs: [{ item: 35568, qty: 1, monster: "Black Plague", timeout: 900 }] },
  // The Hero's Doom
  { quest: 5212, legs: [{ item: 35569, qty: 1, mapItem: 4574 }] },
];

function handlers(legs: Leg[]): QuestPlanHandlers {
  const table: QuestPlanHandlers = {};
  for (const leg of legs) {
    if (leg.mapItem !== undefined) {
      table[String(leg.item)] = [{ gather: { id: leg.mapItem, map: MAP, qty: leg.qty } }];
    } else {
      const farm: FarmOpts = { item: leg.item, monster: leg.monster, map: MAP, source: "temp" };
      if (leg.id !== undefined) farm.id = leg.id;
      if (leg.timeout !== undefined) farm.timeout = leg.timeout;
      table[String(leg.item)] = [{ farm: farm }];
    }
  }
  return table;
}

if (bot.quest(LAST).done()) {
  bot.notify("Fourth Dimensional Pyramid: already finished");
} else {
  requireLevel("fourth dimensional pyramid", 60);
  // The pyramid answers `/join`, but it is also queued as a dungeon, so the
  // queue is the fallback when the plain join is refused.
  try {
    bot.travel(MAP);
  } catch (error) {
    bot.dungeon({ map: MAP });
  }
  for (const rung of RUNGS) {
    if (bot.quest(rung.quest).done()) continue;
    bot.questPlan(rung.quest, handlers(rung.legs));
    if (!bot.quest(rung.quest).done()) {
      stopRun(
        "fourth dimensional pyramid: quest " +
          rung.quest +
          " did not complete — it needs requirements " +
          rung.legs.map((leg) => String(leg.item)).join(", ")
      );
    }
    bot.notify("Fourth Dimensional Pyramid: " + rung.quest + " done");
  }
  if (!bot.quest(LAST).done()) {
    stopRun("fourth dimensional pyramid: chain walked and 5212 is still open");
  }
  bot.notify("Fourth Dimensional Pyramid: done — Eternal reputation is what the class needs next");
}
