/// name: Dragon of Time - Do You Have the Time?
/// desc: Quest 7718: the stabilizer from Laken, the codex behind the Dragonoid's hour key, and one hundred timestream strings.

const QUEST = 7718;
const FANGBLADE = 56734;
const DUAL = 56735;

const STABILIZER = 56802;
const CODEX = 56803;
const STRING = 56804;

// The Dragonoid's hour key is not a turn-in: /timespace refuses the Iadoa room
// without it, so it is the first step of the codex handler rather than a key.
const HOURS = 15004;

// 03 and 04 pay these; the plan cannot fill them from a floor, so a run that
// skipped the blades stops here instead of failing mid-plan on a turn-in.
const GOLDEN = 38356;
const PINK = 55884;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(FANGBLADE) || owned(DUAL)) {
  bot.notify("Dragon of Time: quest 7718 already taken");
} else {
  if (!owned(GOLDEN)) stopRun("dragon of time: 7718 turns in the Golden Blade of Fate, run 03-golden-blade-of-fate first");
  if (!owned(PINK)) stopRun("dragon of time: 7718 turns in the Pink Blade of Destruction, run 04-pink-blade-of-destruction first");

  bot.questPlan(
    QUEST,
    {
      "56802": [{ farm: { item: STABILIZER, monster: "Laken", map: "underworld", timeout: 1800 } }],
      "56803": [
        { farm: { item: HOURS, monster: "Dragonoid", map: "mqlesson" } },
        { farm: { item: CODEX, monster: "Chaos Lord Iadoa", map: "timespace", timeout: 1800 } },
      ],
      "56804": [
        { farm: { item: STRING, monster: "Timestream Rider", map: "arena", cell: "r2", pad: "Left" } },
      ],
    },
    { choice: 0 }
  );

  if (!owned(FANGBLADE) && !owned(DUAL)) stopRun("dragon of time: 7718 did not pay the FangBlade");
  bot.notify("Dragon of Time: 7718 done");
}
