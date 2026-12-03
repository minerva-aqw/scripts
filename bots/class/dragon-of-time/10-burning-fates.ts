/// name: Dragon of Time - Burning Fates
/// desc: Quest 7723: three thousand fire essences, Akriloth's tongue, Ultra Phedra's embers and the Void Reaper's ashes.

const QUEST = 7723;
const ASCENDED = 56724;

const FIRE_ESSENCE = 56822;
const FLAMETONGUE = 56823;
const EMBERS = 56824;
const ASHES = 56825;

function owned(id: number): boolean {
  if (heldQty(id) > 0) return true;
  return (bot.itemState(id) as { banked?: string }).banked === "present";
}

if (owned(ASCENDED)) {
  bot.notify("Dragon of Time: quest 7723 already taken");
} else {
  bot.questPlan(
    QUEST,
    {
      // Three thousand essences is an imp-floor count, not a boss: the r10 screen
      // is the dense one the reference spends the run on.
      "56822": [
        {
          farm: {
            item: FIRE_ESSENCE,
            monster: "Fire Imp",
            map: "volcano",
            cell: "r10",
            pad: "Left",
            noProgressTimeout: 0,
            notify: "Fire Essence {held}/{qty}",
          },
        },
      ],
      "56823": [
        { farm: { item: FLAMETONGUE, monster: "Akriloth", map: "charredplains", timeout: 1800 } },
      ],
      "56824": [
        { farm: { item: EMBERS, monster: "Ultra Phedra", map: "ultraphedra", timeout: 1800 } },
      ],
      "56825": [{ farm: { item: ASHES, monster: "Reaper", map: "thevoid", timeout: 1800 } }],
    },
    { choice: 0 }
  );

  if (!owned(ASCENDED)) stopRun("dragon of time: 7723 Burning Fates did not pay the Ascended Dragon of Time");
  bot.notify("Dragon of Time: 7723 done");
}
