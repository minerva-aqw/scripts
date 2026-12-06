/// name: Glacera - Northstar
/// desc: Complete the Northstar chapter of the Glacera saga: the Frozen Ruins encore, Syrrus' spirit and Karok the Fallen (3951-3971).

const SLOT = 187;
const RUINS = "frozenruins";
const NORTH = "northstar";

function behind(value: number): boolean {
  return (bot.questValue(SLOT) as number) >= value;
}

/// One temp drop off one monster, keyed by the requirement it fills.
function kill(
  quest: number,
  value: number,
  req: number,
  monster: string,
  map: string,
  timeout?: number
): void {
  if (behind(value)) return;
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = [
    timeout
      ? { farm: { item: req, monster: monster, map: map, source: "temp", timeout: timeout } }
      : { farm: { item: req, monster: monster, map: map, source: "temp" } },
  ];
  bot.questPlan(quest, handlers);
}

/// One map object filling one requirement.
function click(quest: number, value: number, req: number, id: number, map: string): void {
  if (behind(value)) return;
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = [{ gather: { id: id, map: map } }];
  bot.questPlan(quest, handlers);
}

// Frozen Ruins encore.
kill(3951, 11, 27362, "Frost Invader", RUINS);
kill(3952, 12, 27363, "Frost Fangbeast", RUINS);
kill(3953, 13, 27364, "Frost Reaper", RUINS);
kill(3954, 14, 27365, "Frost General", RUINS, 900);

// Northstar.
if (!behind(15)) {
  bot.questPlan(3958, {
    "27704": [{ farm: { item: 27704, monster: "Monstrous Refugee", map: NORTH, source: "temp" } }],
    "27370": [{ farm: { item: 27370, monster: "Frost Invader", map: NORTH, source: "temp" } }],
  });
}
kill(3959, 16, 27371, "Frost Fangbeast", NORTH);
kill(3960, 17, 27685, "Frost Reaper", NORTH);

// Saving Syrrus' Spirit. Three of its four pieces are floor objects and the
// reference script only gives counts, not which object fills which piece, so
// the clicks are gathered against the live quest and the grant lands on
// whichever requirement it belongs to.
if (!behind(18)) {
  bot.quest(3961).accept();
  bot.gatherState(3060, NORTH, 5, 3961);
  bot.gatherState(3061, NORTH, 7, 3961);
  bot.gatherState(3073, NORTH, 5, 3961);
  bot.questPlan(3961, {
    "27688": [{ farm: { item: 27688, monster: "Frost Reaper", map: NORTH, source: "temp" } }],
  });
}

// It's a Trap!
click(3972, 19, 27690, 3063, NORTH);
// Feast or Famine
kill(3973, 20, 27691, "Frost Fangbeast", NORTH);

// Decipher the Freezing
if (!behind(21)) {
  bot.questPlan(3974, {
    "27692": [{ farm: { item: 27692, monster: "Frost Fangbeast", map: NORTH, source: "temp" } }],
    "27693": [{ farm: { item: 27693, monster: "Frost Fangbeast", map: NORTH, source: "temp" } }],
  });
}

// A New Frost Monster
kill(3970, 22, 27372, "The Queen's Gift", NORTH, 900);
// Defeat Karok!
kill(3971, 23, 27373, "Karok The Fallen", NORTH, 1800);

if (behind(23)) bot.notify("Glacera: Karok is down, Northstar is clear");
