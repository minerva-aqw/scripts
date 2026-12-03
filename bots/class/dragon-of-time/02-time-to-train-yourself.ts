/// name: Dragon of Time - Time to Train Yourself
/// desc: Quest 7717: Desoloth, Nythera, Goregold, Victorious and three Trigoras phase-two kills.

const QUEST = 7717;
const RUNES = 56732;

// 899 Tracking Down Nythera sits at value 14 of slot 2, and /blindingsnow reads
// that slot on the entry frame, so it is raised before the plan travels.
const NYTHERA_SLOT = 2;
const NYTHERA_VALUE = 14;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(RUNES)) {
  bot.notify("Dragon of Time: quest 7717 already taken");
} else {
  openQuestSlot("dragon of time time to train yourself", NYTHERA_SLOT, NYTHERA_VALUE);

  // Five bosses, one material each. Trigoras's Tenacity only pays in phase two,
  // which is the r4a screen — phase one in r4 pays nothing for this quest.
  bot.questPlan(
    QUEST,
    {
      "56797": [
        { farm: { item: 56797, monster: "Desoloth the Final", map: "dragonchallenge", timeout: 1800 } },
      ],
      "56798": [{ farm: { item: 56798, monster: "Nythera", map: "blindingsnow", timeout: 1800 } }],
      "56799": [{ farm: { item: 56799, monster: "Goregold", map: "greed", timeout: 1800 } }],
      "56800": [{ farm: { item: 56800, monster: "Victorious", map: "darkplane", timeout: 1800 } }],
      "56801": [
        {
          farm: {
            item: 56801,
            monster: "Trigoras",
            map: "trigoras",
            cell: "r4a",
            pad: "Left",
            timeout: 1800,
          },
        },
      ],
    },
    { choice: 0 }
  );

  if (!owned(RUNES)) stopRun("dragon of time: 7717 Time to Train Yourself did not pay the runes");
  bot.notify("Dragon of Time: 7717 done");
}
