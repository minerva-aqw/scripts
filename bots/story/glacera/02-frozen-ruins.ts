/// name: Glacera - Frozen Ruins
/// desc: Complete the Frozen Ruins chapter of the Glacera saga: the Fangbeasts, the Reapers and the lock on the gate (3941-3946).

const SLOT = 187;
const RUINS = "frozenruins";

function behind(value: number): boolean {
  return (bot.questValue(SLOT) as number) >= value;
}

/// One temp drop off one monster, keyed by the requirement it fills.
function kill(
  quest: number,
  value: number,
  req: number,
  monster: string,
  timeout?: number
): void {
  if (behind(value)) return;
  const handlers: QuestPlanHandlers = {};
  handlers[String(req)] = [
    timeout
      ? { farm: { item: req, monster: monster, map: RUINS, source: "temp", timeout: timeout } }
      : { farm: { item: req, monster: monster, map: RUINS, source: "temp" } },
  ];
  bot.questPlan(quest, handlers);
}

// FangBeast Bash-up
kill(3941, 1, 27546, "Frost Fangbeast");
// Ravage the Reapers
kill(3942, 2, 27547, "Frost Reaper");
// Oh the Humanity
kill(3943, 3, 27354, "Frost Reaper");
// Close the Gate
kill(3944, 4, 27355, "Frost Reaper");

// Form the Lock: dust off the floor, weed off the Moglinster.
if (!behind(5)) {
  bot.questPlan(3945, {
    "27545": [{ gather: { id: 3050, map: RUINS } }],
    "27356": [{ farm: { item: 27356, monster: "Frozen Moglinster", map: RUINS, source: "temp" } }],
  });
}

// Glacera: the Mercury comes off the Reapers, and the turn-in ends the chapter.
kill(3946, 6, 27357, "Frost Reaper");

if (behind(6)) bot.notify("Glacera: the Frozen Ruins are clear");
