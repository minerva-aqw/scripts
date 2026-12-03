/// name: Dragon of Time - Through the Wormhole
/// desc: Quest 7719: the Incarnation of Time, the portal war, the ChronoLord and Cornholio, for the Dragon of Time Armor.

const QUEST = 7719;
const ARMOR = 56723;

const WORMHOLE = 56808;
const LOOP_BROKEN = 56805;
const ANOMALY = 56806;
const CHRONOLORD = 56807;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(ARMOR)) {
  bot.notify("Dragon of Time: the armor is already held");
} else {
  // The armor is the whole reward, so this is the only file that pays it; the
  // rest of the chain only teaches the class quest.
  bot.questPlan(
    QUEST,
    {
      "56808": [{ farm: { item: WORMHOLE, monster: "Cornholio", map: "ubear", timeout: 1800 } }],
      "56805": [
        { farm: { item: LOOP_BROKEN, monster: "Incarnation of Time", map: "cathedral", timeout: 1800 } },
      ],
      "56806": [
        { farm: { item: ANOMALY, monster: "*", map: "portalwar", cell: "r4", pad: "Right" } },
      ],
      "56807": [{ farm: { item: CHRONOLORD, monster: "ChronoLord", map: "portalmaze" } }],
    },
    { choice: 0 }
  );

  if (!owned(ARMOR)) stopRun("dragon of time: 7719 Through the Wormhole did not pay the armor");
  bot.notify("Dragon of Time: 7719 done, armor obtained");
}
