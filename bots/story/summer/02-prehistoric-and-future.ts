/// name: Summer 2015 - Prehistoric and Future
/// desc: The second half of the Collector saga: slot 54 rungs 11-20, the dinosaurs in prehistoric and the aliens and the Collector in future.

// Slots 11-20 of the Summer 2015 Adventure Map, and the rungs that close the
// Collector saga: 1339-1343 are the prehistoric map, 1344-1348 are `future`, and
// 1348's The Collector is what shop 325 in `collection` waits on (the row that
// blocks Dragon of Time's 7721).
//
// Both maps are summer-event maps. `auspex dump travelmap` matches neither in
// the current rotation, so a run outside the window stops on its first travel
// rather than accepting a quest it cannot walk to.
const SLOT = 54;

// Map-item rungs: the map to stand in and every id that could fill this quest's
// requirements. The reference names items per quest rather than per requirement
// and one click fills whichever requirement its item is bound to, so the whole
// candidate list is clicked and the quest's own counts decide. Nothing is paired
// on the first guess — that mistake is what left the Iadoa and Fealty 2 runs
// waiting on a counter that never moved.
type MapRung = { quest: number; rung: number; map: string; items: number[] };
const MAP_RUNGS: MapRung[] = [
  { quest: 1340, rung: 12, map: "prehistoric", items: [630] },
  { quest: 1342, rung: 14, map: "prehistoric", items: [631] },
  { quest: 1345, rung: 17, map: "future", items: [632] },
  { quest: 1346, rung: 18, map: "future", items: [633] },
];

// Kill rungs: 1347 asks for two fragments off the same monster and 1339/1341
// share Gigantosaurus, so a quest may appear more than once here. Each entry
// judges its own counter and only the one that leaves nothing short hands in.
type KillRung = { quest: number; rung: number; map: string; item: number; monster: string; timeout?: number };
const KILL_RUNGS: KillRung[] = [
  { quest: 1339, rung: 11, map: "prehistoric", item: 9441, monster: "Gigantosaurus" },
  { quest: 1341, rung: 13, map: "prehistoric", item: 9443, monster: "Gigantosaurus" },
  { quest: 1343, rung: 15, map: "prehistoric", item: 9445, monster: "Mother TerrorDOOMKill", timeout: 900 },
  { quest: 1344, rung: 16, map: "future", item: 9446, monster: "Alien Dino" },
  { quest: 1347, rung: 19, map: "future", item: 9449, monster: "Red-Eyed Alien" },
  { quest: 1347, rung: 19, map: "future", item: 9451, monster: "Red-Eyed Alien" },
  { quest: 1348, rung: 20, map: "future", item: 9450, monster: "The Collector", timeout: 1800 },
];

// Click rounds a map rung may take before it is called stuck.
const ROUNDS = 20;

function reached(rung: number): boolean {
  return (bot.questValue(SLOT) as number) >= rung;
}

function requirement(quest: number, item: number): { have: number; need: number } {
  const info = bot.quest(quest).info() as {
    turnin?: Array<{ id?: number; need?: number; have?: number }>;
  };
  for (const entry of info.turnin || []) {
    if (entry.id === item) {
      const held = entry.have === undefined || entry.have < 0 ? 0 : entry.have;
      return { have: held, need: entry.need || 1 };
    }
  }
  return { have: 0, need: 1 };
}

function shortfall(quest: number): number {
  const info = bot.quest(quest).info() as {
    turnin?: Array<{ need?: number; have?: number }>;
  };
  let short = 0;
  for (const requirement of info.turnin || []) {
    const held = requirement.have === undefined || requirement.have < 0 ? 0 : requirement.have;
    const need = requirement.need || 1;
    if (held < need) short += need - held;
  }
  return short;
}

function unsatisfied(quest: number): number {
  const info = bot.quest(quest).info() as {
    turnin?: Array<{ need?: number; have?: number }>;
  };
  let short = 0;
  for (const entry of info.turnin || []) {
    const held = entry.have === undefined || entry.have < 0 ? 0 : entry.have;
    if (held < (entry.need || 1)) short += 1;
  }
  return short;
}

function finishMapRung(rung: MapRung): void {
  bot.travel(rung.map);
  bot.quest(rung.quest).accept();
  let rounds = 0;
  let last = shortfall(rung.quest);
  while (rounds < ROUNDS) {
    if (unsatisfied(rung.quest) === 0) break;
    // `gatherState` is the click that waits for the grant; the client gates
    // `getMapItem` on its own one-second cooldown and drops a click inside it, so
    // a round of bare clicks mostly sends nothing (the terrarium rung that "never
    // filled"). One id means one call asking for every grant still missing; a
    // multi-id rung clicks each candidate once.
    if (rung.items.length === 1) {
      bot.gatherState(rung.items[0], rung.map, shortfall(rung.quest), rung.quest);
    } else {
      for (const id of rung.items) {
        bot.gatherState(id, rung.map, 1, rung.quest);
        if (unsatisfied(rung.quest) === 0) break;
      }
    }
    const now = shortfall(rung.quest);
    if (now === last && rounds >= 4) break;
    last = now;
    rounds += 1;
  }
  if (unsatisfied(rung.quest) > 0) {
    stopRun(
      "summer prehistoric: quest " +
        rung.quest +
        " is still " +
        shortfall(rung.quest) +
        " grants short after " +
        rounds +
        " click rounds on map items " +
        rung.items.join(", ") +
        " in " +
        rung.map
    );
  }
  bot.quest(rung.quest).turnIn(0);
}

function finishKillRung(rung: KillRung): void {
  bot.travel(rung.map);
  bot.quest(rung.quest).accept();
  const before = requirement(rung.quest, rung.item);
  if (before.have < before.need) {
    // `qty` is the absolute target, not the gap: the farm stops as soon as the
    // counter reads at or past it.
    bot.farm({
      item: rung.item,
      qty: before.need,
      monster: rung.monster,
      map: rung.map,
      source: "temp",
      timeout: rung.timeout ?? 900,
      noProgressTimeout: 0,
    });
  }
  const after = requirement(rung.quest, rung.item);
  if (after.have < after.need) {
    stopRun(
      "summer prehistoric: quest " +
        rung.quest +
        " still wants " +
        rung.item +
        " at " +
        after.have +
        "/" +
        after.need +
        " after the " +
        rung.monster +
        " farm"
    );
  }
  if (unsatisfied(rung.quest) === 0) bot.quest(rung.quest).turnIn(0);
}

if (reached(20)) {
  bot.notify("Summer 2015: the Collector saga is already done (rung " + (bot.questValue(SLOT) as number) + ")");
} else {
  const from = bot.questValue(SLOT) as number;
  if (from < 10) {
    stopRun("summer prehistoric: slot " + SLOT + " is rung " + from + " — run bots/story/summer/01-terrarium.ts to rung 10 first");
  }
  bot.notify("Summer 2015: from rung " + from + " to 20");

  const order: Array<{ rung: number; map?: MapRung; kill?: KillRung }> = [];
  for (const rung of MAP_RUNGS) order.push({ rung: rung.rung, map: rung });
  for (const rung of KILL_RUNGS) order.push({ rung: rung.rung, kill: rung });
  order.sort((a, b) => a.rung - b.rung);

  for (const step of order) {
    if (reached(step.rung)) continue;
    if (step.map) {
      finishMapRung(step.map);
    } else if (step.kill) {
      finishKillRung(step.kill);
    }
    if (reached(step.rung)) bot.notify("Summer 2015: rung " + step.rung + " done");
  }

  if (!reached(20)) {
    stopRun("summer prehistoric: the chain is at rung " + (bot.questValue(SLOT) as number) + " and 20 is The Collector");
  }
  bot.notify("Summer 2015: Collector saga done — shop 325 in collection is open");
}
