/// name: Summer 2015 - Terrarium
/// desc: The Terrarium half of the Collector saga: slot 54 rungs 1-10, from the desktop globe to the catapult climb, all in the one map.

// The Terrarium is the opening chapter of the Summer 2015 Adventure Map, and
// slot 54 is the whole saga (a story used to be able to use a real slot): the
// ten rungs below live in `terrarium`, and 1299/1300/1308/1309 close it here
// before the chain moves on to `prehistoric` for rungs 11-20.
//
// The map is a summer event, so outside its window `tower` travel refuses and
// the run stops on the first travel rather than farming an empty room.
const SLOT = 54;
const MAP = "terrarium";

// Map items, by the quest whose requirement they fill. The reference names them
// per quest, not per requirement, and one click fills whichever requirement the
// map item is bound to. So every candidate is clicked and the quest's own counts
// decide: a click bound to something else is ignored, and no pairing has to be
// guessed right — the mistake that cost the Iadoa and Fealty runs, where a
// requirement never moved and the gather timed out three times over.
type MapRung = { quest: number; rung: number; items: number[] };
const MAP_RUNGS: MapRung[] = [
  { quest: 1293, rung: 1, items: [586] },
  { quest: 1295, rung: 3, items: [587] },
  { quest: 1296, rung: 4, items: [588] },
  { quest: 1298, rung: 6, items: [589, 590, 591, 592, 593] },
  { quest: 1299, rung: 7, items: [593, 594, 595, 596, 604] },
  { quest: 1309, rung: 10, items: [604] },
];

// Kill rungs: the requirement id, its count, and the monster that grants it.
// 1308 asks for two different Doppelgangers, so it is two entries on one quest.
type KillRung = { quest: number; rung: number; item: number; monster: string };
const KILL_RUNGS: KillRung[] = [
  { quest: 1294, rung: 2, item: 9290, monster: "Dustbunny of Doom" },
  { quest: 1297, rung: 5, item: 9293, monster: "Death on Wings" },
  { quest: 1300, rung: 8, item: 9302, monster: "Death on Wings" },
  { quest: 1308, rung: 9, item: 9424, monster: "Doppleganger Of Fred" },
  { quest: 1308, rung: 9, item: 9315, monster: "Doppleganger of Will" },
];

// Click rounds a map rung may take before it is called stuck. Twelve clicks are
// needed for the pellet rung alone, and a click that lands between two reads
// costs another round.
const ROUNDS = 20;

function reached(rung: number): boolean {
  return (bot.questValue(SLOT) as number) >= rung;
}

// One requirement's `have`/`need`, by id: 1308 has two kill requirements on one
// quest, so a rung may only judge its own counter.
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

/// How many grants are still missing, summed across the quest's requirements.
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
  for (const requirement of info.turnin || []) {
    const held = requirement.have === undefined || requirement.have < 0 ? 0 : requirement.have;
    if (held < (requirement.need || 1)) short += 1;
  }
  return short;
}

function finishMapRung(rung: MapRung): void {
  bot.travel(MAP);
  bot.quest(rung.quest).accept();
  let rounds = 0;
  let last = shortfall(rung.quest);
  while (rounds < ROUNDS) {
    if (unsatisfied(rung.quest) === 0) break;
    // `gatherState` is the click that waits: the client gates `getMapItem` on its
    // own one-second cooldown and silently drops a click inside it, so twenty bare
    // clicks in a second land two - which is exactly the rung that "never filled".
    // A single-item rung asks for every grant it still needs in one call; a
    // multi-item rung (the five pins, the three litter finds) clicks each
    // candidate once and lets the quest's own counts decide.
    if (rung.items.length === 1) {
      bot.gatherState(rung.items[0], MAP, shortfall(rung.quest), rung.quest);
    } else {
      for (const id of rung.items) {
        bot.gatherState(id, MAP, 1, rung.quest);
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
      "summer terrarium: quest " +
        rung.quest +
        " is still " +
        shortfall(rung.quest) +
        " grants short after " +
        rounds +
        " click rounds on map items " +
        rung.items.join(", ")
    );
  }
  bot.quest(rung.quest).turnIn(0);
}

function finishKillRung(rung: KillRung): void {
  bot.quest(rung.quest).accept();
  const before = requirement(rung.quest, rung.item);
  if (before.have < before.need) {
    // `qty` is the absolute target, not the gap: the farm stops as soon as the
    // counter reads at or past it, so a hand-accepted rung names the total.
    bot.farm({
      item: rung.item,
      qty: before.need,
      monster: rung.monster,
      map: MAP,
      source: "temp",
      timeout: 900,
      noProgressTimeout: 0,
    });
  }
  const after = requirement(rung.quest, rung.item);
  if (after.have < after.need) {
    stopRun(
      "summer terrarium: quest " +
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
  // Only the entry that leaves nothing unsatisfied hands it in: 1308's first
  // Doppelganger fills half the quest and must not close it.
  if (unsatisfied(rung.quest) === 0) bot.quest(rung.quest).turnIn(0);
}

if (reached(10)) {
  bot.notify("Summer 2015 Terrarium: already at rung " + (bot.questValue(SLOT) as number));
} else {
  bot.notify("Summer 2015 Terrarium: from rung " + (bot.questValue(SLOT) as number) + " to 10");

  // Travelling first is the seasonal check: a closed event map refuses here,
  // before an accept is sent into a map the client is not standing in.
  bot.travel(MAP);

  // One ordered pass: rungs 1-10, each its own accept, fill and hand-in.
  const order: Array<{ rung: number; map?: MapRung; kill?: KillRung }> = [];
  for (const rung of MAP_RUNGS) order.push({ rung: rung.rung, map: rung });
  for (const rung of KILL_RUNGS) order.push({ rung: rung.rung, kill: rung });
  order.sort((a, b) => a.rung - b.rung);

  for (const step of order) {
    if (reached(step.rung)) continue;
    if (step.map) {
      finishMapRung(step.map);
    } else if (step.kill) {
      // 1308 is two kills and one hand-in: the first entry fills its half and
      // the second finds the quest still open, so the turn-in only happens on
      // the entry that leaves nothing unsatisfied.
      finishKillRung(step.kill);
    }
    if (reached(step.rung)) bot.notify("Summer 2015 Terrarium: rung " + step.rung + " done");
  }

  if (!reached(10)) {
    stopRun("summer terrarium: the chain is at rung " + (bot.questValue(SLOT) as number) + " and rung 10 is the catapult climb");
  }
  bot.notify("Summer 2015 Terrarium: done, rung 10");
}
